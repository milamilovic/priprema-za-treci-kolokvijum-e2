import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const BASE = "http://localhost:8080/PlaylistManagerAppREST/rest";

export default function SongDetailPage() {
  const { id, songId } = useParams();
  const [song, setSong] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`${BASE}/playlists/${id}/songs/${songId}`, { withCredentials: true })
      .then(r => setSong(r.data))
      .catch(() => setError("Nemate pristup ovoj pesmi."));
  }, [id, songId]);

  if (error) return (
    <div>
      <p style={{ color: "red" }}>{error}</p>
      <Link to={`/playlists/${id}`}>← Nazad</Link>
    </div>
  );
  if (!song) return <p>Loading...</p>;

  return (
    <div>
      <Link to={`/playlists/${id}`}>← Nazad</Link>
      <h1>{song.naziv}</h1>
      <p>Izvođač: {song.izvodjac}</p>
      <p>Album: {song.album}</p>
      <p>Godina: {song.godina}</p>
      <p>Žanr: {song.zanr}</p>
      <Link to={`/playlists/${id}/songs/${songId}/edit`}><button>Izmeni</button></Link>
    </div>
  );
}