const express = require('express');
const cors = require('cors'); // Declared ONLY ONCE here
const dotenv = require('dotenv').config();
const connectDB = require('./Config/db'); 

const port = process.env.PORT || 3000; 

// 1. Initialize App
const app = express();

// 2. Connect to Database
connectDB(); 

// --- MIDDLEWARE ---
app.use(cors()); 
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// --- ROUTES ---
// Ensure this points to your actual file name (expensesRoutes.js)
// NEW (Matches your file 'expenseRoutes.js')
// NEW (Matches your file 'expenseRoutes.js')
app.use('/api/expenses', require('./routes/expenseRoutes'));
// --- DAY 1 TEST ROUTE ---
app.get('/api/day1', (req, res) => {
    res.json({ message: "Backend Working!" });
});

// --- DAY 2 TASK (Optional) ---
app.post('/api/day2-test', (req, res) => {
    const receivedData = req.body;
    console.log("Day 2 POST Request Received:", receivedData);
    res.status(201).json({
        message: "Data received successfully!",
        data: receivedData
    });
});

// --- START SERVER ---
app.listen(port, () => console.log(`Server started on port ${port}`));