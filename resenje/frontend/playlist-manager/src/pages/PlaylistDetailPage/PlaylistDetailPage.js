import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuthorize } from "../../contexts/AuthorizeContext";
import axios from "axios";
import "./PlaylistDetailPage.css";

const BASE = "http://localhost:8080/PlaylistManagerAppREST/rest";

export default function PlaylistDetailPage() {
  const { id } = useParams();
  const { username } = useAuthorize();
  const [playlist, setPlaylist] = useState(null);

  useEffect(() => {
    axios.get(`${BASE}/playlists/${id}`, { withCredentials: true })
      .then(r => setPlaylist(r.data))
      .catch(console.error);
  }, [id]);

  if (!playlist) return <p>Loading...</p>;

  const isOwner = playlist.ownerUsername === username;

  const deleteSong = async (songId) => {
    await axios.delete(`${BASE}/playlists/${id}/songs/${songId}`, { withCredentials: true });
    setPlaylist(prev => ({ ...prev, songs: prev.songs.filter(s => s.id !== songId) }));
  };

  return (
    <div id="detail-page">
      <Link to="/">← Nazad</Link>
      <h1>{playlist.name}</h1>
      <p>Vlasnik: {playlist.ownerUsername}</p>

      {isOwner && (
        <Link to={`/playlists/${id}/songs/new`}><button>Dodaj pesmu</button></Link>
      )}

      {playlist.songs.length === 0 ? (
        <p>Nema pesama.</p>
      ) : (
        <ul id="songs-list">
          {playlist.songs.map(s => (
            <li key={s.id}>
              {isOwner ? (
                <Link to={`/playlists/${id}/songs/${s.id}`}>{s.naziv} - {s.izvodjac}</Link>
              ) : (
                <span>{s.naziv} - {s.izvodjac}</span>
              )}
              {isOwner && (
                <button onClick={() => deleteSong(s.id)}>Obriši</button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}