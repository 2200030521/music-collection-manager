import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import PrivateRoute from "./components/PrivateRoute";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import AddTrack from "./pages/AddTrack";
import AdminPanel from "./pages/AdminPanel";
import EditTrack from "./pages/EditTrack";
import EditUser from "./pages/EditUser";
import CreateAdmin from "./pages/CreateAdmin";



function App() {
  return (
    <>
    
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} /> 
        <Route path="/register" element={<Register/>} />
        <Route path="/add-track" element={<AddTrack/>} />
        <Route path="/admin" element={<PrivateRoute role="superadmin"><AdminPanel /></PrivateRoute>} /> 
        <Route path="/edit-track/:id" element={<PrivateRoute> <EditTrack /> </PrivateRoute>} />
        <Route path="/edit-user/:id" element={<EditUser />} /> 
        <Route path="/create-admin" element={<CreateAdmin/>}/>
      </Routes>
    </BrowserRouter>
    
    </>
  );
}

export default App;