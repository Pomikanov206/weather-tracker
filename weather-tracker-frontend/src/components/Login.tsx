
interface LoginProps {
    onLogin: () => void;
  }
  
  import { useState } from "react";
  
  function Login({ onLogin }: LoginProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
  
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
  
      if (username === "admin" && password === "123456") {
        setError("");
        onLogin();
      } else {
        setError("Неправильний логін або пароль");
      }
    };
  
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="login-logo">📍</div>
  
          <h1>Моніторинг вимірювань</h1>
          <p className="login-subtitle">
            Система геопросторового моніторингу
          </p>
  
          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="username">Логін</label>
              <input
                id="username"
                type="text"
                placeholder="Введіть логін"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                required
              />
            </div>
  
            <div className="login-field">
              <label htmlFor="password">Пароль</label>
              <input
                id="password"
                type="password"
                placeholder="Введіть пароль"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
  
            {error && <div className="login-error">{error}</div>}
  
            <button type="submit" className="login-button">
              Увійти
            </button>
          </form>
  
          <div className="login-footer">
            Демонстраційна версія системи
          </div>
        </div>
      </div>
    );
  }
  
  export default Login;
  