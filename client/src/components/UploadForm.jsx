import { useState } from "react";
import { uploadImage } from "../api/api";
import ProgressBar from "./ProgressBar";

export default function UploadForm({ onUploadSuccess }) {
    const [progress, setProgress] = useState(0);
    const [uploading, setUploading] = useState(false);

    const handleUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        setProgress(0);

        try {
            await uploadImage(file, setProgress);
            onUploadSuccess();
        } catch (err) {
            alert(err.response?.data?.message || "Upload failed");
            setUploading(false);
        } finally {
            setTimeout(() => setUploading(false), 300);
            e.target.value = null;
        }
    };

    return (
        <div className="mb-6">
            <label className="block w-full p-4 border border-gray-300 rounded-xl bg-white cursor-pointer shadow hover:bg-gray-100 text-center">
                <span className="text-lg font-medium">Upload Image</span>
                <input type="file" hidden onChange={handleUpload} />
            </label>

            {uploading && <ProgressBar progress={progress} />}
        </div>
    );
}
