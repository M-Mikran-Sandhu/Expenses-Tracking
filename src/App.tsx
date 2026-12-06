
import { useEffect, useState } from "react";
import "./App.css";

import Header from "./components/header";
import Dashboard from "./components/Dasboard";

import type { Transaction } from "./types";

const API_URL =
  "https://script.google.com/macros/s/AKfycbw9aUx0Q9f2pljMbatm00yP7fvDaemSh690_8l1fm9m8-AjSr43RP08iCMwiZclX0rx4w/exec";

function App() {
  // Central transaction state
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const [loading, setLoading] = useState(true);

  // Load transactions from Google Sheets
  useEffect(() => {
    async function loadTransactions() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (data.success && Array.isArray(data.transactions)) {
          setTransactions(data.transactions);
        } else {
          throw new Error("Invalid Google Sheets response");
        }
      } catch (error) {
        console.error("Loading transactions failed:", error);

        // Load backup from LocalStorage
        const saved = localStorage.getItem("transactions");

        if (saved) {
          try {
            setTransactions(JSON.parse(saved) as Transaction[]);
          } catch {
            setTransactions([]);
          }
        }
      } finally {
        setLoading(false);
      }
    }

    loadTransactions();
  }, []);

  // Save transactions in LocalStorage
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
      );
    }
  }, [transactions, loading]);

  // Google Sheets API function
  async function sendToGoogleSheets(data: object) {
    try {
      await fetch(API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.error("Google Sheets request failed:", error);
    }
  }

  // Add transaction
  async function addTransaction(
    transaction: Omit<Transaction, "id" | "date">
  ) {
    const newTransaction: Transaction = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-GB"),
      ...transaction,
    };

    setTransactions((previous) => [
      newTransaction,
      ...previous,
    ]);

    await sendToGoogleSheets({
      action: "add",
      ...newTransaction,
    });
  }

  // Update transaction
  async function updateTransaction(
    updatedTransaction: Transaction
  ) {
    setTransactions((previous) =>
      previous.map((transaction) =>
        transaction.id === updatedTransaction.id
          ? updatedTransaction
          : transaction
      )
    );

    await sendToGoogleSheets({
      action: "update",
      ...updatedTransaction,
    });
  }

  // Delete transaction
  async function deleteTransaction(id: number) {
    setTransactions((previous) =>
      previous.filter((transaction) => transaction.id !== id)
    );

    await sendToGoogleSheets({
      action: "delete",
      id,
    });
  }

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
        loading={loading}
        addTransaction={addTransaction}
        updateTransaction={updateTransaction}
        deleteTransaction={deleteTransaction}
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        totalBalance={totalBalance}
      />
    </div>
  );
}

export default App;
