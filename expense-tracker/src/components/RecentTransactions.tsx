import { useState,useEffect } from "react";

type Transaction = {
    id: number;
    title: string;
    date: string;
    category: string;
    amount: number;
    type: "income" | "expense";
};

function RecentTransactions() {
    const [transactions, setTransactions] = useState<Transaction[]>(() => {
        const savedTransactions = localStorage.getItem("transactions");
        
        if (savedTransactions) {
            return JSON.parse(savedTransactions) as Transaction[];
        }
    
        return [
            {
                id: 1,
                title: "Food & Dining",
                date: "Today",
                category: "Food",
                amount: 15040,
                type: "expense",
            },
            {
                id: 2,
                title: "Monthly Salary",
                date: "Yesterday",
                category: "Income",
                amount: 85000,
                type: "income",
            },
            {
                id: 3,
                title: "Transport",
                date: "Yesterday",
                category: "Travel",
                amount: 500,
                type: "expense",
            },
        ];
    });
    useEffect(() => {
        localStorage.setItem(
            "transactions",
            JSON.stringify(transactions)
        );
    }, [transactions]);

    const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

    const totalExpenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

    const totalBalance = totalIncome - totalExpenses;

    const [editingId, setEditingId] = useState<number | null>(null);

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [type, setType] = useState<"income" | "expense">("expense");

    function handleAddTransaction() {

        
        if (
            !title.trim() ||
            !category.trim() ||
            amount.trim() === "" ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0
          ) {
            return;
          }
        const newTransaction: Transaction = {
          id: Date.now(),
          title: title.trim(),
          date: "Today",
          category: category.trim(),
          amount: Number(amount),
          type: type,
        };
      
        setTransactions((previousTransactions) => [
          newTransaction,
          ...previousTransactions,
        ]);
        setTitle("");
        setAmount("");
        setCategory("");
        setType("expense");
      }
      function handleEditTransaction(transaction: Transaction) {
        setEditingId(transaction.id);
        setTitle(transaction.title);
        setAmount(String(transaction.amount));
        setCategory(transaction.category);
        setType(transaction.type);
      }
      function handleUpdateTransaction() {
        if (!title.trim() || !category.trim() || amount.trim() === "" || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
          return;
        }
        setTransactions((previousTransactions) =>
          previousTransactions.map((transaction) =>
            transaction.id === editingId ? { ...transaction, title: title.trim(), category: category.trim(), amount: Number(amount), type: type } : transaction
          )
        );
        setEditingId(null);
        setTitle("");
        setAmount("");
        setCategory("");
        setType("expense");
      }
    return (
        <section className="transactions-card">
        <div className="transactions-header">
          <div>
            <h2>Recent Transactions</h2>
            <p>Your latest financial activities</p>
          </div>
  
          <button className="view-all-btn">
            View All
          </button>
        </div>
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
            min="1"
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
            {editingId !== null ? "Save Changes" : "Add Transaction"}
        </button>
        {editingId !== null && (
        <button
            type="button"
            onClick={() => {
            setEditingId(null);
            setTitle("");
            setAmount("");
            setCategory("");
            setType("expense");
            }}
        >
            Cancel
        </button>
        )}
        </form>
  
        
        {transactions.map((transaction) => (
            <div className="transaction-item" key={transaction.id}>
                <div className="transaction-icon">
                {transaction.type === "income" ? "💰" : "💸"}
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
                    className="delete-btn"
                    onClick={() => {
                        setTransactions((previousTransactions) =>
                        previousTransactions.filter(
                            (item) => item.id !== transaction.id
                        )
                        );
                    }}
                    >
                    Delete
                </button>
                <button
                    className="edit-btn"
                    onClick={() => handleEditTransaction(transaction)}
                    >
                    Edit
                </button>
            </div>
            ))}
        
        
  
        
  
      </section>
    );
  }



  
export default RecentTransactions;
  