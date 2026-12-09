import multer from "multer";

// Vercel ke liye memoryStorage zaroori hai
const storage = multer.memoryStorage();
const imageTypes = new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "image/avif",
]);

const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (req, file, callback) => {
        if (!imageTypes.has(file.mimetype)) {
            const error = new Error("Only JPEG, PNG, WebP, GIF, and AVIF images are allowed");
            error.status = 400;
            return callback(error);
        }
        callback(null, true);
    },
});

export default upload;