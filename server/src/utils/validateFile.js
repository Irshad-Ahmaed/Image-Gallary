module.exports.validateFile = (file) => {
  if (!file) {
    return "No file uploaded.";
  }

  const isValidType =
    file.mimetype === "image/jpeg" || file.mimetype === "image/png";

  if (!isValidType) {
    return "Only JPEG and PNG images are allowed.";
  }

  if (file.size > 3 * 1024 * 1024) {
    return "File size exceeds 3MB.";
  }

  return null;
};
