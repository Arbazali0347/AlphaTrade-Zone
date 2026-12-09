import express from "express";
import ProtectMiddlware from "../middlewares/ProtectMiddlware.js";
import upload from "../middlewares/multer.js";
import {
  deleteGalleryImage,
  getGallery,
  uploadGalleryImages,
} from "../controllers/galleryController.js";

const GalleryRouter = express.Router();

GalleryRouter.get("/", getGallery);
GalleryRouter.post(
  "/",
  ProtectMiddlware,
  upload.array("images"),
  uploadGalleryImages
);
GalleryRouter.delete("/:id", ProtectMiddlware, deleteGalleryImage);

export default GalleryRouter;
