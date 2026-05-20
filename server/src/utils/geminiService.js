const { GoogleGenerativeAI } = require("@google/generative-ai");

const DEFAULT_AI_MODEL = "gemini-2.5-flash";

function createAIServiceError(error) {
  const serviceError = new Error(error.message || "Gemini request failed");
  serviceError.statusCode = 503;
  return serviceError;
}

async function generateAIResponse(message) {
  if (!process.env.GEMINI_API_KEY) {
    const error = new Error("GEMINI_API_KEY is missing in server/.env");
    error.statusCode = 503;
    throw error;
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
      model: process.env.AI_MODEL || DEFAULT_AI_MODEL
    });

    const result = await model.generateContent(`
You are a helpful Indian legal aid assistant for common citizens.
Explain in simple words.
Do not claim to be a lawyer.

User question:
${message}
`);

    const response = await result.response;
    const text = response.text();

    if (!text || !text.trim()) {
      throw new Error("Gemini returned an empty response");
    }

    return text.trim();
  } catch (error) {
    console.error("Gemini API Error:", error.message);
    throw createAIServiceError(error);
  }
}

module.exports = { DEFAULT_AI_MODEL, generateAIResponse };
