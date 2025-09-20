import React from "react";

function TransactionList({ transactions, deleteTransaction, editTransaction }) {
  return (
    <div className="transaction-list">
      <h2>Transactions</h2>
      {transactions.length === 0 && <p>No transactions found.</p>}
      <ul>
        {transactions.map((t) => (
          <li key={t.id} className={t.type.toLowerCase()}>
            <span>{t.title}</span>
            <span>{t.category}</span>
            <span>{t.date}</span>
            <span>
              {t.type === "Income" ? "+" : "-"}${t.amount.toFixed(2)}
            </span>
            <div>
              <button onClick={() => editTransaction(t)}>Edit</button>
              <button onClick={() => deleteTransaction(t.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;
