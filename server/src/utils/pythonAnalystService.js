const { spawn } = require("child_process");
const path = require("path");

const ANALYST_TIMEOUT_MS = Number(process.env.PYTHON_ANALYST_TIMEOUT_MS || 7000);
const PYTHON_COMMANDS = (process.env.PYTHON_ANALYST_BIN || "python,python3,py")
  .split(",")
  .map((item) => item.trim())
  .filter(Boolean);
const analystScriptPath = path.join(__dirname, "..", "agents", "legal_analyst_agent.py");

const runPythonCommand = (command, payload) =>
  new Promise((resolve) => {
    const child = spawn(command, [analystScriptPath], {
      stdio: ["pipe", "pipe", "pipe"],
      windowsHide: true
    });

    let stdout = "";
    let stderr = "";
    let finished = false;

    const finish = (value) => {
      if (finished) {
        return;
      }

      finished = true;
      clearTimeout(timeout);
      resolve(value);
    };

    const timeout = setTimeout(() => {
      child.kill();
      finish(null);
    }, ANALYST_TIMEOUT_MS);

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });

    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    child.on("error", () => finish(null));

    child.on("close", (code) => {
      if (code !== 0 || !stdout.trim()) {
        if (stderr.trim() && process.env.DEBUG_PYTHON_ANALYST === "true") {
          console.warn("Python analyst stderr:", stderr.trim());
        }

        return finish(null);
      }

      try {
        finish(JSON.parse(stdout));
      } catch (error) {
        finish(null);
      }
    });

    child.stdin.end(JSON.stringify(payload));
  });

async function getAnalystContext(task, text) {
  if (process.env.ENABLE_PYTHON_ANALYST === "false") {
    return null;
  }

  const payload = {
    task,
    text: String(text || "").slice(0, 4000)
  };

  for (const command of PYTHON_COMMANDS) {
    const result = await runPythonCommand(command, payload);

    if (result && typeof result === "object") {
      return result;
    }
  }

  return null;
}

module.exports = { getAnalystContext };
