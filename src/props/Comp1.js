import React, { useEffect, useState } from "react";
import CountryInfo from "./CountryInfo";
import "./props.css";

function Origin() {


  const India = {
    Name: "India",
    Region: "South",
    State: "Andhra Pradesh",
  };
   useEffect(()=>{
    console.log("Hello")
    
   },[])
  const UAE = {
    Name: "Dubai",
    Region: "North",
    State: "Emirates",
  };

  const [selectedCountry, setSelectedCountry] = useState(null);

  const handleShowCountry = (country) => {
    setSelectedCountry(country);
  };

  return (
    <div className="c">
      <h1>Country Origin Info</h1>

      <button onClick={() => handleShowCountry(India)} className="btn1">
        Show India
      </button>
      <button onClick={() => handleShowCountry(UAE)} className="btn2">
        Show UAE
      </button>

      <CountryInfo country={selectedCountry} />
    </div>
  );
}

export default Origin;
