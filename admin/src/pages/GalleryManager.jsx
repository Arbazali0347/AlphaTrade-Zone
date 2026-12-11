
import React, { useRef, useState } from "react";
import {
  Images,
  LoaderCircle,
  Trash2,
  Upload,
} from "lucide-react";
import toast from "react-hot-toast";
import imageCompression from "browser-image-compression";
import { useAdmin } from "../Context/useAdmin";

const GalleryManager = () => {
  const inputRef = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [compressing, setCompressing] = useState(false);

  const {
    gallery,
    loading,
    error,
    uploadGalleryImages,
    deleteGalleryImage,
  } = useAdmin();

  const handleUpload = async (event) => {
    event.preventDefault();

    if (!selectedFiles.length) {
      toast.error("Choose one or more images first");
      return;
    }

    try {
      setCompressing(true);

      toast.loading("Optimizing images...", {
        id: "gallery-compress",
      });

      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
      };

      const compressedFiles = [];

      for (const file of selectedFiles) {
        // Only compress actual image files
        if (!file.type.startsWith("image/")) {
          throw new Error(`${file.name} is not a valid image`);
        }

        const compressedFile = await imageCompression(
          file,
          options
        );

        // Preserve original filename and extension
        const finalFile = new File(
          [compressedFile],
          file.name,
          {
            type: compressedFile.type,
            lastModified: Date.now(),
          }
        );

        // Individual file safety check
        if (finalFile.size > 4 * 1024 * 1024) {
          throw new Error(
            `${file.name} is still larger than 4 MB. Try a smaller image.`
          );
        }

        compressedFiles.push(finalFile);
      }

      // Vercel has a request body limit, including all files
      // and multipart/form-data overhead.
      const totalSize = compressedFiles.reduce(
        (total, file) => total + file.size,
        0
      );

      if (totalSize > 4 * 1024 * 1024) {
        throw new Error(
          "Combined image size exceeds 4 MB. Please upload fewer images at once."
        );
      }

      toast.dismiss("gallery-compress");
      toast.loading("Uploading images...", {
        id: "gallery-upload",
      });

      const result = await uploadGalleryImages(compressedFiles);

      toast.dismiss("gallery-upload");

      if (result.success) {
        toast.success(result.message);
        setSelectedFiles([]);

        if (inputRef.current) {
          inputRef.current.value = "";
        }
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.dismiss("gallery-compress");
      toast.dismiss("gallery-upload");

      console.error("Gallery upload error:", error);

      toast.error(
        error.message || "Failed to optimize or upload images"
      );
    } finally {
      setCompressing(false);
    }
  };

  const handleDelete = async (image) => {
    if (!window.confirm(`Delete "${image.name}" from the gallery?`))
      return;

    const result = await deleteGalleryImage(image._id);

    if (result.success) toast.success(result.message);
    else toast.error(result.message);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <header>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#93C5FD]">
          Trade Alpha Zone
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-white">
          Gallery
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Upload images. They will appear in the client Event Photos Viewer.
        </p>
      </header>

      <form
        onSubmit={handleUpload}
        className="rounded-2xl border border-[#93C5FD]/20 bg-[#0B1222] p-5 sm:p-7"
      >
        <label
          htmlFor="gallery-images"
          className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#93C5FD]/35 bg-[#070B14] px-5 py-8 text-center transition hover:border-[#93C5FD]/70"
        >
          <Upload className="mb-3 text-[#93C5FD]" size={27} />

          <span className="font-semibold text-white">
            Choose gallery images
          </span>

          <span className="mt-1 text-sm text-slate-400">
            Select multiple images · Automatically optimized before upload
          </span>

          <input
            ref={inputRef}
            id="gallery-images"
            type="file"
            accept="image/*"
            multiple
            onChange={(event) =>
              setSelectedFiles(
                Array.from(event.target.files || [])
              )
            }
            className="sr-only"
          />
        </label>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-400">
            {selectedFiles.length
              ? `${selectedFiles.length} image${
                  selectedFiles.length === 1 ? "" : "s"
                } selected`
              : "No files selected"}
          </p>

          <button
            type="submit"
            disabled={
              loading || compressing || !selectedFiles.length
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#93C5FD] px-5 py-3 text-sm font-bold text-[#070B14] transition hover:bg-[#7DB5FC] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading || compressing ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <Upload size={17} />
            )}

            {compressing
              ? "Optimizing..."
              : loading
              ? "Uploading..."
              : "Upload images"}
          </button>
        </div>
      </form>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200"
        >
          {error}
        </p>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-white">
            Uploaded images
          </h2>

          <span className="text-sm text-slate-400">
            {gallery.length} total
          </span>
        </div>

        {loading && !gallery.length ? (
          <p className="py-12 text-center text-sm text-slate-400">
            Loading gallery…
          </p>
        ) : gallery.length ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {gallery.map((image) => (
              <article
                key={image._id}
                className="overflow-hidden rounded-xl border border-white/10 bg-[#0B1222]"
              >
                <img
                  src={image.url}
                  alt={image.name}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />

                <div className="flex items-center justify-between gap-2 p-3">
                  <p
                    className="truncate text-xs text-slate-300"
                    title={image.name}
                  >
                    {image.name}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleDelete(image)}
                    disabled={loading || compressing}
                    aria-label={`Delete ${image.name}`}
                    className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-red-400/10 hover:text-red-300 disabled:opacity-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 bg-[#0B1222]/60 py-14 text-center">
            <Images
              className="mx-auto mb-3 text-slate-500"
              size={25}
            />

            <p className="text-sm text-slate-400">
              No gallery images uploaded yet.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default GalleryManager;