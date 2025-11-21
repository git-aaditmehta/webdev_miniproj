const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String },
    message: { type: String, required: true },
    status: { type: String, enum: ['open', 'closed', 'pending'], default: 'open' }
}, { timestamps: true });

// Bind explicitly to the 'tickets' collection
module.exports = mongoose.model('Ticket', ticketSchema, 'tickets');
