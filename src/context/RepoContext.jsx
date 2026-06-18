import { createContext, useContext } from "react";

/* ----- f. Project Credentials Hub: Context API ----- */
export const RepoContext = createContext(null);
export const useRepo = () => useContext(RepoContext);
