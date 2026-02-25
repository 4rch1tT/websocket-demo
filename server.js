import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

// Connection Event
wss.on("connection", (socket, request) => {
  const ip = request.socket.remoteAddress;

  socket.on("message", (raw) => {
    console.log({ raw });

    wss.clients.forEach((client) => {
      if (client.readyState === 1) client.send(`Server Broadcast: ${message}`);
    });
  });
});
