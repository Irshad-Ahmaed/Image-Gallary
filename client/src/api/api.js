import axios from "axios";

const API_BASE = "http://localhost:5000/images";

export const uploadImage = async (file, onProgress) => {
    const formData = new FormData();
    formData.append("image", file);

    const res = await axios.post(`${API_BASE}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (event) => {
            const percent = Math.round((event.loaded * 100) / event.total);
            onProgress(percent);
        },
    });

    return res.data;
};

export const getImages = async () => {
    const res = await axios.get(API_BASE);
    return res.data;
};

export const getImageBinary = (id) => `${API_BASE}/${id}`;

export const deleteImage = async (id) => axios.delete(`${API_BASE}/${id}`);
