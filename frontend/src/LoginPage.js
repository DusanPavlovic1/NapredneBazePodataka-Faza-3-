import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/Auth.css"

function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async () => {
    const url = isLogin
      ? "http://localhost:5111/api/Users/login"
      : "http://localhost:5111/api/Users/register";

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    if (res.ok) {
      const user = await res.json();

      localStorage.setItem("userId", user.id);

      if (isLogin) {
        alert("Ulogovani ste!");
      } else {
        alert("Registrovani ste! Sada se ulogujte.");
        return;
      }

      window.location.href = "/courses";
    } else {
      const text = await res.text();
      alert(text);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-container">

        <div className="auth-card">

          <h2>{isLogin ? "Login" : "Register"}</h2>

          <input
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleSubmit}>
            {isLogin ? "Login" : "Register"}
          </button>

          <p onClick={() => setIsLogin(!isLogin)}>
            {isLogin
              ? "Nemaš nalog? Registruj se"
              : "Već imaš nalog? Login"}
          </p>

        </div>

        <div className="auth-info">

          <h2>Online Courses Platform</h2>

          <p>
            Uči, napreduj i razvijaj veštine kroz moderne kurseve
            sa video i PDF materijalima.
          </p>

          <ul>
            <li>Neograničen pristup kursevima</li>
            <li>Video i PDF lekcije</li>
            <li>Prati svoj napredak</li>
            <li>Uči u svom tempu</li>
          </ul>

        </div>

      </div>

    </div>
  );
}

export default LoginPage;