import React from "react";
import { Link } from "react-router-dom";
import "./SideBar.css";


function SideBar({ isOpen }) {
  return (
    <div className={isOpen ? "sidebar open" : "sidebar"}>
      <ul>

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/Contact">Contact</Link>
        </li>

        <li>
          <Link to="/About">About</Link>
        </li>

        <li>
          <Link to="/Counter">Counter</Link>
        </li>

        <li>
          <Link to="/UserDetails">User Details</Link>
        </li>

      </ul>
    </div>
  );
}

export default SideBar;
