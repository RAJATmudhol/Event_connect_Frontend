import { useState } from "react";
import api from "../api";
import '../style/Login.css'
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
       const res = await api.post("/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("email", res.data.email);

      alert("Login successful!");
      navigate("/events");
    } catch (err) {
      alert(err.response?.data || err.message);
    }
  };

  return (
    <div className="main">
      <div className="fields" >
      <h2 className="header">Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
      <span style={{color:"blue",cursor:"pointer"}} onClick={() => navigate("/register")}
                    >Dont have account ?Register Here </span>
      </div>
    </div>
  );
}
