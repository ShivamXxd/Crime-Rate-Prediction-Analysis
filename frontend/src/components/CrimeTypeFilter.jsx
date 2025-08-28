import { useState, useRef, useEffect } from "react";
import { useCrimeType } from "../context/CrimeTypeContext";
import { useSearchInput } from "../context/SearchInputContext";
import classes from "./CrimeTypeFilter.module.css";

const crimeTypes = ["Murder", "Attempt To Murder", "Rape", "Theft", "Riots", "Arson", "Hurt/Grevious Hurt", "Dowry Deaths", "Other Minor Crimes", "Total Ipc Crimes", "Crime Against Women", "Kidnapping And Abduction", "Robbery & Burglary"];

function CrimeTypeFilter() {
  const { crimeType, setCrimeType } = useCrimeType();
  const { setSearchTrigger } = useSearchInput();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleSelect = (type) => {
    setSearchTrigger(false);
    setCrimeType(type);
    setOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={classes.container} ref={dropdownRef}>
      <button className={classes.button} onClick={() => setOpen((prev) => !prev)}>
        {crimeType}
      </button>
      {open && (
        <div className={classes.dropdown}>
          {crimeTypes.map((type) => (
            <div key={type} className={classes.option} onClick={() => handleSelect(type)}>
              {type}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CrimeTypeFilter;
