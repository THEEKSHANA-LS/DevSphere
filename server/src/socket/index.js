import jwt from 'jsonwebtoken';

/**
 * Socket.io server setup with authentication and room management.
 * Each authenticated user joins a personal room for targeted notifications.
 */
const initializeSocket = (io) => {
  // Authentication middleware for socket connections
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.headers?.cookie?.split('token=')[1]?.split(';')[0];

    if (!token) {
      return next(new Error('Authentication required'));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`🔌 User connected: ${socket.userId}`);

    // Join personal notification room
    socket.join(`user:${socket.userId}`);

    // Broadcast online status
    socket.broadcast.emit('user:online', { userId: socket.userId });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log(`🔌 User disconnected: ${socket.userId}`);
      socket.broadcast.emit('user:offline', { userId: socket.userId });
    });

    // Join/leave specific rooms (for future chat features)
    socket.on('join:room', (roomId) => {
      socket.join(roomId);
    });

    socket.on('leave:room', (roomId) => {
      socket.leave(roomId);
    });
  });
};

export default initializeSocket;
