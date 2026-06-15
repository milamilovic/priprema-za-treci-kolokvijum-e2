import { useState, useEffect } from "react";
import axios from "axios";

export function usePlaylistsList() {
  const [playlists, setPlaylists] = useState([]);

  const fetchPlaylists = async () => {
    try {
      const response = await axios.get("http://localhost:8080/PlaylistManagerAppREST/rest/playlists/");
      setPlaylists(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPlaylists();
  }, []);

  return playlists;
}