
import React, { useState } from "react";
import SideBar from "./SideBar";

function MenuBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="menu-btn"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      <SideBar isOpen={isOpen} />
    </>
  );
}

export default MenuBar;
