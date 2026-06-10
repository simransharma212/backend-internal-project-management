import http from "http";
import jwt from "jsonwebtoken";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 3000;

// Create HTTP Server
const server = http.createServer(app);

// Create Socket.IO Server
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

// Socket Authentication Middleware
// io.use((socket, next) => {
//   try {
//     const token = socket.handshake.auth.token;

//     if (!token) {
//       return next(
//         new Error("Authentication token missing")
//       );
//     }

//     const decoded = jwt.verify(
//       token,
//       process.env.JWT_SECRET
//     );

//     socket.user = decoded;

//     next();
//   } catch (error) {
//     next(new Error("Invalid Token"));
//   }
// });
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth.token;

    const decoded = jwt.verify(
      token,
      process.env.SECRET_KEY
    );

    socket.user = decoded;

    next();
  } catch (error) {
    console.log(
      "JWT VERIFY ERROR:",
      error.message
    );

    next(new Error("Invalid Token"));
  }
});
// Socket Events
io.on("connection", (socket) => {
  console.log(
    `User Connected: ${socket.id}`
  );

  console.log(
    "Authenticated User:",
    socket.user
  );

  // Future Project Rooms
  socket.on(
    "join-project",
    (projectId) => {
      socket.join(projectId);

      console.log(
        `${socket.id} joined project ${projectId}`
      );
    }
  );

  socket.on("disconnect", () => {
    console.log(
      `User Disconnected: ${socket.id}`
    );
  });
});

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    server.listen(PORT, () => {
      console.log(
        `Server running on port ${PORT}`
      );
    });
  } catch (error) {
    console.error(
      "Server startup error:",
      error
    );
  }
};

startServer();