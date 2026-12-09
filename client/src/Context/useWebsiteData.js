import { useContext } from "react";
import WebsiteContextValue from "./websiteContext";

export const useWebsiteData = () => {
  const context = useContext(WebsiteContextValue);
  if (!context) {
    throw new Error("useWebsiteData must be used within a WebsiteProvider");
  }
  return context;
};
