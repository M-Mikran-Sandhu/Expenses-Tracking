
function Header() {
    return (
      <header className="header">
        <div className="header-title">
          <h1>My Finance</h1>
          <p>Manage your money smarter.</p>
        </div>
  
        <div className="header-actions">
          <button className="notification-btn">
            🔔
          </button>
  
          <div className="user-profile">
            <div className="avatar">M</div>
            <span>Mikran</span>
          </div>
        </div>
      </header>
    );
  }
  
  export default Header;
  