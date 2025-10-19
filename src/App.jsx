import React from "react";
import { PiUploadSimpleBold } from "react-icons/pi";
import { ToastContainer, toast } from "react-toastify";
import { useStore } from "./zustand/useStore";

const App = () => {
  const setImage = useStore((state) => state.setImage);
  const images = useStore((state) => state.images);
  const deleteImage = useStore((state) => state.deleteImage);
  const filemb = 5 * 1024 * 1024;

  const chooseFile = (e) => {
    const input = e.target;
    const file = input.files[0];
    if (!file.type.startsWith("image/")) {
      return toast.error("Please select an image file", {
        position: "top-center",
      });
    }

    if (file.size > filemb) {
      return toast.error("Please select Max 5MB file size", {
        position: "top-center",
      });
    }
    const fileReader = new FileReader();
    fileReader.readAsDataURL(file);
    fileReader.onload = () => {
      setImage({
        id: Date.now(),
        name: file.name,
        size: file.size,
        binary: fileReader.result,
        createdDat: new Date(),
      });
      toast.success("Image is loading");
    };
  };

  return (
    <>
      <div className="bg-gray-800 text-sky-400 min-h-screen px-4">
        <div className="max-w-3xl mx-auto flex flex-col gap-6 py-10">
          <h1
            className="text-3xl font-bold text-center"
            style={{ textShadow: "3px 3px 5px rgba(0,0,0,0.5)" }}
          >
            Image Storage
          </h1>

          <div className="flex cursor-pointer flex-col gap-3 relative items-center rounded-lg text-white p-16 sm:p-20 bg-gradient-to-br from-indigo-500 via-purple-600 to-purple-800 opacity-90 hover:opacity-100 transition-opacity duration-300">
            <PiUploadSimpleBold className="text-5xl sm:text-6xl" />
            <h2 className="text-lg sm:text-xl mt-2">Click me to add an image</h2>
            <input
              onChange={chooseFile}
              type="file"
              className="absolute w-full h-full cursor-pointer opacity-0 top-0 left-0"
            />
          </div>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-2 pb-10">
          {images.map((item, index) => (
            <div
              key={item.id}
              className="bg-white rounded shadow-md overflow-hidden flex flex-col"
            >
              <img
                src={item.binary}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-3 text-black flex justify-between items-center">
                <div className="overflow-hidden">
                  <p className="text-sm font-semibold truncate">{item.name}</p>
                  <p className="text-xs text-gray-600">
                    {(item.size / 1024).toFixed(1)} KB
                  </p>
                </div>

                <button
                  onClick={() => deleteImage(item.id)}
                  className="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 rounded transition"
                  aria-label={`Delete ${item.name}`}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
        <ToastContainer />
      </div>
    </>
  );
};

export default App;
