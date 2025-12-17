// FILE: routes/expensesRoutes.js
const express = require('express');
const router = express.Router();

// Import Controllers
const { 
  createExpense, 
  getExpenses, 
  getExpenseById, 
  updateExpense, 
  deleteExpense 
} = require('../controllers/expenseController');

// --- MIDDLEWARE SECTION ---
// We commented this out for Day 3 so your frontend can access data without login errors.
// const { protect } = require('../middleware/authMiddleware'); 
// router.use(protect); 

// --- ROUTES SECTION ---
// 1. Get all expenses (For the list on your frontend)
router.get('/', getExpenses); 

// 2. Create a new expense (For the form on your frontend)
router.post('/', createExpense); 

// 3. Other operations (Optional for today)
router.get('/:id', getExpenseById); 
router.put('/:id', updateExpense); 
router.delete('/:id', deleteExpense); 

module.exports = router;