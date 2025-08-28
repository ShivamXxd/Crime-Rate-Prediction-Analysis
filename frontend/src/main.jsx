import { createRoot } from "react-dom/client";
import "./index.css";
import "leaflet/dist/leaflet.css";
import App from "./App.jsx";
import { CrimeTypeProvider } from "./context/CrimeTypeContext.jsx";
import { SearchInputProvider } from "./context/SearchInputContext.jsx";

createRoot(document.getElementById("root")).render(
  <SearchInputProvider>
    <CrimeTypeProvider>
      <App />
    </CrimeTypeProvider>
  </SearchInputProvider>
);
