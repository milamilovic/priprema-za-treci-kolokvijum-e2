import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthorize } from "../../contexts/AuthorizeContext";
import axios from "axios";
import "./PlaylistsPage.css";

const BASE = "http://localhost:8080/PlaylistManagerAppREST/rest";

export default function PlaylistsPage() {
  const { setIsLoggedIn } = useAuthorize();
  const navigate = useNavigate();
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    axios.get(`${BASE}/playlists/`, { withCredentials: true })
      .then(r => setPlaylists(r.data))
      .catch(console.error);
  }, []);

  const handleLogout = async () => {
    await axios.post(`${BASE}/logout`, {}, { withCredentials: true });
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <div id="playlists-page">
      <div id="playlists-header">
        <h1>Playlists</h1>
        <div>
          <Link to="/playlists/new"><button>Dodaj plejlistu</button></Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {playlists.length === 0 ? (
        <p>Nema plejlisti.</p>
      ) : (
        <ul id="playlists-list">
          {playlists.map(pl => (
            <li key={pl.id}>
              <Link to={`/playlists/${pl.id}`}>{pl.name}</Link>
              <small> - {pl.ownerUsername}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}