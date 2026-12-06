import { useState } from "react";
import "./App.css";

function App() {
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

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
        <form className="expense-form">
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

          <button type="button" className="add-btn">
            Save Expense
          </button>
        </form>
      )}

      <section className="summary">
        <div className="card">
          <h3>Total Expenses</h3>
          <h2>₹0</h2>
        </div>

        <div className="card">
          <h3>This Month</h3>
          <h2>₹0</h2>
        </div>

        <div className="card">
          <h3>Total Transactions</h3>
          <h2>0</h2>
        </div>
      </section>

      <section className="expenses">
        <h2>Recent Expenses</h2>
        <p className="empty-message">No expenses added yet.</p>
      </section>

    </div>
  );
}

export default App;