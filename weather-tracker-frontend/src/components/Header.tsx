
export default function Header() {
    return (
      <header className="header">
        <div className="logo">
          <span className="logo-icon">🌦</span>
          <div>
            <h1>Weather Tracker</h1>
            <span className="subtitle">
              Система моніторингу погодних умов
            </span>
          </div>
        </div>
  
        <div className="connection">
          <span className="status-dot" />
          Система активна
        </div>
      </header>
    );
  }
  