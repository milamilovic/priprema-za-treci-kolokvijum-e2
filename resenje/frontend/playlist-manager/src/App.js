import { HashRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage/LoginPage";
import PlaylistsPage from "./pages/PlaylistsPage/PlaylistsPage";
import PlaylistDetailPage from "./pages/PlaylistDetailPage/PlaylistDetailPage";
import SongDetailPage from "./pages/SongDetailPage/SongDetailPage";
import SongFormPage from "./pages/SongFormPage/SongFormPage";
import PlaylistFormPage from "./pages/PlaylistFormPage/PlaylistFormPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthorizeProvider } from "./contexts/AuthorizeContext";
import "./App.css";

function App() {
  return (
    <div className="App">
      <AuthorizeProvider>
        <HashRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<ProtectedRoute><PlaylistsPage /></ProtectedRoute>} />
            <Route path="/playlists/new" element={<ProtectedRoute><PlaylistFormPage /></ProtectedRoute>} />
            <Route path="/playlists/:id" element={<ProtectedRoute><PlaylistDetailPage /></ProtectedRoute>} />
            <Route path="/playlists/:id/songs/new" element={<ProtectedRoute><SongFormPage /></ProtectedRoute>} />
            <Route path="/playlists/:id/songs/:songId" element={<ProtectedRoute><SongDetailPage /></ProtectedRoute>} />
            <Route path="/playlists/:id/songs/:songId/edit" element={<ProtectedRoute><SongFormPage /></ProtectedRoute>} />
          </Routes>
        </HashRouter>
      </AuthorizeProvider>
    </div>
  );
}

export default App;