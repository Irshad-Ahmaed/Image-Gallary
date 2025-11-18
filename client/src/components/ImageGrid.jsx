import ImageCard from "./ImageCard";

export default function ImageGrid({ images, onDeleteSuccess }) {
  if (images.length === 0)
    return <p className="text-center text-gray-500">No images uploaded.</p>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
      {images.map((img) => (
        <ImageCard key={img.id} img={img} onDeleteSuccess={onDeleteSuccess} />
      ))}
    </div>
  );
}
