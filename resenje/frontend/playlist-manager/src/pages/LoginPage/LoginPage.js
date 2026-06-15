import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthorize } from "../../contexts/AuthorizeContext";
import axios from "axios";
import "./LoginPage.css";

export default function LoginPage() {
  const navigate = useNavigate();
  const { setIsLoggedIn, setUsername } = useAuthorize();

  const [username, setUsernameInput] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/PlaylistManagerAppREST/rest/login", { username, password },
        { withCredentials: true });
      setIsLoggedIn(true);
      setUsername(username);
      navigate("/");
    } catch (error) {
      console.error(error);
      setMessage("Prijava nije uspela. Pokušajte ponovo.");
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <form className="login-component" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsernameInput(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button className="submit" type="submit">Login</button>
        <p>{message}</p>
      </form>
    </div>
  );
}