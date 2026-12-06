
type SummaryCardsProps = {
  totalIncome: number;
  totalExpenses: number;
  totalBalance: number;
};

function SummaryCards({
  totalIncome,
  totalExpenses,
  totalBalance,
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
        <span>Total recorded income</span>
      </div>

      <div className="summary-card expense-card">
        <p>Total Expenses</p>
        <h2>
          Rs. {totalExpenses.toLocaleString("en-PK")}
        </h2>
        <span>Total recorded expenses</span>
      </div>

    </section>
  );
}

export default SummaryCards;
