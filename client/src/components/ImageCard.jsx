import { deleteImage, getImageBinary } from "../api/api";

export default function ImageCard({ img, onDeleteSuccess }) {
  const handleDelete = async () => {
    if (!confirm("Delete this image?")) return;

    await deleteImage(img.id);
    onDeleteSuccess();
  };

  return (
    <div className="relative group">
      <img
        src={getImageBinary(img.id)}
        alt={img.filename}
        className="w-full h-40 object-cover rounded-lg shadow"
      />

      <button
        onClick={handleDelete}
        className="absolute top-2 cursor-pointer right-2 bg-red-600 text-white px-2 py-1 text-xs rounded opacity-0 hover:bg-red-500 group-hover:opacity-100 transition"
      >
        Delete
      </button>
    </div>
  );
}
