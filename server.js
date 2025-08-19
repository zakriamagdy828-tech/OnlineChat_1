// Import the necessary modules: Express for the server and Socket.IO for real-time communication.
const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');

// Initialize Express and create an HTTP server.
const app = express();
const httpServer = createServer(app);

// Create a new Socket.IO server instance.
const io = new Server(httpServer, {
    // Enable Cross-Origin Resource Sharing (CORS) so the client can connect.
    cors: {
        origin: "*", // Allows connections from any origin. For production, specify your domain.
        methods: ["GET", "POST"]
    }
});

// Serve the 'index.html' file when a client connects to the root URL.
// In a real-world app, you would serve your static files here.
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Listen for incoming connections from clients.
io.on('connection', (socket) => {
    console.log(`A user connected with ID: ${socket.id}`);

    // Listen for the 'chat message' event from a client.
    socket.on('chat message', (msg) => {
        console.log(`Message received from ${msg.senderId}: ${msg.text}`);
        
        // Broadcast the received message to all connected clients.
        // The 'emit' method sends the event to everyone, including the sender.
        io.emit('chat message', msg);
    });

    // Listen for a client disconnecting.
    socket.on('disconnect', () => {
        console.log(`User disconnected with ID: ${socket.id}`);
    });
});

// Start the server and listen on port 3000.
const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});
