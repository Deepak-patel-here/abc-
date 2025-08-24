"use client";
import { createContext, useState } from "react";
const AppContext = createContext();
export const AppContextProvider = ({ children }) => {
  const [selected, setSelected] = useState(null);  //navbar
  const data = {
    selected,
    setSelected,
  };
  return <AppContext.Provider value={data}>{children}</AppContext.Provider>;
};

export default AppContext;
