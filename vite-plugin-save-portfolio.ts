import type { Plugin } from "vite";
import fs from "fs";
import path from "path";

const DATA_FILE = "portfolio-data.json";

export function savePortfolioPlugin(): Plugin {
  return {
    name: "save-portfolio-data",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.method === "POST" && req.url === "/api/save-portfolio-data") {
          let body = "";
          req.on("data", (chunk) => (body += chunk));
          req.on("end", () => {
            try {
              const data = JSON.parse(body);
              const publicDir = path.resolve(process.cwd(), "public");
              const filePath = path.join(publicDir, DATA_FILE);
              fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ ok: true }));
            } catch (err) {
              res.statusCode = 500;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ error: String(err) }));
            }
          });
        } else {
          next();
        }
      });
    },
  };
}
