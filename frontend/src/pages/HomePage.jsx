import { useState, useEffect } from "react";
import classes from "./HomePage.module.css";
import CrimeMap from "../components/CrimeMap";
import CrimeTypeFilter from "../components/CrimeTypeFilter";
import AiSuggest from "../components/AiSuggest";

function Homepage() {
  const [data, setData] = useState([]);
  const url = "http://localhost:3000/api/crime-data";

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((response) => {
        setData(response);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  return (
    <div className={classes.container}>
      <AiSuggest />
      <div className={classes.map}>
        <CrimeMap data={data} />
      </div>
      <div className={classes.crimeFilter}>
        <CrimeTypeFilter />
      </div>
    </div>
  );
}

export default Homepage;
