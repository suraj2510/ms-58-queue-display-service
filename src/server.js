import http from "http";
import { WebSocketServer } from "ws";
import app from "./app.js";

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

wss.on("connection", ws => {
  console.log("📡 Client connected to WebSocket");
});

const broadcast = (data) => {
  wss.clients.forEach(client => {
    if (client.readyState === 1) {
      client.send(JSON.stringify(data));
    }
  });
};

// make broadcast available to routes
app.set("broadcast", broadcast);

server.listen(4000, () => {
  console.log("🚀 MS-58 Backend running at http://localhost:4000");
});
