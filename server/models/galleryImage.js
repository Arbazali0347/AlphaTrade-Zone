import mongoose from "mongoose";

const galleryImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    key: { type: String, required: true, unique: true },
    name: { type: String, required: true },
  },
  { timestamps: true }
);

const GalleryImage =
  mongoose.models.GalleryImage ||
  mongoose.model("GalleryImage", galleryImageSchema);

export default GalleryImage;
