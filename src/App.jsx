import "./App.css";

function App() {
  return (
    <div className="container">

      {/* Header */}
      <header className="header">
        <div>
          <h1>Expense Tracker</h1>
          <p>Manage your money smartly</p>
        </div>

        <button className="add-btn">+ Add Expense</button>
      </header>

      {/* Summary Cards */}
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

      {/* Recent Expenses */}
      <section className="expenses">
        <h2>Recent Expenses</h2>
        <p className="empty-message">No expenses added yet.</p>
      </section>

    </div>
  );
}

export default App;