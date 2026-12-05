import SummaryCards from "./SummaryCard.tsx";
import RecentTransactions from "./RecentTransactions.tsx";

function Dashboard() {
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

      <SummaryCards />
      <RecentTransactions />
    </main>
  );
}

export default Dashboard;