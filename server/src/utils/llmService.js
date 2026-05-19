const { OpenAI } = require("openai");

const DEFAULT_TIMEOUT_MS = Number(process.env.LLM_TIMEOUT_MS || 20000);
const DEFAULT_OPENAI_MODEL = process.env.AI_MODEL || process.env.OPENAI_MODEL || "gpt-4o-mini";
const DEFAULT_OLLAMA_MODEL = process.env.OLLAMA_MODEL || process.env.OPEN_SOURCE_MODEL || "llama3.2:3b";
const DEFAULT_HUGGINGFACE_MODEL =
  process.env.HF_MODEL || process.env.HUGGINGFACE_MODEL || process.env.OPEN_SOURCE_MODEL || "mistralai/Mistral-7B-Instruct-v0.3";

let cachedOpenAiClient = null;
let cachedOpenAiConfig = "";

const normalizeText = (value, fallback = "") => {
  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  return fallback;
};

const getConfiguredApiKey = () => (process.env.AI_API_KEY || process.env.OPENAI_API_KEY || "").trim();

const getHuggingFaceApiKey = () => (process.env.HF_API_KEY || process.env.HUGGINGFACE_API_KEY || "").trim();

const clampTemperature = (value, fallback) => {
  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    return fallback;
  }

  return Math.min(Math.max(parsed, 0), 2);
};

const getTemperatureForTask = (task = "chat") => {
  const normalizedTask = normalizeText(task, "chat").toUpperCase().replace(/[^A-Z0-9]+/g, "_");
  const taskValue = process.env[`AI_TEMPERATURE_${normalizedTask}`];

  if (taskValue !== undefined) {
    return clampTemperature(taskValue, 0.4);
  }

  if (task === "key_test") {
    return clampTemperature(process.env.AI_TEMPERATURE_TEST, 0);
  }

  if (task === "legal_categories") {
    return clampTemperature(process.env.AI_TEMPERATURE_CATEGORIES, 0.55);
  }

  if (task === "legal_category_detail") {
    return clampTemperature(process.env.AI_TEMPERATURE_CATEGORY_DETAIL, 0.35);
  }

  if (task === "legal_guidance") {
    return clampTemperature(process.env.AI_TEMPERATURE_CHAT, 0.4);
  }

  return clampTemperature(process.env.AI_TEMPERATURE, 0.4);
};

const unique = (items) => [...new Set(items.filter(Boolean))];

const providerIsConfigured = (provider) => {
  if (provider === "openai") {
    return Boolean(getConfiguredApiKey());
  }

  if (provider === "ollama") {
    return Boolean(process.env.OLLAMA_BASE_URL || process.env.OLLAMA_MODEL || process.env.OPEN_SOURCE_MODEL);
  }

  if (provider === "huggingface") {
    return Boolean(getHuggingFaceApiKey());
  }

  return false;
};

const getProviderOrder = () => {
  const configured = normalizeText(process.env.AI_PROVIDER || process.env.LLM_PROVIDER || "auto").toLowerCase();
  const explicitOrder = normalizeText(process.env.LLM_PROVIDER_ORDER);

  if (configured && configured !== "auto") {
    return unique(configured.split(",").map((item) => item.trim().toLowerCase()));
  }

  if (explicitOrder) {
    return unique(explicitOrder.split(",").map((item) => item.trim().toLowerCase()));
  }

  const configuredProviders = [];

  if (providerIsConfigured("ollama")) {
    configuredProviders.push("ollama");
  }

  if (providerIsConfigured("huggingface")) {
    configuredProviders.push("huggingface");
  }

  if (providerIsConfigured("openai")) {
    configuredProviders.push("openai");
  }

  return unique(configuredProviders);
};

const getProviderModel = (provider, task = "chat") => {
  if (provider === "openai") {
    if (task === "legal_categories" || task === "legal_category_detail") {
      return process.env.OPENAI_CATEGORY_MODEL || DEFAULT_OPENAI_MODEL;
    }

    return DEFAULT_OPENAI_MODEL;
  }

  if (provider === "ollama") {
    if (task === "legal_categories" || task === "legal_category_detail") {
      return process.env.OLLAMA_CATEGORY_MODEL || DEFAULT_OLLAMA_MODEL;
    }

    return DEFAULT_OLLAMA_MODEL;
  }

  if (provider === "huggingface") {
    if (task === "legal_categories" || task === "legal_category_detail") {
      return process.env.HF_CATEGORY_MODEL || process.env.HUGGINGFACE_CATEGORY_MODEL || DEFAULT_HUGGINGFACE_MODEL;
    }

    return DEFAULT_HUGGINGFACE_MODEL;
  }

  return DEFAULT_OPENAI_MODEL;
};

const getOpenAIClient = () => {
  const apiKey = getConfiguredApiKey();

  if (!apiKey) {
    return null;
  }

  const baseURL = normalizeText(process.env.OPENAI_BASE_URL);
  const configKey = `${apiKey}:${baseURL}`;

  if (!cachedOpenAiClient || cachedOpenAiConfig !== configKey) {
    cachedOpenAiClient = new OpenAI({
      apiKey,
      baseURL: baseURL || undefined,
      timeout: DEFAULT_TIMEOUT_MS,
      maxRetries: 1
    });
    cachedOpenAiConfig = configKey;
  }

  return cachedOpenAiClient;
};

const withTimeout = async (promiseFactory, timeoutMs = DEFAULT_TIMEOUT_MS) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await promiseFactory(controller.signal);
  } finally {
    clearTimeout(timeout);
  }
};

const buildPrompt = (messages, expectsJson) => {
  const prompt = messages
    .map((message) => `${String(message.role || "user").toUpperCase()}:\n${normalizeText(message.content)}`)
    .join("\n\n");

  return `${prompt}${expectsJson ? "\n\nReturn only valid JSON. Do not wrap it in markdown." : ""}`;
};

const readHuggingFaceContent = (payload) => {
  if (typeof payload === "string") {
    return payload;
  }

  if (Array.isArray(payload)) {
    return normalizeText(payload[0]?.generated_text || payload[0]?.summary_text || payload[0]?.text);
  }

  return normalizeText(payload?.generated_text || payload?.summary_text || payload?.text);
};

const getOpenAIErrorCode = (error) => error?.code || error?.error?.code || null;

const getOpenAIErrorType = (error) => error?.type || error?.error?.type || null;

const getOpenAIStatus = (error) => error?.status || error?.statusCode || null;

const getSafeProviderError = (provider, error) => {
  const status = getOpenAIStatus(error);
  const code = getOpenAIErrorCode(error);

  if (provider === "openai") {
    if (status === 401) {
      return "OpenAI rejected the configured key. Check AI_API_KEY or OPENAI_API_KEY.";
    }

    if (status === 404) {
      return "OpenAI could not find the configured model. Check OPENAI_MODEL.";
    }

    if (status === 429 && code === "insufficient_quota") {
      return "OpenAI accepted the request authentication, but the account has insufficient quota.";
    }

    if (status === 429) {
      return "OpenAI rate-limited or quota-limited the request.";
    }
  }

  if (provider === "ollama") {
    return "Ollama did not accept the request. Check OLLAMA_BASE_URL, OLLAMA_MODEL, and that Ollama is running.";
  }

  if (provider === "huggingface") {
    return "Hugging Face did not accept the request. Check HF_API_KEY and HF_MODEL.";
  }

  if (error?.name === "AbortError") {
    return `${provider} request timed out.`;
  }

  if (error?.message?.toLowerCase().includes("connection")) {
    return `The server could not connect to ${provider}.`;
  }

  return `${provider} did not return a usable LLM response.`;
};

const callOpenAI = async ({ messages, model, temperature, maxTokens }) => {
  const client = getOpenAIClient();

  if (!client) {
    throw new Error("OpenAI key is not configured.");
  }

  const response = await client.chat.completions.create({
    model,
    messages,
    temperature,
    max_tokens: maxTokens
  });

  return normalizeText(response.choices[0]?.message?.content);
};

const callOllama = async ({ messages, model, temperature, maxTokens, expectsJson }) => {
  const baseUrl = normalizeText(process.env.OLLAMA_BASE_URL, "http://localhost:11434").replace(/\/+$/, "");
  const payload = {
    model,
    messages,
    stream: false,
    options: {
      temperature,
      num_predict: maxTokens
    }
  };

  if (expectsJson) {
    payload.format = "json";
  }

  const response = await withTimeout((signal) =>
    fetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal
    })
  );

  if (!response.ok) {
    const error = new Error(`Ollama returned HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }

  const data = await response.json();
  return normalizeText(data.message?.content || data.response);
};

const callHuggingFace = async ({ messages, model, temperature, maxTokens, expectsJson }) => {
  const apiKey = getHuggingFaceApiKey();

  if (!apiKey) {
    throw new Error("Hugging Face API key is not configured.");
  }

  const prompt = buildPrompt(messages, expectsJson);
  const modelPath = model.split("/").map((part) => encodeURIComponent(part)).join("/");
  const response = await withTimeout((signal) =>
    fetch(`https://api-inference.huggingface.co/models/${modelPath}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_new_tokens: maxTokens,
          temperature,
          return_full_text: false
        }
      }),
      signal
    })
  );

  if (!response.ok) {
    const error = new Error(`Hugging Face returned HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return readHuggingFaceContent(await response.json());
};

const callProvider = async ({ provider, messages, task, expectsJson = false, maxTokens = 900 }) => {
  const model = getProviderModel(provider, task);
  const temperature = getTemperatureForTask(task);
  let content = "";

  if (provider === "openai") {
    content = await callOpenAI({ messages, model, temperature, maxTokens, expectsJson });
  } else if (provider === "ollama") {
    content = await callOllama({ messages, model, temperature, maxTokens, expectsJson });
  } else if (provider === "huggingface") {
    content = await callHuggingFace({ messages, model, temperature, maxTokens, expectsJson });
  } else {
    throw new Error(`Unsupported LLM provider: ${provider}`);
  }

  if (!content) {
    throw new Error(`${provider} returned an empty response.`);
  }

  return { content, provider, model, temperature };
};

async function generateLlmCompletion({ messages, task = "chat", expectsJson = false, maxTokens = 900 }) {
  const providers = getProviderOrder();
  const attempts = [];

  if (!providers.length) {
    return {
      ok: false,
      content: "",
      attempts,
      message: "No LLM provider is configured. Set AI_PROVIDER plus provider model/key variables."
    };
  }

  for (const provider of providers) {
    if (!providerIsConfigured(provider) && provider !== "ollama") {
      attempts.push({
        provider,
        skipped: true,
        message: `${provider} is not configured.`
      });
      continue;
    }

    try {
      const result = await callProvider({ provider, messages, task, expectsJson, maxTokens });
      return {
        ok: true,
        ...result,
        attempts
      };
    } catch (error) {
      attempts.push({
        provider,
        model: getProviderModel(provider, task),
        status: getOpenAIStatus(error),
        code: getOpenAIErrorCode(error),
        type: getOpenAIErrorType(error),
        message: getSafeProviderError(provider, error)
      });
    }
  }

  return {
    ok: false,
    content: "",
    attempts,
    message: attempts.at(-1)?.message || "No configured LLM provider returned a response."
  };
}

async function testLlmConnection() {
  const result = await generateLlmCompletion({
    task: "key_test",
    expectsJson: false,
    maxTokens: 8,
    messages: [
      { role: "system", content: "Reply with exactly OK." },
      { role: "user", content: "ping" }
    ]
  });

  if (result.ok) {
    return {
      ok: true,
      provider: result.provider,
      model: result.model,
      temperature: result.temperature,
      sample: result.content,
      attempts: result.attempts,
      message: `${result.provider} accepted a minimal LLM test request.`
    };
  }

  return {
    ok: false,
    providerOrder: getProviderOrder(),
    keyConfigured: Boolean(getConfiguredApiKey()),
    huggingFaceKeyConfigured: Boolean(getHuggingFaceApiKey()),
    attempts: result.attempts,
    message: result.message
  };
}

module.exports = {
  generateLlmCompletion,
  getConfiguredApiKey,
  getHuggingFaceApiKey,
  getProviderModel,
  getProviderOrder,
  getTemperatureForTask,
  testLlmConnection
};
