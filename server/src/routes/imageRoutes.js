const express = require("express");
const router = express.Router();
const upload = require("../middlewares/uploadMiddleware");
const {
  uploadImage,
  getAllImages,
  getImageById,
  deleteImage,
} = require("../controllers/imageController");
const uploadErrorHandler = require("../middlewares/uploadErrorHandler");

// Upload
router.post(
  "/upload",
  (req, res, next) => {
    upload.single("image")(req, res, function (err) {
      if (err) {
        return uploadErrorHandler(err, req, res, next);
      }
      next();
    });
  },
  uploadImage
);


// Get all metadata
router.get("/", getAllImages);

// Get raw image by ID
router.get("/:id", getImageById);

// Delete image
router.delete("/:id", deleteImage);

module.exports = router;
