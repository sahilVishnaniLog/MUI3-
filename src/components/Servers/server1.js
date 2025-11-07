import express from "express";
import { createServer } from "http";
import { WebSocketServer } from "ws";
import { join, dirname } from "path";
import { mkdir, writeFile, access, constants } from "fs/promises";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server });

// Serve uploaded images
const uploadDir = join(__dirname, "uploads");
(await access(uploadDir, constants.F_OK)) ||
  (await mkdir(uploadDir, { recursive: true }));

app.use("/uploads", express.static(uploadDir));

// WebSocket: Handle image upload
wss.on("connection", (ws) => {
  console.log("Client connected via WebSocket");
  ws.on("message", async (data) => {
    try {
      // Expecting: JSON { filename, data: base64 or ArrayBuffer }
      const message = JSON.parse(data);
      if (message.type === "upload" && message.filename && message.data) {
        const filename = `${uuidv4()}_${message.filename}`;
        const filePath = join(uploadDir, filename);
        // Handle base64 or binary
        let buffer;
        if (
          typeof message.data === "string" &&
          message.data.startsWith("data:")
        ) {
          // base64 data URL
          const base64 = message.data.split(",")[1];
          buffer = Buffer.from(base64, "base64");
        } else {
          buffer = Buffer.from(message.data);
        }
        await writeFile(filePath, buffer);
        const url = `http://localhost:8080/uploads/${filename}`;
        // Send back URL to client
        ws.send(JSON.stringify({ type: "uploaded", url }));
        console.log(`Image saved: ${url}`);
      }
    } catch (err) {
      console.error("Error processing upload:", err);
      ws.send(JSON.stringify({ type: "error", message: "Upload failed" }));
    }
  });
  ws.on("close", () => {
    console.log("Client disconnected");
  });
});

const PORT = 8080; // hosted at port 8080
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Upload images via WebSocket, view at /uploads`);
});
