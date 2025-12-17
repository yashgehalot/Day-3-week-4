const Expense = require('../models/Expense');

// 1. Create Expense (Public - No User Check)
const createExpense = async (req, res) => {
  try {
    // We removed 'category', 'description', etc. to keep it simple for now, 
    // but you can add them back if your Frontend sends them.
    const { title, amount } = req.body;

    if (!title || !amount) {
      return res.status(400).json({ message: 'Please add all fields' });
    }

    // Create the expense WITHOUT the user field
    const expense = await Expense.create({
      title,
      amount,
      // user: req.user.id, <--- We removed this line so it doesn't crash
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Get All Expenses (Public - Fetch Everything)
const getExpenses = async (req, res) => {
  try {
    // Find ALL expenses in the database (don't filter by user)
    const expenses = await Expense.find(); 
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Get Single Expense (Public)
const getExpenseById = async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id);
        if(expense) {
            res.json(expense);
        } else {
            res.status(404).json({ message: "Expense not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. Update Expense (Public)
const updateExpense = async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id);
        if(expense) {
            const updatedExpense = await Expense.findByIdAndUpdate(
                req.params.id, 
                req.body, 
                { new: true }
            );
            res.json(updatedExpense);
        } else {
            res.status(404).json({ message: "Expense not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 5. Delete Expense (Public)
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (expense) {
      await expense.deleteOne();
      res.json({ message: "Expense removed" });
    } else {
      res.status(404).json({ message: "Expense not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createExpense, getExpenses, getExpenseById, updateExpense, deleteExpense };