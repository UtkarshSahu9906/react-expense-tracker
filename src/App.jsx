import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [filterCategory, setFilterCategory] = useState("All");

  const [editingId, setEditingId] = useState(null);

  // Load expenses from LocalStorage
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  // Save expenses to LocalStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Reset form
  function resetForm() {
    setTitle("");
    setAmount("");
    setCategory("Food");
    setEditingId(null);
    setShowForm(false);
  }

  // Add or update expense
  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid title and amount");
      return;
    }

    if (editingId !== null) {
      const updatedExpenses = expenses.map((expense) =>
        expense.id === editingId
          ? {
              ...expense,
              title: title.trim(),
              amount: Number(amount),
              category: category,
            }
          : expense
      );

      setExpenses(updatedExpenses);
    } else {
      const newExpense = {
        id: Date.now(),
        title: title.trim(),
        amount: Number(amount),
        category: category,
        date: new Date().toISOString(),
      };

      setExpenses([...expenses, newExpense]);
    }

    resetForm();
  }

  // Open edit form
  function handleEditExpense(expense) {
    setTitle(expense.title);
    setAmount(String(expense.amount));
    setCategory(expense.category);
    setEditingId(expense.id);
    setShowForm(true);
  }

  // Delete expense
  function handleDeleteExpense(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  }

  // Filter expenses
  const filteredExpenses = expenses.filter((expense) => {
    return (
      filterCategory === "All" ||
      expense.category === filterCategory
    );
  });

  // Total expenses
  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  // Monthly expenses
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyTotal = expenses
    .filter((expense) => {
      if (!expense.date) return false;

      const expenseDate = new Date(expense.date);

      return (
        expenseDate.getMonth() === currentMonth &&
        expenseDate.getFullYear() === currentYear
      );
    })
    .reduce((total, expense) => total + expense.amount, 0);

  return (
    <div className="container">

      {/* Header */}
      <header className="header">
        <div>
          <h1>Expense Tracker</h1>
          <p>Manage your money smartly</p>
        </div>

        <button
          className="add-btn"
          onClick={() => {
            if (showForm) {
              resetForm();
            } else {
              setShowForm(true);
            }
          }}
        >
          + Add Expense
        </button>
      </header>

      {/* Add / Edit Form */}
      {showForm && (
        <form className="expense-form" onSubmit={handleSubmit}>
          <h2>
            {editingId !== null ? "Edit Expense" : "Add New Expense"}
          </h2>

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
            {editingId !== null ? "Update Expense" : "Save Expense"}
          </button>

          <button
            type="button"
            className="delete-btn"
            onClick={resetForm}
          >
            Cancel
          </button>
        </form>
      )}

      {/* Summary */}
      <section className="summary">
        <div className="card">
          <h3>Total Expenses</h3>
          <h2>₹{totalExpenses}</h2>
        </div>

        <div className="card">
          <h3>This Month</h3>
          <h2>₹{monthlyTotal}</h2>
        </div>

        <div className="card">
          <h3>Total Transactions</h3>
          <h2>{expenses.length}</h2>
        </div>
      </section>

      {/* Expense List */}
      <section className="expenses">
        <h2>Recent Expenses</h2>

        <select
          className="filter-select"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Other">Other</option>
        </select>

        {filteredExpenses.length === 0 ? (
          <p className="empty-message">
            {expenses.length === 0
              ? "No expenses added yet."
              : "No expenses found in this category."}
          </p>
        ) : (
          filteredExpenses.map((expense) => (
            <div className="expense-item" key={expense.id}>
              <div>
                <h3>{expense.title}</h3>
                <p>{expense.category}</p>
                <p>
                  {expense.date
                    ? new Date(expense.date).toLocaleDateString()
                    : "Date unavailable"}
                </p>
              </div>

              <div className="expense-actions">
                <h3>₹{expense.amount}</h3>

                <button
                  className="add-btn"
                  onClick={() => handleEditExpense(expense)}
                >
                  Edit
                </button>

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