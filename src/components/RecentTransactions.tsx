
import { useState } from "react";
import type { Transaction } from "../types";

type RecentTransactionsProps = {
  transactions: Transaction[];
  loading: boolean;
  addTransaction: (
    transaction: Omit<Transaction, "id" | "date">
  ) => Promise<void>;
  updateTransaction: (transaction: Transaction) => Promise<void>;
  deleteTransaction: (id: number) => Promise<void>;
};

function RecentTransactions({
  transactions,
  loading,
  addTransaction,
  updateTransaction,
  deleteTransaction,
}: RecentTransactionsProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setAmount("");
    setCategory("");
    setType("expense");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0 || !category) {
      alert("Please enter valid transaction details.");
      return;
    }

    const transactionData = {
      title: title.trim(),
      amount: Number(amount),
      category,
      type,
    };

    if (editingId !== null) {
      const existingTransaction = transactions.find(
        (transaction) => transaction.id === editingId
      );

      if (existingTransaction) {
        await updateTransaction({
          ...existingTransaction,
          ...transactionData,
        });
      }
    } else {
      await addTransaction(transactionData);
    }

    resetForm();
  }

  function handleEdit(transaction: Transaction) {
    setEditingId(transaction.id);
    setTitle(transaction.title);
    setAmount(String(transaction.amount));
    setCategory(transaction.category);
    setType(transaction.type);
  }

  async function handleDelete(id: number) {
    await deleteTransaction(id);

    if (editingId === id) {
      resetForm();
    }
  }

  return (
    <section className="transactions-section">
      <div className="transactions-header">
        <h2>Recent Transactions</h2>
      </div>

      <form onSubmit={handleSubmit} className="transaction-form">
        <input
          type="text"
          placeholder="Transaction title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Salary">Salary</option>
          <option value="Other">Other</option>
        </select>

        <select
          value={type}
          onChange={(e) =>
            setType(e.target.value as "income" | "expense")
          }
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <button type="submit">
          {editingId !== null ? "Update Transaction" : "Add Transaction"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      {loading ? (
        <p>Loading transactions...</p>
      ) : transactions.length === 0 ? (
        <p>No transactions found. Add your first transaction!</p>
      ) : (
        <div className="transactions-list">
          {transactions.map((transaction) => (
            <div className="transaction-item" key={transaction.id}>
              <div className="transaction-info">
                <span
                  className={`transaction-icon ${transaction.type}`}
                >
                  {transaction.type === "income" ? "↙" : "↗"}
                </span>

                <div>
                  <h3>{transaction.title}</h3>
                  <p>
                    {transaction.category} · {transaction.date}
                  </p>
                </div>
              </div>

              <div className="transaction-actions">
                <strong className={transaction.type}>
                  {transaction.type === "income" ? "+" : "-"}
                  {transaction.amount}
                </strong>

                <button
                  type="button"
                  onClick={() => handleEdit(transaction)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(transaction.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default RecentTransactions;
