import express from "express";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";

// dotenv loads the environment files from dotenv file from process.env file

dotenv.config();

const app = express();
const server = http.createServer(app);

// Socket.IO uses the same HTTP server; configure CORS for the frontend.
const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:8000",
    ],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

const port = process.env.PORT || 5000;

io.on("connection", (socket) => {
  console.log("Client connected");
  socket.on("disconnect", () => console.log("Client disconnected"));
  socket.on('chat message', (msg)=> console.log("Obtained message", msg))
});


app.get("/", (req, res) => {
  res.send("Congratulations HHLD folks");
});

// Start the shared HTTP server so Socket.IO is reachable.
server.listen(port, () => {
  console.log(`Listening at ${port}`);
});
