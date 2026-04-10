import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


const AdminPanel = () => {
  const [admins, setAdmins] = useState<any[]>([]);
  const { user, logout } = useAuth();
  const navigate=useNavigate();


  const fetchAdmins = async () => {
    const res = await api.get("/users");
    setAdmins(res.data.data);
  };

  const toggleStatus = async (id: number) => {
    await api.patch(`/users/${id}/toggle`);
    fetchAdmins();
  };

  const deleteAdmin = async (id: number) => {
    await api.delete(`/users/${id}`);
    fetchAdmins();
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  
  const getInitials = (name?: string) => {
    if (!name) return "?";
    const words = name.split(" ");
    if (words.length === 1) return words[0][0].toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  };

   const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (err) {}

    logout(); 
    navigate("/");
  };
  return (
    <div className="dashboard">

      <div className="header">
        <h2>Admin Panel</h2>

        <div className="header-right">
          <span className="role">SuperAdmin</span>
          <div className="avatar">{getInitials(user?.name)}</div>
          <button className="button"onClick={() => navigate("/create-admin")}>+ Create Admin</button>
          <button className="button" onClick={handleLogout}>Logout</button>
        </div>
      </div>

     
      <div className="stats">
        <div className="card">
          <p>Total Admins</p>
          <h2>{admins.length}</h2>
        </div>

        <div className="card">
          <p>Active</p>
          <h2>{admins.filter(a => a.isActive).length}</h2>
        </div>

        <div className="card">
          <p>Pending</p>
          <h2>{admins.filter(a => !a.isActive).length}</h2>
        </div>
      </div>

      
          <div className="tracks-grid">
  {admins.map((a) => (
    <div key={a.id} className="track-card">

      <div className="avatar big">
        {getInitials(a.name)}
      </div>

      <h3>{a.name}</h3>
      <p className="artist">{a.email}</p>

      <div className="meta">
        <span className={a.isActive ? "badge active" : "badge pending"}>
          {a.isActive ? "Active" : "Pending"}
        </span>
      </div>

      <div className="actions1">
        <button onClick={() => toggleStatus(a.id)}>
          {a.isActive ? "Deactivate" : "Approve"}
        </button>

        <button
          className="edit"
          onClick={() => navigate(`/edit-user/${a.id}`)}
        >
          Edit
        </button>

        <button
          className="delete"
          onClick={() => deleteAdmin(a.id)}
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

export default AdminPanel;