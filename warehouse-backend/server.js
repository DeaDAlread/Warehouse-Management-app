const http = require("http");
const { URL } = require("url");

const PORT = process.env.PORT || 4000;

const permissions = {
  "Warehouse Manager": ["dashboard", "users", "inventory", "vendors", "purchases", "receiving", "search", "issue", "delivery", "reports"],
  "Warehouse Staff": ["dashboard", "users", "inventory", "vendors", "search", "issue", "delivery"],
  "Purchasing Officer": ["dashboard", "vendors", "purchases", "receiving", "search", "reports"],
  Employee: ["dashboard", "search", "issue", "delivery"],
  Accountant: ["dashboard", "search", "reports"]
};

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", chunk => (raw += chunk));
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function parseUser(reqUrl) {
  const role = reqUrl.searchParams.get("role") || "Employee";
  const username = reqUrl.searchParams.get("username") || "demo";
  return { username, role };
}

function requireAccess(user, screenKey) {
  const allowed = permissions[user.role] || [];
  return allowed.includes(screenKey);
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host}`);
  const path = reqUrl.pathname;

  if (req.method === "GET" && path === "/health") {
    return sendJson(res, 200, { ok: true, service: "warehouse-backend" });
  }

  if (req.method === "GET" && path === "/authz/check") {
    const user = parseUser(reqUrl);
    const screen = reqUrl.searchParams.get("screen") || "";
    return sendJson(res, 200, { username: user.username, role: user.role, screen, allowed: requireAccess(user, screen) });
  }

  if (req.method === "POST" && path === "/issue/generate-no") {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    // Demo sequence only; replace with DB sequence in production.
    const seq = String(Math.floor(Math.random() * 900) + 100);
    return sendJson(res, 200, { issueNo: `ISS-${y}${m}${d}-${seq}` });
  }

  if (req.method === "POST" && path === "/users/validate") {
    try {
      const body = await readJsonBody(req);
      const role = body.role || "";
      if (!permissions[role]) return sendJson(res, 400, { ok: false, error: "Unknown role" });
      if (!body.username || String(body.username).trim().length < 3) return sendJson(res, 400, { ok: false, error: "Username too short" });
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  return sendJson(res, 404, { ok: false, error: "Not found" });
});

server.listen(PORT, () => {
  console.log(`warehouse-backend listening on ${PORT}`);
});
