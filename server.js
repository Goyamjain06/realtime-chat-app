require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const session = require("express-session");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const chatSocket = require("./sockets/chat");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();
const server = http.createServer(app);

const io = new Server(server);

app.use(cors());
app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-secret-change-in-production",
    resave: false,
    saveUninitialized: true,
  })
);

app.use("/auth", authRoutes);

app.get("/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You are authenticated",
    user: req.session.user,
  });
});

app.use(express.static("public"));

chatSocket(io);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
