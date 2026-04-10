import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const AddTrack = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    artist: "",
    album: "",
    genre: "",
    duration: "",
    releaseYear: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await api.post("/tracks", {
      ...form,
      releaseYear: Number(form.releaseYear), 
    });

    navigate("/dashboard");
  };

  return (
    <>
     <div className="login-navbar">
  <div className="menu-icon1">☰</div>
  <h2>Music Collection</h2>
</div>
    <div className="auth-container">
      <div className="auth-card">

        <h2>Add Track</h2>
        <p className="subtitle">Add a new track to your collection</p>

        <form onSubmit={handleSubmit} className="auth-form">

          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <input
            placeholder="Artist"
            value={form.artist}
            onChange={(e) =>
              setForm({ ...form, artist: e.target.value })
            }
          />

          <input
            placeholder="Album"
            value={form.album}
            onChange={(e) =>
              setForm({ ...form, album: e.target.value })
            }
          />

          <input
            placeholder="Genre"
            value={form.genre}
            onChange={(e) =>
              setForm({ ...form, genre: e.target.value })
            }
          />

          <input
            placeholder="Duration"
            value={form.duration}
            onChange={(e) =>
              setForm({ ...form, duration: e.target.value })
            }
          />

          <input
            placeholder="Release Year"
            value={form.releaseYear}
            onChange={(e) =>
              setForm({ ...form, releaseYear: e.target.value })
            }
          />

          <button type="submit">Add Track</button>
        </form>

        {/* 🔙 BACK */}
        <p className="switch">
          <span onClick={() => navigate("/dashboard")}>
            ← Back to Dashboard
          </span>
        </p>

      </div>
    </div>
    </>
  );
};

export default AddTrack;