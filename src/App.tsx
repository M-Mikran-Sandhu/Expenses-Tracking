
import { useEffect, useState } from "react";
import "./App.css";

import Header from "./components/header";
import Dashboard from "./components/Dasboard";
import type { Transaction } from "./components/RecentTransactions";

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const savedTransactions = localStorage.getItem("transactions");

    if (savedTransactions) {
      try {
        return JSON.parse(savedTransactions) as Transaction[];
      } catch {
        return [];
      }
    }

    return [
      
    ];
  });

  // Save transactions in LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Calculate total income
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  // Calculate total expenses
  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  // Calculate total balance
  const totalBalance = totalIncome - totalExpenses;

  return (
    <div>
      <Header />

      <Dashboard
        transactions={transactions}
        setTransactions={setTransactions}
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        totalBalance={totalBalance}
      />
    </div>
  );
}

export default App;
