
import SummaryCards from "./SummaryCard";
import RecentTransactions, {
  type Transaction,
} from "./RecentTransactions";

type DashboardProps = {
  transactions: Transaction[];
  setTransactions: React.Dispatch<
    React.SetStateAction<Transaction[]>
  >;
  totalIncome: number;
  totalExpenses: number;
  totalBalance: number;
};

function Dashboard({
  transactions,
  setTransactions,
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

        <button className="add-transaction-btn">
          + Add Transaction
        </button>
      </div>

      <SummaryCards
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        totalBalance={totalBalance}
      />

      <RecentTransactions
        transactions={transactions}
        setTransactions={setTransactions}
      />
    </main>
  );
}

export default Dashboard;
