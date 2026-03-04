module.exports = function(io) {

    io.on("connection", (socket) => {
  
      let currentRoom = null;
  
      socket.on("join_room", (room) => {
        currentRoom = room;
        socket.join(room);
  
        io.to(room).emit("receive_message", {
          user: "System",
          message: "A user joined the room",
          time: new Date().toLocaleTimeString()
        });
      });
  
      socket.on("send_message", (data) => {
        if (!currentRoom) return;
  
        io.to(currentRoom).emit("receive_message", {
          user: data.user,
          message: data.message,
          time: new Date().toLocaleTimeString()
        });
      });
  
      socket.on("disconnect", () => {
        if (currentRoom) {
          io.to(currentRoom).emit("receive_message", {
            user: "System",
            message: "A user left the room",
            time: new Date().toLocaleTimeString()
          });
        }
      });
  
    });
  
  };