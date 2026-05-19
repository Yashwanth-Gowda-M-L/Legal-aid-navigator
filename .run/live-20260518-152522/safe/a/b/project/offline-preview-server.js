const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { legalCategories } = require("./server/src/data/legalCategories");
const documents = require("./server/src/data/documents");
const { getLegalGuidance } = require("./server/src/utils/legalGuidance");

const port = process.env.PORT || 5173;
const publicDir = path.join(__dirname, "preview");
const users = new Map();
const sessions = new Map();
const savedIssues = new Map();
const chats = new Map();
const downloads = new Map();

const send = (res, status, data, type = "application/json") => {
  res.writeHead(status, {
    "Content-Type": type,
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS"
  });
  res.end(type === "application/json" ? JSON.stringify(data) : data);
};

const readBody = (req) =>
  new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        resolve({});
      }
    });
  });

const hash = (value) => crypto.createHash("sha256").update(value).digest("hex");
const token = () => crypto.randomBytes(24).toString("hex");

const getUser = (req) => {
  const header = req.headers.authorization || "";
  const sessionToken = header.startsWith("Bearer ") ? header.slice(7) : "";
  const email = sessions.get(sessionToken);
  return email ? users.get(email) : null;
};

const publicUser = (user) => ({
  id: user.email,
  name: user.name,
  email: user.email,
  preferredLanguage: user.preferredLanguage || "en"
});

const serveFile = (res, pathname) => {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.normalize(path.join(publicDir, safePath));

  if (!filePath.startsWith(publicDir)) {
    return send(res, 403, "Forbidden", "text/plain");
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      fs.readFile(path.join(publicDir, "index.html"), (fallbackError, fallbackContent) => {
        if (fallbackError) return send(res, 404, "Not found", "text/plain");
        send(res, 200, fallbackContent, "text/html");
      });
      return;
    }

    const ext = path.extname(filePath);
    const type =
      ext === ".css" ? "text/css" : ext === ".js" ? "text/javascript" : "text/html";
    send(res, 200, content, type);
  });
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "OPTIONS") {
    return send(res, 204, {});
  }

  if (!url.pathname.startsWith("/api")) {
    return serveFile(res, url.pathname);
  }

  if (req.method === "GET" && url.pathname === "/api/health") {
    return send(res, 200, {
      status: "ok",
      service: "Legal Aid Navigator offline preview API",
      timestamp: new Date().toISOString()
    });
  }

  if (req.method === "GET" && url.pathname.startsWith("/api/translations/")) {
    const lang = decodeURIComponent(url.pathname.split("/").pop()).replace(/[^a-z]/gi, "");
    const filePath = path.join(__dirname, "client", "src", "i18n", `${lang}.json`);
    fs.readFile(filePath, "utf8", (error, content) => {
      if (error) return send(res, 404, { message: "Translation file not found." });
      send(res, 200, JSON.parse(content));
    });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/legal/categories") {
    return send(res, 200, { categories: legalCategories });
  }

  if (req.method === "GET" && url.pathname.startsWith("/api/legal/categories/")) {
    const slug = decodeURIComponent(url.pathname.split("/").pop());
    const category = legalCategories.find((item) => item.slug === slug);
    return category
      ? send(res, 200, { category })
      : send(res, 404, { message: "Legal category not found." });
  }

  if (req.method === "GET" && url.pathname === "/api/documents") {
    return send(res, 200, { documents });
  }

  if (req.method === "POST" && url.pathname.match(/^\/api\/documents\/.+\/download$/)) {
    const slug = decodeURIComponent(url.pathname.split("/")[3]);
    const document = documents.find((item) => item.slug === slug);
    const user = getUser(req);
    if (!document) return send(res, 404, { message: "Document not found." });
    if (user) {
      const list = downloads.get(user.email) || [];
      list.unshift({ _id: token(), documentSlug: slug, documentTitle: document.title, downloadedAt: new Date() });
      downloads.set(user.email, list);
    }
    return send(res, 200, { document });
  }

  if (req.method === "POST" && url.pathname === "/api/ai/chat") {
    const body = await readBody(req);
    const guidance = getLegalGuidance(body.message || "");
    const user = getUser(req);
    if (user) {
      const list = chats.get(user.email) || [];
      list.unshift({
        _id: token(),
        question: body.message || "",
        response: guidance.responseText,
        category: guidance.category,
        createdAt: new Date()
      });
      chats.set(user.email, list);
    }
    return send(res, 200, { message: guidance.responseText, guidance });
  }

  if (req.method === "POST" && url.pathname === "/api/auth/signup") {
    const body = await readBody(req);
    if (!body.name || !body.email || !body.password || body.password !== body.confirmPassword) {
      return send(res, 400, { message: "Please enter valid signup details." });
    }
    if (users.has(body.email.toLowerCase())) {
      return send(res, 409, { message: "An account with this email already exists." });
    }
    const user = {
      name: body.name,
      email: body.email.toLowerCase(),
      password: hash(body.password),
      preferredLanguage: body.preferredLanguage || "en"
    };
    users.set(user.email, user);
    const sessionToken = token();
    sessions.set(sessionToken, user.email);
    return send(res, 201, { token: sessionToken, user: publicUser(user) });
  }

  if (req.method === "POST" && url.pathname === "/api/auth/login") {
    const body = await readBody(req);
    const user = users.get(String(body.email || "").toLowerCase());
    if (!user || user.password !== hash(body.password || "")) {
      return send(res, 401, { message: "Invalid email or password." });
    }
    const sessionToken = token();
    sessions.set(sessionToken, user.email);
    return send(res, 200, { token: sessionToken, user: publicUser(user) });
  }

  if (req.method === "GET" && url.pathname === "/api/user/profile") {
    const user = getUser(req);
    return user ? send(res, 200, { user: publicUser(user) }) : send(res, 401, { message: "Not authorized." });
  }

  if (req.method === "POST" && url.pathname === "/api/saved-issues") {
    const user = getUser(req);
    if (!user) return send(res, 401, { message: "Please log in first." });
    const body = await readBody(req);
    const list = savedIssues.get(user.email) || [];
    list.unshift({ _id: token(), ...body, status: "saved", createdAt: new Date() });
    savedIssues.set(user.email, list);
    return send(res, 201, { savedIssue: list[0] });
  }

  if (req.method === "GET" && url.pathname === "/api/saved-issues") {
    const user = getUser(req);
    return send(res, 200, { savedIssues: user ? savedIssues.get(user.email) || [] : [] });
  }

  if (req.method === "GET" && url.pathname === "/api/ai/chats") {
    const user = getUser(req);
    return send(res, 200, { chats: user ? chats.get(user.email) || [] : [] });
  }

  if (req.method === "GET" && url.pathname === "/api/documents/downloads/me") {
    const user = getUser(req);
    return send(res, 200, { downloads: user ? downloads.get(user.email) || [] : [] });
  }

  if (req.method === "POST" && url.pathname === "/api/contact") {
    return send(res, 201, { message: "Your message has been received in preview mode." });
  }

  return send(res, 404, { message: "Route not found." });
});

server.listen(port, () => {
  console.log(`Legal Aid Navigator preview running at http://localhost:${port}`);
});
