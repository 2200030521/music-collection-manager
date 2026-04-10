import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    const fetchUser = async () => {
      console.log("ID:", id);
      const res = await api.get(`/users/${id}`);
      

      const data = res.data.data||res.data;
      
      setForm({
        name: data.name || "",
        email: data.email || "",
      });
    };
    

    fetchUser();
  }, [id]);

  const handleSubmit = async (e: any) => {
  e.preventDefault();

  if (!form.name || !form.email) {
    alert("Name and Email are required!");
    return;
  }

  try {
    await api.put(`/users/${id}`, {
  name: form.name.trim(),
  email: form.email.trim(),
});
    navigate("/admin");
  } catch (err: any) {
    console.error(err.response?.data || err.message);
  }
};

  return (
    <>
     <div className="login-navbar">
  <div className="menu-icon1">☰</div>
  <h2>Music Collection</h2>
</div>
    <div className="auth-container">
      <div className="auth-card">

        <h2>Edit Admin</h2>
        <p className="subtitle">Update admin details</p>

        <form onSubmit={handleSubmit} className="auth-form">

          <input
  placeholder="Name"
  value={form.name || ""}
  onChange={(e) =>
    setForm({ ...form, name: e.target.value })
  }
/>

<input
  placeholder="Email"
  value={form.email || ""}
  onChange={(e) =>
    setForm({ ...form, email: e.target.value })
  }
/>

          <button type="submit">Update</button>
        </form>

        
        <p className="switch">
          <span onClick={() => navigate("/admin")}>
            ← Back to Admin Panel
          </span>
        </p>

      </div>
    </div>
    </>
  );
};

export default EditUser;