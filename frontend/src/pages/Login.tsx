import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 const [open, setOpen] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      const data = res.data.data;
      login(data);

      if (data.user.role === "superadmin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

 

  return (
    <>
    {/* NAVBAR */}
<div className="login-navbar">
  <div
    className="menu-icon"
    onClick={() => {
      console.log("OPEN CLICKED");
      setOpen(true);
    }}
  >
    ☰
  </div>
  <h2>Music Collection</h2>
</div>

{/* SIDEBAR */}
<div className={`login-sidebar ${open ? "active" : ""}`}>
  <div
    className="login-close"
    onClick={() => {
      console.log("CLOSE CLICKED");
      setOpen(false);
    }}
  >
    ✕
  </div>

  <p onClick={() => { navigate("/"); setOpen(false); }}>Home</p>
  <p onClick={() => { navigate("/dashboard"); setOpen(false); }}>Dashboard</p>
</div>
    <div className="auth-container">

     
      <div className="left-card">
        <img src="/pic6.jpg" alt="bg" /></div>

      
      <div className="right-card">

        

        <form onSubmit={handleSubmit}>

  <label>E-mail</label>
  <input 
    type="email"
    placeholder="Enter email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />

  <label>Password</label>
  <input
    type="password"
    placeholder="Enter password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />

  <button className="submit-btn">SIGN IN</button>

  <p className="switch-text">
    Don't have an account?{" "}
    <span onClick={() => navigate("/register")}>
      Sign up
    </span>
  </p>

</form>
      </div>

    </div>
    </>
  );
  
};

export default Login;