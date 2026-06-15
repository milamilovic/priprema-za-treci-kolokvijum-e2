import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const BASE = "http://localhost:8080/PlaylistManagerAppREST/rest";

export default function PlaylistFormPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await axios.post(`${BASE}/playlists/`, { name }, { withCredentials: true });
        navigate("/");
    } catch (error) {
        setMessage(error.response?.data || "Greška pri kreiranju plejliste.");
    }
  };

  return (
    <div>
      <h1>Nova plejlista</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Naziv:</label>
          <input value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <button type="submit">Kreiraj</button>
        <Link to="/"><button type="button">Odustani</button></Link>
      </form>
      {message && <p style={{ color: "red" }}>{message}</p>}
    </div>
  );
}