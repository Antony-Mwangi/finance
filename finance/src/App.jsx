import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Summary from "./components/Summary";
import ChartView from "./components/ChartView";
import HowToUse from "./components/HowToUse";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState({ category: "All", date: "" });
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("transactions");
    if (data) setTransactions(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    if (editingTransaction) {
      setTransactions(
        transactions.map((t) =>
          t.id === editingTransaction.id ? { ...transaction, id: t.id } : t
        )
      );
      setEditingTransaction(null);
    } else {
      setTransactions([{ ...transaction, id: Date.now() }, ...transactions]);
    }
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const editTransaction = (transaction) => {
    setEditingTransaction(transaction);
  };

  const filteredTransactions = transactions.filter((t) => {
    return (
      (filter.category === "All" || t.category === filter.category) &&
      (filter.date === "" || t.date === filter.date)
    );
  });

  const exportToCSV = () => {
    if (transactions.length === 0) return;
    const headers = ["Title", "Amount", "Type", "Category", "Date"];
    const rows = transactions.map((t) => [
      t.title,
      t.amount,
      t.type,
      t.category,
      t.date,
    ]);
    let csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((e) => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "transactions.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Router>
      <div className={`app ${darkMode ? "dark-mode" : ""}`}>
        <nav className="navbar">
          <Link to="/">Home</Link> | <Link to="/how-to-use">How to Use</Link>
          <div className="dark-toggle">
            <label>
              <input
                type="checkbox"
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
              />
              Dark Mode
            </label>
          </div>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <h1>Finance Tracker 💰</h1>
                <Summary transactions={transactions} />
                <TransactionForm
                  addTransaction={addTransaction}
                  editingTransaction={editingTransaction}
                />
                <button onClick={exportToCSV} className="export-btn">
                  Export to CSV
                </button>
                <div className="filters">
                  <label>
                    Filter by Category:
                    <select
                      value={filter.category}
                      onChange={(e) =>
                        setFilter({ ...filter, category: e.target.value })
                      }
                    >
                      <option value="All">All</option>
                      <option value="Income">Income</option>
                      <option value="Food">Food</option>
                      <option value="Bills">Bills</option>
                      <option value="Travel">Travel</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>
                  <label>
                    Filter by Date:
                    <input
                      type="date"
                      value={filter.date}
                      onChange={(e) =>
                        setFilter({ ...filter, date: e.target.value })
                      }
                    />
                  </label>
                </div>
                <TransactionList
                  transactions={filteredTransactions}
                  deleteTransaction={deleteTransaction}
                  editTransaction={editTransaction}
                />
                <ChartView transactions={transactions} />
              </>
            }
          />

          <Route path="/how-to-use" element={<HowToUse />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
