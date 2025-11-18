import { useEffect, useState } from "react";
import UploadForm from "./components/UploadForm";
import ImageGrid from "./components/ImageGrid";
import { getImages } from "./api/api";

export default function App() {
  const [images, setImages] = useState([]);

  const loadImages = async () => {
    const list = await getImages();
    setImages(list);
  };

  useEffect(() => {
    loadImages();
  }, []);

  return (
    <div className="flex flex-col md:flex-row w-full gap-5">
      <div className="md:min-h-screen bg-gray-100 border-r border-gray-200 p-6">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Mini Image Gallery
        </h1>

        <UploadForm onUploadSuccess={loadImages} />
      </div>

      <div className="min-h-screen p-4">
        <ImageGrid images={images} onDeleteSuccess={loadImages} />
      </div>
    </div>
  );
}
