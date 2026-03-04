const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const session = require("express-session");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const chatSocket = require("./sockets/chat");
const authMiddleware = require("./middleware/authMiddleware"); // added

const app = express();
const server = http.createServer(app);

const io = new Server(server);

app.use(cors());
app.use(express.json());

app.use(
  session({
    secret: "chat-secret",
    resave: false,
    saveUninitialized: true,
  })
);

app.use("/auth", authRoutes);

// protected route (added)
app.get("/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You are authenticated",
    user: req.session.user,
  });
});

app.use(express.static("public"));

chatSocket(io);

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});