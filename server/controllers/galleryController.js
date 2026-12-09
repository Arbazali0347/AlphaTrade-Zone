import GalleryImage from "../models/galleryImage.js";
import uploadToR2, { deleteFromR2 } from "../utils/uploadToR2.js";

export const getGallery = async (req, res) => {
  try {
    const images = await GalleryImage.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: images });
  } catch (error) {
    console.error("Error fetching gallery images:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch gallery images",
    });
  }
};

export const uploadGalleryImages = async (req, res) => {
  const uploadedAssets = [];

  try {
    if (!req.files?.length) {
      return res.status(400).json({
        success: false,
        message: "Select at least one image to upload",
      });
    }

    for (const file of req.files) {
      const asset = await uploadToR2(
        file.buffer,
        file.mimetype,
        file.originalname
      );
      uploadedAssets.push({ ...asset, name: file.originalname });
    }

    const images = await GalleryImage.insertMany(uploadedAssets);
    return res.status(201).json({
      success: true,
      message: `${images.length} image${images.length === 1 ? "" : "s"} uploaded`,
      data: images,
    });
  } catch (error) {
    const cleanupResults = await Promise.allSettled(
      uploadedAssets.map((asset) => deleteFromR2(asset.key))
    );
    cleanupResults.forEach((result) => {
      if (result.status === "rejected") {
        console.error("Failed to clean up an incomplete gallery upload:", result.reason);
      }
    });
    console.error("Error uploading gallery images:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to upload gallery images",
    });
  }
};

export const deleteGalleryImage = async (req, res) => {
  try {
    const image = await GalleryImage.findById(req.params.id);
    if (!image) {
      return res.status(404).json({
        success: false,
        message: "Gallery image not found",
      });
    }

    await deleteFromR2(image.key);
    await image.deleteOne();
    return res.status(200).json({
      success: true,
      message: "Gallery image deleted",
    });
  } catch (error) {
    console.error("Error deleting gallery image:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete gallery image",
    });
  }
};
