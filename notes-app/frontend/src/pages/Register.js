import { useState } from "react";
import axios from "axios";
import "../App.css";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async () => {
    await axios.post("http://localhost:5000/auth/register", {
      email, password
    });
    window.location.href = "/";
  };

  return (
    <div className="login-container">
      <form className="login-card">
      <h2>Register</h2>
      
      <div className="input-group">
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        </div>
      
            <div className="input-group">
      <input placeholder="Password" type="password"
             onChange={e => setPassword(e.target.value)} />
             </div>
      
      <button onClick={registerUser}>Register</button>
   </form>
    </div>
  );
}
