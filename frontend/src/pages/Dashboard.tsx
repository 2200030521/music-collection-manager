import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const [tracks, setTracks] = useState<any[]>([]);
  const [filteredTracks, setFilteredTracks] = useState<any[]>([]);

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("all");
  const [type, setType] = useState("all");

  const fetchTracks = async () => {
    const res = await api.get("/tracks");
    setTracks(res.data.data);
    setFilteredTracks(res.data.data);
  };

  useEffect(() => {
    fetchTracks();
  }, []);

  const deleteTrack = async (id: number) => {
    await api.delete(`/tracks/${id}`);
    fetchTracks();
  };

  const toggleFav = async (id: number) => {
    await api.patch(`/tracks/${id}/favourite`);
    fetchTracks();
  };

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {}
    logout();
    navigate("/");
  };

  const getInitials = (name: string) => {
    if (!name) return "";
    const words = name.split(" ");
    if (words.length === 1) return words[0][0].toUpperCase();
    return words[0][0].toUpperCase() + words[1][0].toUpperCase();
  };

  useEffect(() => {
    let data = [...tracks];

    if (search.trim() !== "") {
      data = data.filter((t) =>
        `${t.title} ${t.artist}`
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (genre !== "all") {
      data = data.filter(
        (t) =>
          t.genre &&
          t.genre.toLowerCase() === genre.toLowerCase()
      );
    }

    if (type === "fav") {
      data = data.filter(
        (t) =>
          t.isFavourite === 1 ||
          t.isFavourite === true ||
          t.isFavourite === "1"
      );
    }

    setFilteredTracks(data);
  }, [search, genre, type, tracks]);

  return (
    <div className="dashboard">

      {/* HEADER */}
      <div className="header">
        <h2 className="title">🎵 Music Collection</h2>

        <div className="header-right">
          <span className="role">Admin</span>
          <div className="avatar">{getInitials(user?.name)}</div>
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* FILTERS */}
      <div className="filters">
        <input
          className="input"
          value={search}
          placeholder="Search tracks..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="input"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="all">All Genres</option>
          {[...new Set(tracks.map(t => t.genre?.trim().toLowerCase()))].map(g => (
            <option key={g} value={g}>
              {g?.charAt(0).toUpperCase() + g?.slice(1)}
            </option>
          ))}
        </select>

        <select
          className="input"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="all">All Tracks</option>
          <option value="fav">Favourites</option>
        </select>

        <button className="btn btn-primary" onClick={() => navigate("/add-track")}>
          + Add Track
        </button>
      </div>

      {/* STATS */}
      <div className="stats">
        <div className="stats-card">
          <p>Total Tracks</p>
          <h2>{tracks.length}</h2>
        </div>

        <div className="stats-card">
          <p>Favourites</p>
          <h2>{tracks.filter(t => t.isFavourite == 1 || t.isFavourite === true).length}</h2>
        </div>

        <div className="stats-card">
          <p>Genres</p>
          <h2>{new Set(tracks.map(t => t.genre)).size}</h2>
        </div>
      </div>

      {/* TRACKS */}
      <div className="tracks-grid">
        {filteredTracks.map((t) => (
          <div key={t.id} className="track-card">

            <h3 className="track-title">{t.title}</h3>
            <p className="artist">{t.artist}</p>

            <div className="meta">
              <span>{t.album}</span>
              <span>{t.releaseYear}</span>
            </div>

            <div className="badge">{t.genre}</div>

            <div className="bottom">
              <span>{t.duration}</span>

              <button className="fav-btn" onClick={() => toggleFav(t.id)}>
                {t.isFavourite ? "⭐" : "☆"}
              </button>
            </div>

            <div className="actions">
              <button
                className="btn btn-edit"
                onClick={() => navigate(`/edit-track/${t.id}`)}
              >
                Edit
              </button>

              <button
                className="btn btn-delete"
                onClick={() => deleteTrack(t.id)}
              >
                Delete
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Dashboard;