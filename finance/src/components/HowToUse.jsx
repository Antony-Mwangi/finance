import React from "react";
import { useNavigate } from "react-router-dom";

function HowToUse() {
  const navigate = useNavigate();

  return (
    <div className="how-to-use">
      <h1>How to Use the Finance Tracker</h1>
      <ol>
        <li><strong>Add Transactions:</strong> Use the form to add Income or Expense with title, amount, category, and date.</li>
        <li><strong>Edit or Delete:</strong> Click "Edit" to modify a transaction or "Delete" to remove it.</li>
        <li><strong>Filter Transactions:</strong> Use the category dropdown or date picker to filter the transactions displayed.</li>
        <li><strong>Summary:</strong> Check total income, expenses, and balance at a glance in the summary cards.</li>
        <li><strong>Charts:</strong> Visualize income vs expense, expense breakdown, monthly summary, and balance over time.</li>
        <li><strong>CSV Export:</strong> Click "Export to CSV" to download your transactions.</li>
        <li><strong>Dark Mode:</strong> Toggle dark mode using the switch at the top right for a comfortable view.</li>
      </ol>

      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back to Home
      </button>
    </div>
  );
}

export default HowToUse;
