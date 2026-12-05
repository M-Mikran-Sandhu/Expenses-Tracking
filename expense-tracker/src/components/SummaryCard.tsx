
function SummaryCards() {
    return (
      <section className="summary-grid">
  
        <div className="summary-card balance-card">
          <p>Total Balance</p>
          <h2>Rs. 84,250</h2>
          <span>Available balance</span>
        </div>
  
        <div className="summary-card income-card">
          <p>Total Income</p>
          <h2>Rs. 116,700</h2>
          <span>This month</span>
        </div>
  
        <div className="summary-card expense-card">
          <p>Total Expenses</p>
          <h2>Rs. 32,450</h2>
          <span>This month</span>
        </div>
  
      </section>
    );
  }
  
  export default SummaryCards;
  