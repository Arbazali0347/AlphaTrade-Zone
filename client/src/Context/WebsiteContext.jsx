import React, { useEffect, useState } from "react";
import WebsiteContextValue from "./websiteContext";

const configuredApiBase = import.meta.env.VITE_BACKEND_API?.replace(/\/+$/, "");
const apiRoot = configuredApiBase
  ? configuredApiBase.endsWith("/api")
    ? configuredApiBase
    : `${configuredApiBase}/api`
  : "";

const fetchPublicData = async (resource) => {
  if (!apiRoot) {
    throw new Error("VITE_BACKEND_API is not configured for the client website");
  }

  const response = await fetch(`${apiRoot}/${resource}`);
  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || `Failed to fetch ${resource}`);
  }
  return result.data || [];
};

export const WebsiteProvider = ({ children }) => {
  const [gallery, setGallery] = useState([]);
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadPublicData = async () => {
      const [galleryResult, branchesResult] = await Promise.allSettled([
          fetchPublicData("gallery"),
          fetchPublicData("branches"),
      ]);
      if (active) {
        const failures = [];
        if (galleryResult.status === "fulfilled") {
          setGallery(galleryResult.value);
        } else {
          failures.push(galleryResult.reason.message || "Failed to fetch gallery");
        }
        if (branchesResult.status === "fulfilled") {
          setBranches(branchesResult.value);
        } else {
          failures.push(branchesResult.reason.message || "Failed to fetch branches");
        }
        setError(failures.join(". "));
        setLoading(false);
      }
    };

    loadPublicData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <WebsiteContextValue.Provider value={{ gallery, branches, loading, error }}>
      {children}
    </WebsiteContextValue.Provider>
  );
};
