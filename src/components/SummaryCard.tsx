
type SummaryCardsProps = {
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
};

function SummaryCards({
  totalBalance,
  totalIncome,
  totalExpenses,
}: SummaryCardsProps) {
  return (
    <section className="summary-grid">

      <div className="summary-card balance-card">
        <p>Total Balance</p>

        <h2>
          Rs. {totalBalance.toLocaleString("en-PK")}
        </h2>

        <span>Available balance</span>
      </div>

      <div className="summary-card income-card">
        <p>Total Income</p>

        <h2>
          Rs. {totalIncome.toLocaleString("en-PK")}
        </h2>

        <span>This month</span>
      </div>

      <div className="summary-card expense-card">
        <p>Total Expenses</p>

        <h2>
          Rs. {totalExpenses.toLocaleString("en-PK")}
        </h2>

        <span>This month</span>
      </div>

    </section>
  );
}

export default SummaryCards;
