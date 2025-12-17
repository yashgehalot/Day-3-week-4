const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
    // 1. USER: Changed to 'required: false' for today's public task
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false 
    },

    // 2. TITLE: Kept required (Your form sends this)
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true
    },

    // 3. AMOUNT: Kept required (Your form sends this)
    amount: {
        type: Number,
        required: [true, 'Please add a positive number']
    },

    // 4. CATEGORY: Added a 'default' value so it doesn't fail if missing
    category: {
        type: String,
        default: 'General', // Default value if frontend doesn't send one
    },

    // 5. DESCRIPTION: Already optional
    description: {
        type: String,
        required: false
    },

    // 6. STATUS: Already has a default
    status: { 
        type: String, 
        default: "Completed" 
    },

    // 7. DATE: Already has a default
    date: {
        type: Date,
        default: Date.now
    }

}, { 
    timestamps: true 
});

module.exports = mongoose.model('Expense', ExpenseSchema);