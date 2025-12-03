import React from "react";

function CountryInfo({ country }) {
    if(!country) return(
        <p>No Country is selected</p>
    )

  return (
    <div>
      <h2>Origin: {country.Name}</h2>
      <p>Region: {country.Region}</p>
      <p>State: {country.State}</p>
    </div>
  );
}

export default CountryInfo;
