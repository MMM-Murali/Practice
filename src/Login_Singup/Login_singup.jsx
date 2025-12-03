import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

import user_icon from "./Assets/user.png";
import mail_icon from "./Assets/mail.png";
import password_icon from "./Assets/padlock.png";

const LoginPage = () => {
  const navigate = useNavigate();
  const [action, setAction] = useState("Sign Up");

  const handleLogin = () => {
    navigate("/home");
  };

  return (
    <div className="MainContiner">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      <div className="inputes">
        {action === "Sign Up" && (
          <div className="input">
            <img src={user_icon} alt="" />
            <input type="text" placeholder="Username" />
          </div>
        )}

        <div className="input">
          <img src={mail_icon} alt="" />
          <input type="email" placeholder="Email" />
        </div>

        <div className="input">
          <img src={password_icon} alt="" />
          <input type="password" placeholder="Password" />
        </div>
      </div>

      <div className="forgot-password">
        Forgot Password? <span>Click Here</span>
      </div>

      <div className="submit-container">
        <div
          className={action === "Sign Up" ? "submit gray" : "submit"}
          onClick={() => setAction("Sign Up")}
        >
          Sign Up
        </div>

        <div
          className={action === "Login" ? "submit gray" : "submit"}
          onClick={() => {
            setAction("Login");
            handleLogin();
          }}
        >
          Login
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
