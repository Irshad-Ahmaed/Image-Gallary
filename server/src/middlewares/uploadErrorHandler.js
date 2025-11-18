module.exports = function (err, req, res, next) {
  if (err) {
    // Multer file size error
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        message: "File size exceeds 3MB",
      });
    }

    // Multer invalid file type
    return res.status(400).json({
      message: err.message || "Invalid file",
    });
  }

  next();
};
