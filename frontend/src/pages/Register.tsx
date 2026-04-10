import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();

     if (!form.email || !form.password) {
    alert("All fields are required!");
    return;
  }

  if (!form.email.endsWith("@gmail.com")) {
    alert("Only @gmail.com emails allowed");
    return;
  }

  if (form.password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

    try {
      await api.post("/auth/register", form);

      alert("Registered! Wait for approval.");
      navigate("/");

    } catch (err: any) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <>
    <div className="login-navbar">
  <div className="menu-icon">☰</div>
  <h2>Music Collection</h2>
</div>
    <div className="auth-container">

      <div className="left-card">
        <img src="/pic6.jpg" alt="bg" />
        
      </div>

      <div className="right-card">
       

        <form onSubmit={handleSubmit}>

<label>Name</label>
          <input
            type="name"
            placeholder="Enter name"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <label>E-mail</label>
          <input
            type="email"
            placeholder="Enter email"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          
          <button className="submit-btn">SIGN UP</button>
          <p className="switch-text">
    Already have an account?{" "}
    <span onClick={() => navigate("/")}>
      Sign In
    </span>
  </p>
        </form>
      </div>

    </div>
    </>
  );
};

export default Register;