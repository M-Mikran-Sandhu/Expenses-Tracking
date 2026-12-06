import { useState } from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export type Transaction = {
  id: number;
  title: string;
  date: string;
  category: string;
  amount: number;
  type: "income" | "expense";
};

type RecentTransactionsProps = {
  transactions: Transaction[];
  setTransactions: React.Dispatch<
    React.SetStateAction<Transaction[]>
  >;
};

function RecentTransactions({
  transactions,
  setTransactions,
}: RecentTransactionsProps) {
  const [editingId, setEditingId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");

  // Reset form
  function resetForm() {
    setEditingId(null);
    setTitle("");
    setAmount("");
    setCategory("");
    setType("expense");
  }

  // Validate form
  function isValidForm() {
    return (
      title.trim() !== "" &&
      category.trim() !== "" &&
      amount.trim() !== "" &&
      Number.isFinite(Number(amount)) &&
      Number(amount) > 0
    );
  }

  // Add transaction
  function handleAddTransaction() {
    if (!isValidForm()) return;

    const newTransaction: Transaction = {
      id: Date.now(),
      title: title.trim(),
      date: "Today",
      category: category.trim(),
      amount: Number(amount),
      type,
    };

    setTransactions((previousTransactions) => [
      newTransaction,
      ...previousTransactions,
    ]);

    resetForm();
  }

  // Edit transaction
  function handleEditTransaction(transaction: Transaction) {
    setEditingId(transaction.id);
    setTitle(transaction.title);
    setAmount(String(transaction.amount));
    setCategory(transaction.category);
    setType(transaction.type);
  }

  // Update transaction
  function handleUpdateTransaction() {
    if (!isValidForm()) return;

    setTransactions((previousTransactions) =>
      previousTransactions.map((transaction) =>
        transaction.id === editingId
          ? {
              ...transaction,
              title: title.trim(),
              category: category.trim(),
              amount: Number(amount),
              type,
            }
          : transaction
      )
    );

    resetForm();
  }

  // Delete transaction
  function handleDeleteTransaction(id: number) {
    setTransactions((previousTransactions) =>
      previousTransactions.filter(
        (transaction) => transaction.id !== id
      )
    );

    if (editingId === id) {
      resetForm();
    }
  }

  return (
    <section className="transactions-card">

      <div className="transactions-header">
        <div>
          <h2>Recent Transactions</h2>
          <p>Your latest financial activities</p>
        </div>

        <button type="button" className="view-all-btn">
          View All
        </button>
      </div>

      {/* Transaction Form */}
      <form
        className="transaction-form"
        onSubmit={(e) => {
          e.preventDefault();

          if (editingId !== null) {
            handleUpdateTransaction();
          } else {
            handleAddTransaction();
          }
        }}
      >
        <input
          type="text"
          placeholder="Transaction title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0.01"
          step="0.01"
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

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
          {editingId !== null
            ? "Save Changes"
            : "Add Transaction"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      {/* Transaction List */}
      {transactions.length === 0 ? (
        <p>No transactions available. Add your first transaction!</p>
      ) : (
        transactions.map((transaction) => (
          <div
            className="transaction-item"
            key={transaction.id}
          >
            <div className={`transaction-icon ${
                transaction.type === "income" ? "income-icon" : "expense-icon"
            }`}>
                {transaction.type === "income" ? (
                    <ArrowDownRight size={22} />
                ) : (
                    <ArrowUpRight size={22} />
                )}
            </div>

            <div className="transaction-info">
              <h3>{transaction.title}</h3>

              <p>
                {transaction.date} · {transaction.category}
              </p>
            </div>

            <strong
              className={
                transaction.type === "income"
                  ? "income-amount"
                  : "expense-amount"
              }
            >
              {transaction.type === "income" ? "+" : "-"} Rs.{" "}
              {transaction.amount.toLocaleString("en-PK")}
            </strong>

            <button
              type="button"
              className="delete-btn"
              onClick={() =>
                handleDeleteTransaction(transaction.id)
              }
            >
              Delete
            </button>

            <button
              type="button"
              className="edit-btn"
              onClick={() =>
                handleEditTransaction(transaction)
              }
            >
              Edit
            </button>
          </div>
        ))
      )}

    </section>
  );
}

export default RecentTransactions;
