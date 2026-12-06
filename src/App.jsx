import { useState, useEffect } from "react";
import "./App.css";

function App() {
 
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

const [expenses, setExpenses] = useState(() => {
  const savedExpenses = localStorage.getItem("expenses");

  return savedExpenses ? JSON.parse(savedExpenses) : [];
});
 useEffect(() => {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}, [expenses]);
  function handleAddExpense(event) {
    event.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid title and amount");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
      category: category
    };

    setExpenses([...expenses, newExpense]);

    setTitle("");
    setAmount("");
    setCategory("Food");
    setShowForm(false);
  }
function handleDeleteExpense(id) {
  const updatedExpenses = expenses.filter(
    (expense) => expense.id !== id
  );

  setExpenses(updatedExpenses);
}
  return (
    <div className="container">

      <header className="header">
        <div>
          <h1>Expense Tracker</h1>
          <p>Manage your money smartly</p>
        </div>

        <button
          className="add-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Add Expense
        </button>
      </header>

      {showForm && (
        <form className="expense-form" onSubmit={handleAddExpense}>
          <h2>Add New Expense</h2>

          <input
            type="text"
            placeholder="Expense title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Other</option>
          </select>

          <button type="submit" className="add-btn">
            Save Expense
          </button>
        </form>
      )}

      <section className="summary">
        <div className="card">
          <h3>Total Expenses</h3>
          <h2>
            ₹{expenses.reduce((total, item) => total + item.amount, 0)}
          </h2>
        </div>

        <div className="card">
          <h3>This Month</h3>
          <h2>
            ₹{expenses.reduce((total, item) => total + item.amount, 0)}
          </h2>
        </div>

        <div className="card">
          <h3>Total Transactions</h3>
          <h2>{expenses.length}</h2>
        </div>
      </section>

      <section className="expenses">
        <h2>Recent Expenses</h2>

        {expenses.length === 0 ? (
          <p className="empty-message">No expenses added yet.</p>
        ) : (
          expenses.map((expense) => (
  <div className="expense-item" key={expense.id}>
    <div>
      <h3>{expense.title}</h3>
      <p>{expense.category}</p>
    </div>

    <div className="expense-actions">
      <h3>₹{expense.amount}</h3>

      <button
        className="delete-btn"
        onClick={() => handleDeleteExpense(expense.id)}
      >
        Delete
      </button>
    </div>
  </div>
))
        )}
      </section>

    </div>
  );
}

export default App;