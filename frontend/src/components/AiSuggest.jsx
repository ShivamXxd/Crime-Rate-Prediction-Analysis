import classes from "./AiSuggest.module.css";
import { useState } from "react";
import { useSearchInput } from "../context/SearchInputContext";

function AiSuggest() {
  const [suggestion, setSuggestion] = useState("");
  const [loading, setLoading] = useState(false);
  const { searchInput } = useSearchInput();
  const url = "http://localhost:3000/api/insight/";

  const handleSuggest = async () => {
    if (!searchInput) return;
    setLoading(true);
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ districtName: searchInput.toUpperCase() }),
    });

    const data = await response.json();
    setSuggestion(data.suggestion.response);
    setLoading(false);
  };

  return (
    <div className={classes.container}>
      <button onClick={handleSuggest} disabled={loading} className={classes.aiButton}>
        AI Suggestion
      </button>
      {loading ? <div>Loading...</div> : suggestion && <div className={classes.suggestionBox}>{suggestion}</div>}
    </div>
  );
}

export default AiSuggest;
