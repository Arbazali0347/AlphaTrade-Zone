import React, { useState } from "react";
import { Building2, LoaderCircle, MapPin, Pencil, Plus, Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import { useAdmin } from "../Context/useAdmin";

const EMPTY_BRANCH = {
  title: "",
  shortLabel: "",
  subtitle: "",
  tagLabel: "",
  address: "",
  city: "",
  timing: "",
  phone: "",
  isMain: false,
  isNew: false,
  directionsUrl: "",
  mapSrc: "",
};

const TEXT_FIELDS = [
  ["title", "Branch name", true],
  ["shortLabel", "Short label"],
  ["subtitle", "Subtitle"],
  ["tagLabel", "Location tag"],
  ["address", "Address", true],
  ["city", "City", true],
  ["timing", "Operating hours", true],
  ["phone", "Phone number", true],
  ["directionsUrl", "Google Maps directions URL"],
  ["mapSrc", "Google Maps embed URL"],
];

const BranchManager = () => {
  const { branches, loading, error, saveBranch, deleteBranch } = useAdmin();
  const [form, setForm] = useState(EMPTY_BRANCH);
  const [editingId, setEditingId] = useState("");

  const resetForm = () => {
    setForm(EMPTY_BRANCH);
    setEditingId("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await saveBranch(form, editingId);
    if (result.success) {
      toast.success(result.message);
      resetForm();
    } else {
      toast.error(result.message);
    }
  };

  const startEditing = (branch) => {
    setEditingId(branch._id);
    setForm({ ...EMPTY_BRANCH, ...branch });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (branch) => {
    if (!window.confirm(`Delete ${branch.title}?`)) return;
    const result = await deleteBranch(branch._id);
    if (result.success) toast.success(result.message);
    else toast.error(result.message);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <header>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#93C5FD]">
          Trade Alpha Zone
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white">Branches</h1>
        <p className="mt-2 text-sm text-slate-400">
          Branch details are shared with the client location preview and Contact page.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-[#93C5FD]/20 bg-[#0B1222] p-5 sm:p-7"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-white">
            {editingId ? "Edit branch" : "Add new branch"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white"
            >
              <X size={15} /> Cancel
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {TEXT_FIELDS.map(([name, label, required]) => (
            <label key={name} className="space-y-1.5">
              <span className="text-xs font-medium text-slate-300">{label}</span>
              <input
                type={name.endsWith("Url") || name === "mapSrc" ? "url" : "text"}
                value={form[name] || ""}
                onChange={(event) =>
                  setForm((current) => ({ ...current, [name]: event.target.value }))
                }
                required={Boolean(required)}
                placeholder={name.endsWith("Url") || name === "mapSrc" ? "https://" : ""}
                className="w-full rounded-xl border border-white/10 bg-[#070B14] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#93C5FD]/60"
              />
            </label>
          ))}
        </div>

        <div className="flex flex-wrap gap-5">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={form.isMain}
              onChange={(event) =>
                setForm((current) => ({ ...current, isMain: event.target.checked }))
              }
              className="accent-[#60A5FA]"
            />
            Main headquarters
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={form.isNew}
              onChange={(event) =>
                setForm((current) => ({ ...current, isNew: event.target.checked }))
              }
              className="accent-[#60A5FA]"
            />
            Mark as a new branch
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#93C5FD] px-5 py-3 text-sm font-bold text-[#070B14] transition hover:bg-[#7DB5FC] disabled:opacity-50"
        >
          {loading ? <LoaderCircle size={17} className="animate-spin" /> : editingId ? <Pencil size={16} /> : <Plus size={17} />}
          {editingId ? "Save branch" : "Add branch"}
        </button>
      </form>

      {error && (
        <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-white">Published branches</h2>
          <span className="text-sm text-slate-400">{branches.length} total</span>
        </div>
        {branches.length ? (
          <div className="space-y-3">
            {branches.map((branch) => (
              <article
                key={branch._id}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0B1222] p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#93C5FD]/10 text-[#93C5FD]">
                    <Building2 size={18} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-white">{branch.title}</h3>
                      {branch.isMain && (
                        <span className="rounded-full bg-[#93C5FD]/10 px-2 py-0.5 text-[10px] font-semibold text-[#93C5FD]">
                          Main
                        </span>
                      )}
                      {branch.isNew && (
                        <span className="rounded-full bg-sky-400/10 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
                          New
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex items-center gap-1 text-sm text-slate-400">
                      <MapPin size={13} className="shrink-0" />
                      <span className="truncate">{branch.address}, {branch.city}</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {branch.timing} · {branch.phone}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => startEditing(branch)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-[#93C5FD]/40 hover:text-white"
                  >
                    <Pencil size={14} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(branch)}
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-300/10 px-3 py-2 text-xs font-medium text-red-300 transition hover:bg-red-300/10 disabled:opacity-50"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 bg-[#0B1222]/60 py-12 text-center text-sm text-slate-400">
            No branches have been added yet.
          </div>
        )}
      </section>
    </div>
  );
};

export default BranchManager;
