import { createContext, useContext, useState } from "react";

const CrimeTypeContext = createContext();

export const useCrimeType = () => useContext(CrimeTypeContext);

export function CrimeTypeProvider({ children }) {
  const [crimeType, setCrimeType] = useState("Total IPC Crimes");

  return <CrimeTypeContext.Provider value={{ crimeType, setCrimeType }}>{children}</CrimeTypeContext.Provider>;
}
