import classes from "./Header.module.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import { useSearchInput } from "../context/SearchInputContext";

function Header() {
  const { triggerSearch, setSearchTrigger } = useSearchInput();
  const [localInput, setLocalInput] = useState("");

  const handleSearch = () => {
    if (!localInput.trim()) return;
    setSearchTrigger(true);
    triggerSearch(localInput.trim());
  };

  return (
    <div className={classes.container}>
      <div>
        <Link to="/" className={classes.logo}>
          {/* <div> */}
          <img src="/CRPA_Logo.png" alt="Logo" className={classes.logoImage} />
          {/* </div> */}
        </Link>
      </div>

      <div className={classes.searchContainer}>
        <SearchBar className={classes.searchBar} value={localInput} onChange={(e) => setLocalInput(e.target.value)} />
        <button className={classes.searchButton} onClick={handleSearch}>
          Search
        </button>
      </div>

      <div>
        <Link to="/about" className={classes.about}>
          About
        </Link>
      </div>
    </div>
  );
}

export default Header;
