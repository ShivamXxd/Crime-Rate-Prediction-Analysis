import { createContext, useContext, useState } from "react";

const SearchInputContext = createContext();
export const useSearchInput = () => useContext(SearchInputContext);

export const SearchInputProvider = ({ children }) => {
  const [searchInput, setSearchInput] = useState("");
  const [zoomTrigger, setZoomTrigger] = useState(false);
  const [searchTrigger, setSearchTrigger] = useState(false);

  const triggerSearch = (inputValue) => {
    setSearchInput(inputValue);
    setZoomTrigger((prev) => !prev);
  };

  return <SearchInputContext.Provider value={{ searchInput, triggerSearch, zoomTrigger, searchTrigger, setSearchTrigger }}>{children}</SearchInputContext.Provider>;
};
