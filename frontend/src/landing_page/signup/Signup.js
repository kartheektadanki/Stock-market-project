import "./signup.css";

import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {
      const url = isLogin
        ? "http://localhost:3002/login"
        : "http://localhost:3002/signup";

      const response = await axios.post(url, {
        email,
        password,
      });

      if (response.data.success) {
  setErrorMsg(""); // clear error
  window.location.href = `http://localhost:3003/orders?token=${response.data.token}`;

} else {
  setErrorMsg(response.data.message);
}


    } catch (error) {
  setErrorMsg(error.response?.data?.message || "Server error");
}

  };

  return (
  <div className="auth-container">
    <div className="auth-card">
      <h2>{isLogin ? "Login" : "Create Account"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
         {errorMsg && <p className="error-text">{errorMsg}</p>}

        <button className="auth-btn" type="submit">
          {isLogin ? "Login" : "Signup"}
        </button>
      </form>

      <div className="switch-text">
        {isLogin ? "New user? " : "Already have account? "}
        <span onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Create account" : "Login"}
        </span>
      </div>
    </div>
  </div>
);

}

export default Signup;
