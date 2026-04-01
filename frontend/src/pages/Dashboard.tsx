import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard </h1>

      <p>Your frontend is working!</p>

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => navigate("/tracks")}>
          Go to Tracks
        </button>

        <button
          onClick={() => navigate("/admin")}
          style={{ marginLeft: "10px" }}
        >
          Go to Admin Dashboard
        </button>
      </div>
    </div>
  );
}