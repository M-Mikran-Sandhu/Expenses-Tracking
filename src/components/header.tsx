
function Header() {
    return (
      <header className="header">
        <div className="header-title">
          <h1>My Finance</h1>
          <p>Manage your money smarter.</p>
        </div>
  
        <div className="header-actions">
          <button className="notification-btn" aria-label="Notifications">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
              <path d="M10 21h4" />
            </svg>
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
  