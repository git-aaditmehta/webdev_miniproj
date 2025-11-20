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
// Use 127.0.0.1 instead of localhost to avoid IPv6 issues
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/inventory';

mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes
const productRoutes = require('./routes/products');
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
    res.send('Inventory API is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
