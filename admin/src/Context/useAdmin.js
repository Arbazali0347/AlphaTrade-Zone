import { useContext } from "react";
import AdminContextProvider from "./adminContext";

export const useAdmin = () => {
  const context = useContext(AdminContextProvider);
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
};
