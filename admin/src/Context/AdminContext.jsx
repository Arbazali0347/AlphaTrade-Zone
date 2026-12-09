import React, { useEffect, useState } from "react";
import API from "../utils/api";
import AdminContextProvider from "./adminContext";

export const AdminContext = ({ children }) => {
  const [token, setToken] = useState(
    () => localStorage.getItem("admin_token") || null
  );
  const [gallery, setGallery] = useState([]);
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getAuthHeaders = () => ({
    headers: {
      Authorization: `Bearer ${token || localStorage.getItem("admin_token")}`,
    },
  });

  const handleApiError = (err) => {
    const message =
      err.response?.data?.message ||
      err.message ||
      "Something went wrong. Please try again.";
    setError(message);
    return message;
  };

  const login = async (email, password) => {
    setLoading(true);
    setError("");
    try {
      const res = await API.post("/auth/login", { email, password });
      if (!res.data?.success) {
        const message = res.data?.message || "Login failed";
        setError(message);
        return { success: false, message };
      }

      localStorage.setItem("admin_token", res.data.token);
      setToken(res.data.token);
      return {
        success: true,
        message: res.data.message || "Logged in successfully",
      };
    } catch (err) {
      return { success: false, message: handleApiError(err) };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    setToken(null);
  };

  const fetchGallery = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await API.get("/gallery");
      setGallery(res.data?.data || []);
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  const uploadGalleryImages = async (files) => {
    setLoading(true);
    setError("");
    try {
      const payload = new FormData();
      files.forEach((file) => payload.append("images", file));
      const res = await API.post("/gallery", payload, getAuthHeaders());
      setGallery((current) => [...(res.data?.data || []), ...current]);
      return {
        success: true,
        message: res.data?.message || "Images uploaded successfully",
      };
    } catch (err) {
      return { success: false, message: handleApiError(err) };
    } finally {
      setLoading(false);
    }
  };

  const deleteGalleryImage = async (id) => {
    setLoading(true);
    setError("");
    try {
      const res = await API.delete(`/gallery/${id}`, getAuthHeaders());
      setGallery((current) => current.filter((image) => image._id !== id));
      return {
        success: true,
        message: res.data?.message || "Image deleted",
      };
    } catch (err) {
      return { success: false, message: handleApiError(err) };
    } finally {
      setLoading(false);
    }
  };

  const fetchBranches = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await API.get("/branches");
      setBranches(res.data?.data || []);
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  const saveBranch = async (branch, id) => {
    setLoading(true);
    setError("");
    try {
      const res = id
        ? await API.put(`/branches/${id}`, branch, getAuthHeaders())
        : await API.post("/branches", branch, getAuthHeaders());
      const savedBranch = res.data?.data;
      if (savedBranch) {
        setBranches((current) => {
          const currentBranches = savedBranch.isMain
            ? current.map((item) => ({ ...item, isMain: item._id === savedBranch._id }))
            : current;
          const exists = currentBranches.some(
            (item) => item._id === savedBranch._id
          );
          return exists
            ? currentBranches.map((item) =>
                item._id === savedBranch._id ? savedBranch : item
              )
            : [...currentBranches, savedBranch];
        });
      }
      return {
        success: true,
        message: res.data?.message || "Branch saved successfully",
      };
    } catch (err) {
      return { success: false, message: handleApiError(err) };
    } finally {
      setLoading(false);
    }
  };

  const deleteBranch = async (id) => {
    setLoading(true);
    setError("");
    try {
      const res = await API.delete(`/branches/${id}`, getAuthHeaders());
      setBranches((current) => current.filter((branch) => branch._id !== id));
      return {
        success: true,
        message: res.data?.message || "Branch deleted",
      };
    } catch (err) {
      return { success: false, message: handleApiError(err) };
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const loadContent = async () => {
      setLoading(true);
      const [galleryResult, branchesResult] = await Promise.allSettled([
        API.get("/gallery"),
        API.get("/branches"),
      ]);

      if (active) {
        const failures = [];
        if (galleryResult.status === "fulfilled") {
          setGallery(galleryResult.value.data?.data || []);
        } else {
          failures.push(
            galleryResult.reason.response?.data?.message ||
              galleryResult.reason.message ||
              "Failed to fetch gallery"
          );
        }
        if (branchesResult.status === "fulfilled") {
          setBranches(branchesResult.value.data?.data || []);
        } else {
          failures.push(
            branchesResult.reason.response?.data?.message ||
              branchesResult.reason.message ||
              "Failed to fetch branches"
          );
        }
        setError(failures.join(". "));
        setLoading(false);
      }
    };

    loadContent();
    return () => {
      active = false;
    };
  }, []);

  return (
    <AdminContextProvider.Provider
      value={{
        token,
        isAuthenticated: Boolean(token),
        login,
        logout,
        loading,
        error,
        gallery,
        fetchGallery,
        uploadGalleryImages,
        deleteGalleryImage,
        branches,
        fetchBranches,
        saveBranch,
        deleteBranch,
      }}
    >
      {children}
    </AdminContextProvider.Provider>
  );
};
