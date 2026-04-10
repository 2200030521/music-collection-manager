import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

const EditTrack = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    artist: "",
    album: "",
    genre: "",
    duration: "",
    releaseYear: "",
  });

  useEffect(() => {
    const fetchTrack = async () => {
      const res = await api.get(`/tracks/${id}`);

      const data = res.data.data;

     
      setForm({
        title: data.title || "",
        artist: data.artist || "",
        album: data.album || "",
        genre: data.genre || "",
        duration: data.duration || "",
        releaseYear: data.releaseYear || "",
      });
    };

    fetchTrack();
  }, [id]);

  
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    console.log("FORM DATA:", form); 

    await api.put(`/tracks/${id}`, {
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
      <h2>Edit Track</h2>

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

        <button type="submit">Update Track</button>

        <p className="switch">
          <span onClick={() => navigate("/dashboard")}>
            ← Back to Dashboard
          </span>
        </p>
      </form>
    </div>
  </div>
  </>
);
};

export default EditTrack;