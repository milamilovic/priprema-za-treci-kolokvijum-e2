import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

const BASE = "http://localhost:8080/PlaylistManagerAppREST/rest";

export default function SongFormPage() {
  const { id, songId } = useParams();
  const navigate = useNavigate();
  const isEdit = !!songId;

  const [song, setSong] = useState({ naziv: "", izvodjac: "", album: "", godina: "", zanr: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (isEdit) {
      axios.get(`${BASE}/playlists/${id}/songs/${songId}`, { withCredentials: true })
        .then(r => setSong(r.data))
        .catch(() => setMessage("Greška pri učitavanju pesme."));
    }
  }, [id, songId, isEdit]);

  const handleChange = (e) => {
    setSong(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        if (isEdit) {
        await axios.put(`${BASE}/playlists/${id}/songs/${songId}`, song, { withCredentials: true });
        navigate(`/playlists/${id}/songs/${songId}`);
        } else {
        await axios.post(`${BASE}/playlists/${id}/songs`, song, { withCredentials: true });
        navigate(`/playlists/${id}`);
        }
    } catch (error) {
        setMessage(error.response?.data || "Greška pri čuvanju pesme.");
    }
  };

  return (
    <div>
      <h1>{isEdit ? "Izmeni pesmu" : "Nova pesma"}</h1>
      <form onSubmit={handleSubmit}>
        <div><label>Naziv:</label><input name="naziv" value={song.naziv} onChange={handleChange} required /></div>
        <div><label>Izvođač:</label><input name="izvodjac" value={song.izvodjac} onChange={handleChange} required /></div>
        <div><label>Album:</label><input name="album" value={song.album} onChange={handleChange} /></div>
        <div><label>Godina:</label><input name="godina" type="number" value={song.godina} onChange={handleChange} /></div>
        <div><label>Žanr:</label><input name="zanr" value={song.zanr} onChange={handleChange} /></div>
        <button type="submit">{isEdit ? "Sačuvaj" : "Dodaj"}</button>
        <Link to={`/playlists/${id}`}><button type="button">Odustani</button></Link>
      </form>
      {message && <p style={{ color: "red" }}>{message}</p>}
    </div>
  );
}