const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error('MONGO_URI is not set. Add it to server/.env.');
  process.exit(1);
}
const DB_NAME = process.env.DB_NAME || 'webdev';
// Routes
const productRoutes = require('./routes/products');
app.use('/api/products', productRoutes);
const ticketRoutes = require('./routes/tickets');
app.use('/api/tickets', ticketRoutes);

app.get('/', (req, res) => {
    res.send('Inventory API is running');
});

// Start server only after successful DB connection
async function startServer() {
    try {
        await mongoose.connect(MONGO_URI, { dbName: DB_NAME, useNewUrlParser: true, useUnifiedTopology: true });
        console.log('MongoDB connected successfully');
        console.log('Connected DB:', mongoose.connection.name, 'readyState:', mongoose.connection.readyState);

        const server = app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

        // Graceful shutdown
        const shutdown = (signal) => {
            console.log(`Received ${signal}. Closing server and mongoose connection...`);
            server.close(() => {
                mongoose.connection.close(false, () => {
                    console.log('Mongoose connection closed.');
                    process.exit(0);
                });
            });
        };

        process.on('SIGINT', () => shutdown('SIGINT'));
        process.on('SIGTERM', () => shutdown('SIGTERM'));

    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
}

startServer();
