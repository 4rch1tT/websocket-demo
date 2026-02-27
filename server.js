import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

// Connection Event
wss.on("connection", (socket, request) => {
  const ip = request.socket.remoteAddress;

  socket.on("message", (raw) => {
    const message = raw.toString();
    console.log({ raw });

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN)
        client.send(`Server Broadcast: ${message}`);
    });
  });

  socket.on("error", (err) => {
    console.error(`Error ${err.message}: ${ip}`);
  });

  socket.on("close", () => {
    console.log("Client Disconnected");
  });
});

console.log("Websocket Server live on ws://localhost:8080");
