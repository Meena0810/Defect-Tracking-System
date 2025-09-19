import React, { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom"; // for redirect after login

const Login = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, "adminuser@gmail.com", "123456");
      alert("Login Successful");
      setUser({ email }); // store logged in admin
      navigate("/add-project"); // redirect to dashboard or first page
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#0f172a" }}>
      <form style={{ background: "#1e293b", color: "white", padding: 30, maxWidth: 400, width: "100%", borderRadius: 10, boxShadow: "0 0 15px rgba(59, 130, 246, 0.5)" }}>
        <h2 style={{ textAlign: "center", marginBottom: 20, color: "#3b82f6" }}>Admin Login</h2>

        <input 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: 10, width: "100%", marginBottom: 15, borderRadius: 5, border: "1px solid #3b82f6", background: "#0f172a", color: "white" }}
        />

        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: 10, width: "100%", marginBottom: 20, borderRadius: 5, border: "1px solid #3b82f6", background: "#0f172a", color: "white" }}
        />

        <button 
          type="button" 
          onClick={handleLogin}
          style={{ background: "#3b82f6", color: "white", padding: 10, width: "100%", borderRadius: 5, border: "none", cursor: "pointer", fontWeight: "bold" }}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
