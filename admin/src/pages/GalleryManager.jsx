import React, { useRef, useState } from "react";
import { Images, LoaderCircle, Trash2, Upload } from "lucide-react";
import toast from "react-hot-toast";
import { useAdmin } from "../Context/useAdmin";

const GalleryManager = () => {
  const inputRef = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const { gallery, loading, error, uploadGalleryImages, deleteGalleryImage } =
    useAdmin();

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!selectedFiles.length) {
      toast.error("Choose one or more images first");
      return;
    }

    const result = await uploadGalleryImages(selectedFiles);
    if (result.success) {
      toast.success(result.message);
      setSelectedFiles([]);
      if (inputRef.current) inputRef.current.value = "";
    } else {
      toast.error(result.message);
    }
  };

  const handleDelete = async (image) => {
    if (!window.confirm(`Delete "${image.name}" from the gallery?`)) return;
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
          Upload any number of images. They will appear in the client Event Photos Viewer.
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
          <span className="font-semibold text-white">Choose gallery images</span>
          <span className="mt-1 text-sm text-slate-400">
            Select multiple image files at once · 10 MB maximum per image
          </span>
          <input
            ref={inputRef}
            id="gallery-images"
            type="file"
            accept="image/*"
            multiple
            onChange={(event) =>
              setSelectedFiles(Array.from(event.target.files || []))
            }
            className="sr-only"
          />
        </label>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-400">
            {selectedFiles.length
              ? `${selectedFiles.length} image${selectedFiles.length === 1 ? "" : "s"} selected`
              : "No files selected"}
          </p>
          <button
            type="submit"
            disabled={loading || !selectedFiles.length}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#93C5FD] px-5 py-3 text-sm font-bold text-[#070B14] transition hover:bg-[#7DB5FC] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? <LoaderCircle size={17} className="animate-spin" /> : <Upload size={17} />}
            Upload images
          </button>
        </div>
      </form>

      {error && (
        <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-white">Uploaded images</h2>
          <span className="text-sm text-slate-400">{gallery.length} total</span>
        </div>

        {loading && !gallery.length ? (
          <p className="py-12 text-center text-sm text-slate-400">Loading gallery…</p>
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
                  <p className="truncate text-xs text-slate-300" title={image.name}>
                    {image.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleDelete(image)}
                    disabled={loading}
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
            <Images className="mx-auto mb-3 text-slate-500" size={25} />
            <p className="text-sm text-slate-400">No gallery images uploaded yet.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default GalleryManager;
