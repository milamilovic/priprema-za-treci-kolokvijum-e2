package dao;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.util.Collection;
import java.util.HashMap;
import java.util.Map;
import java.util.StringTokenizer;
import beans.Playlist;
import beans.Song;

public class PlaylistDAO {

    private Map<Long, Playlist> playlists = new HashMap<>();
    private Long nextPlaylistId = 1L;
    private Long nextSongId = 1L;

    public PlaylistDAO() {}

    public PlaylistDAO(String contextPath) {
        loadPlaylists(contextPath);
        loadSongs(contextPath);
    }

    public Collection<Playlist> findAll() {
        return playlists.values();
    }

    public Playlist findById(Long id) {
        return playlists.getOrDefault(id, null);
    }

    public Playlist save(Playlist playlist) {
        boolean nameExists = playlists.values().stream()
                .anyMatch(p -> p.getName().equalsIgnoreCase(playlist.getName()));
        if (nameExists) return null;
        playlist.setId(nextPlaylistId++);
        playlists.put(playlist.getId(), playlist);
        return playlist;
    }

    public boolean delete(Long id, String requesterUsername) {
        Playlist p = playlists.get(id);
        if (p == null || !p.getOwnerUsername().equals(requesterUsername)) return false;
        playlists.remove(id);
        return true;
    }

    // Songs

    public Song findSong(Long playlistId, Long songId) {
        Playlist p = playlists.get(playlistId);
        if (p == null) return null;
        return p.getSongs().stream()
                .filter(s -> s.getId().equals(songId))
                .findFirst().orElse(null);
    }

    public Song addSong(Long playlistId, Song song, String requesterUsername) {
        Playlist p = playlists.get(playlistId);
        if (p == null || !p.getOwnerUsername().equals(requesterUsername)) return null;
        boolean nameExists = p.getSongs().stream()
                .anyMatch(s -> s.getNaziv().equalsIgnoreCase(song.getNaziv()));
        if (nameExists) return null;
        song.setId(nextSongId++);
        p.getSongs().add(song);
        return song;
    }

    public Song updateSong(Long playlistId, Long songId, Song updated, String requesterUsername) {
        Playlist p = playlists.get(playlistId);
        if (p == null || !p.getOwnerUsername().equals(requesterUsername)) return null;
        boolean nameExists = p.getSongs().stream()
                .anyMatch(s -> s.getNaziv().equalsIgnoreCase(updated.getNaziv())
                            && !s.getId().equals(songId)); // allow keeping the same name
        if (nameExists) return null;
        for (Song s : p.getSongs()) {
            if (s.getId().equals(songId)) {
                s.setNaziv(updated.getNaziv());
                s.setIzvodjac(updated.getIzvodjac());
                s.setAlbum(updated.getAlbum());
                s.setGodina(updated.getGodina());
                s.setZanr(updated.getZanr());
                return s;
            }
        }
        return null;
    }

    public boolean deleteSong(Long playlistId, Long songId, String requesterUsername) {
        Playlist p = playlists.get(playlistId);
        if (p == null || !p.getOwnerUsername().equals(requesterUsername)) return false;
        return p.getSongs().removeIf(s -> s.getId().equals(songId));
    }

    // Loading from files

    private void loadPlaylists(String contextPath) {
        BufferedReader in = null;
        try {
            File file = new File(contextPath + "/playlists.txt");
            in = new BufferedReader(new FileReader(file));
            String line;
            while ((line = in.readLine()) != null) {
                line = line.trim();
                if (line.equals("") || line.indexOf('#') == 0) continue;
                StringTokenizer st = new StringTokenizer(line, ";");
                Long id = Long.parseLong(st.nextToken().trim());
                String name = st.nextToken().trim();
                String ownerUsername = st.nextToken().trim();
                Playlist pl = new Playlist(id, name, ownerUsername);
                playlists.put(id, pl);
                if (id >= nextPlaylistId) nextPlaylistId = id + 1;
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (in != null) try { in.close(); } catch (Exception e) {}
        }
    }

    private void loadSongs(String contextPath) {
        BufferedReader in = null;
        try {
            File file = new File(contextPath + "/songs.txt");
            in = new BufferedReader(new FileReader(file));
            String line;
            while ((line = in.readLine()) != null) {
                line = line.trim();
                if (line.equals("") || line.indexOf('#') == 0) continue;
                StringTokenizer st = new StringTokenizer(line, ";");
                Long playlistId = Long.parseLong(st.nextToken().trim());
                String naziv = st.nextToken().trim();
                String izvodjac = st.nextToken().trim();
                String album = st.nextToken().trim();
                Integer godina = Integer.parseInt(st.nextToken().trim());
                String zanr = st.nextToken().trim();
                Playlist pl = playlists.get(playlistId);
                if (pl == null) continue;
                Song song = new Song(nextSongId++, naziv, izvodjac, album, godina, zanr);
                pl.getSongs().add(song);
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (in != null) try { in.close(); } catch (Exception e) {}
        }
    }
}