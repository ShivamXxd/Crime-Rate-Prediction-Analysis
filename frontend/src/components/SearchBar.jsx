function SearchBar({ placeholder = "Search district", className = "", value, onChange }) {
  return <input type="text" className={className} placeholder={placeholder} value={value} onChange={onChange} />;
}

export default SearchBar;
