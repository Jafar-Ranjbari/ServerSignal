 import { WebSocketServer } from "ws";

const PORT = process.env.PORT || 10000; // Render پورت رو از env میده
const wss = new WebSocketServer({ port: PORT });

wss.on("connection", (ws) => {
  console.log("New client connected");

  ws.on("message", (msg) => {
    console.log("Received:", msg.toString());
    // فرستادن پیام به همه کلاینت‌های دیگر
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === 1) {
        client.send(msg.toString());
      }
    });
  });

  ws.on("close", () => console.log("Client disconnected"));
});

console.log(`WebSocket server running on port ${PORT}`);
