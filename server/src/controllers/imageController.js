const { v4: uuidv4 } = require("uuid");
const { validateFile } = require("../utils/validateFile");
const { store } = require("../storage/memoryStore");

// Upload single image
exports.uploadImage = (req, res) => {
    const error = validateFile(req.file);
    if (error) {
        return res.status(400).json({ message: error });
    }

    const id = uuidv4();

    const newImage = {
        id,
        filename: req.file.originalname,
        mimeType: req.file.mimetype,
        buffer: req.file.buffer,
    };

    console.log('new Image', newImage);
    
    // storing in memory
    store.set(id, newImage);

    return res.status(200).json({
        id,
        filename: newImage.filename,
        mimeType: newImage.mimeType,
    });
};

// Get all images
exports.getAllImages = (req, res) => {
    const images = Array.from(store.values()).map((img) => ({
        id: img.id,
        filename: img.filename,
        mimeType: img.mimeType,
    }));
    res.json(images);
};

// Get Image by Id
exports.getImageById = (req, res) => {
    const image = store.get(req.params.id);
    console.log('get image', image);

    if (!image) {
        return res.status(404).json({ message: "Image not found" });
    }

    res.set("Content-Type", image.mimeType);
    res.send(image.buffer);
};

// Delete Image by Id
exports.deleteImage = (req, res) => {
    const { id } = req.params;
    console.log('delete image', id);

    if (!store.has(id)) {
        return res.status(404).json({ message: "Image not found" });
    }

    store.delete(id);

    res.json({ message: "Image deleted successfully" });
};
