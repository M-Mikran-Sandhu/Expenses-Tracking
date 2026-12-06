
import SummaryCards from "./SummaryCard";
import RecentTransactions from "./RecentTransactions";

import type { Transaction } from "../types";

type DashboardProps = {
  transactions: Transaction[];
  loading: boolean;

  addTransaction: (
    transaction: Omit<Transaction, "id" | "date">
  ) => Promise<void>;

  updateTransaction: (
    transaction: Transaction
  ) => Promise<void>;

  deleteTransaction: (id: number) => Promise<void>;

  totalIncome: number;
  totalExpenses: number;
  totalBalance: number;
};

function Dashboard({
  transactions,
  loading,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  totalIncome,
  totalExpenses,
  totalBalance,
}: DashboardProps) {
  return (
    <main className="dashboard">

      <div className="dashboard-heading">
        <div>
          <h2>Dashboard</h2>
          <p>Here's an overview of your finances.</p>
        </div>
      </div>

      <SummaryCards
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        totalBalance={totalBalance}
      />

      <RecentTransactions
        transactions={transactions}
        loading={loading}
        addTransaction={addTransaction}
        updateTransaction={updateTransaction}
        deleteTransaction={deleteTransaction}
      />

    </main>
  );
}

export default Dashboard;
