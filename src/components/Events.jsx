import React, { useState } from "react";
import "./Events.css";

function Events() {
const [message,setMessage]= useState("No Event yet!")
const [inputValue, setInputValue] = useState("");

  const handleClick = () => {
    setMessage("Button Clicked!");
  };

  const handleDoubleClick = () => {
    setMessage("Button Double Clicked!");
  };

  const handleMouseHover = () => {
    setMessage("Mouse Hovered on Button!");
  };

  const handleChange =(e)=>{
    setInputValue(e.target.value);
    setMessage(`typing: ${e.target.value}`);

  }

  const handleKeyDown = (e) => {
    setMessage(`Key Pressed: ${e.key}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(`Form Submitted! Input: "${inputValue}"`);
    setInputValue(""); 
  };

  return (
    <div className="events-container">
      <h1>React Event Handling (using useState)</h1>

      <button onClick={handleClick} onMouseEnter={handleMouseHover}>
        Click Me
      </button>
      <button onDoubleClick={handleDoubleClick}>Double Click Me</button>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Please Type..."
          value={inputValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          required
        />
        <button type="submit">Submit</button>
      </form>
      <br/> 

      <h2>{message}</h2>
      <br/><br/><br/><br/><br/>
    </div>
  );
}

export default Events;
