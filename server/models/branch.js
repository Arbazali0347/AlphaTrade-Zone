import mongoose from "mongoose";

const branchSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    shortLabel: { type: String, trim: true, default: "" },
    subtitle: { type: String, trim: true, default: "" },
    tagLabel: { type: String, trim: true, default: "" },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    timing: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    isMain: { type: Boolean, default: false },
    isNew: { type: Boolean, default: false },
    directionsUrl: { type: String, trim: true, default: "" },
    mapSrc: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

const Branch = mongoose.models.Branch || mongoose.model("Branch", branchSchema);

export default Branch;
