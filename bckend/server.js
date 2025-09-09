const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
const server = http.createServer(app);   // create HTTP server

const io = new Server(server,{   // attach socket.io to it
cors:{
origin: "http://localhost:5173",
methods: ["GET", "POST"]
} }); 


app.use(cors());       

app.use(express.json());

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on('chat message', (msg) => {
    console.log(`Message received:$ {msg}`);
    io.emit('chat message', msg); // broadcast the message to all clients
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
