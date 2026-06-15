import { useState, useEffect } from "react";
import axios from "axios";

export function useSongsList() {
  const [songs, setSongs] = useState([]);

  const fetchSongs = async () => {
    try {
      const response = await axios.get("http://localhost:8080/PlaylistManagerAppREST/rest/songs/");
      setSongs(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  return songs;
}