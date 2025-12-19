import { useState } from "react";
import axios from "axios";
import "../App.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    const res = await axios.post("http://localhost:5000/auth/login", {
      email, password
    });
    localStorage.setItem("token", res.data.token);
    window.location.href = "/notes";
  };

  return (
    <div className="login-container">
      <form className="login-card">
      <h2>Login</h2>
    
     <div className="input-group">
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
    </div>

     <div className="input-group">     
      <input placeholder="Password" type="password"
             onChange={e => setPassword(e.target.value)} />
     </div>
      <button onClick={loginUser}>Login</button>
    
    </form>
    </div>
  );
}
