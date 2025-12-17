// 1. IMPORTS
import { useState, useEffect } from 'react';
import './App.css'; // You can keep this if you want basic styling

function App() {
  // 2. STATE MANAGEMENT
  // State for storing the list of expenses from the backend
  const [expenses, setExpenses] = useState([]);
  
  // State for the form inputs (Title and Amount)
  const [formData, setFormData] = useState({ 
    title: '', 
    amount: '' 
  });
  
  // State for showing success/error messages
  const [message, setMessage] = useState({ type: '', text: '' });

  // 3. FETCH DATA (Task 1)
  // This runs automatically when the page loads
  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      // fetching data from your backend
      const response = await fetch('http://localhost:3000/api/expenses');
      const data = await response.json();
      setExpenses(data); // update the list on screen
    } catch (error) {
      console.error("Error fetching data:", error);
      setMessage({ type: 'error', text: 'Error: Could not load data. Is Backend running?' });
    }
  };

  // 4. HANDLE INPUT CHANGES
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 5. SUBMIT FORM (Task 2 & 3)
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents page refresh

    // Validation: Check if fields are empty
    if (!formData.title || !formData.amount) {
      setMessage({ type: 'error', text: 'Please fill in all fields!' });
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newData = await response.json();
        
        // Update the list immediately without refreshing
        setExpenses([...expenses, newData]);

        // Clear the form
        setFormData({ title: '', amount: '' });
        
        // Show success message
        setMessage({ type: 'success', text: 'Expense added successfully!' });

        // Hide message after 3 seconds
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } else {
         setMessage({ type: 'error', text: 'Failed to save to backend.' });
      }
    } catch (error) {
      console.error(error);
      setMessage({ type: 'error', text: 'Server error. Is Backend running?' });
    }
  };

  // 6. RENDER THE UI (HTML)
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Expense Tracker</h1>

      {/* Message Box */}
      {message.text && (
        <div style={{ 
          padding: '10px',
          marginBottom: '20px',
          backgroundColor: message.type === 'error' ? '#ffebee' : '#e8f5e9',
          color: message.type === 'error' ? 'red' : 'green',
          border: '1px solid',
          borderColor: message.type === 'error' ? 'red' : 'green'
        }}>
          {message.text}
        </div>
      )}

      {/* Form Section */}
      <div style={{ marginBottom: '30px' }}>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Expense Title (e.g., Food)"
            value={formData.title}
            onChange={handleChange}
            style={{ padding: '10px', marginRight: '10px', width: '200px' }}
          />
          <input
            type="number"
            name="amount"
            placeholder="Amount (e.g., 500)"
            value={formData.amount}
            onChange={handleChange}
            style={{ padding: '10px', marginRight: '10px', width: '100px' }}
          />
          <button 
            type="submit" 
            style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: 'blue', color: 'white', border: 'none' }}
          >
            Add Expense
          </button>
        </form>
      </div>

      {/* List Section */}
      <h2>My Expenses</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {expenses.length === 0 ? <p>No expenses found.</p> : null}
        
        {expenses.map((item) => (
          <li key={item._id} style={{ 
            borderBottom: '1px solid #ccc', 
            padding: '10px 0',
            display: 'flex',
            justifyContent: 'space-between',
            maxWidth: '400px'
          }}>
            <span>{item.title}</span>
            <span style={{ fontWeight: 'bold' }}>₹{item.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;