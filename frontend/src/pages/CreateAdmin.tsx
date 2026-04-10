import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const CreateAdmin = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
     if (!form.name || !form.email || !form.password) {
    alert("All fields are required!");
    return;
  }

  if (!isValidEmail(form.email)) {
    alert("Email must end with @gmail.com");
    return;
  }

  if (form.password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

    await api.post("/users/", form);

    navigate("/admin");
  };
  const isValidEmail = (email: string) => {
  return email.endsWith("@gmail.com");
};

  

  return (
    <>
     <div className="login-navbar">
  <div className="menu-icon1">☰</div>
  <h2>Music Collection</h2>
</div>
    <div className="auth-container">
      <div className="auth-card">

        <h2>Create Admin</h2>

        <form onSubmit={handleSubmit} className="auth-form">

          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            placeholder="Email"
            value={form.email}
            
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button type="submit">Create</button>
          <p className="switch">
          <span onClick={() => navigate("/admin")}>
            ← Back to Admin Panel
          </span>
        </p>
        </form>

      </div>
    </div>
    </>
  );
};

export default CreateAdmin;