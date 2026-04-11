import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [image, setImage] = useState("");
  const [allImages, setAllImages] = useState([]);

  // Convert file to Base64
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    const base64 = await convertToBase64(file);
    setImage(base64);
  };

  const uploadImage = async () => {
    await axios.post("http://localhost:5000/upload", { image });
    fetchImages();
  };

  const fetchImages = async () => {
    const res = await axios.get("http://localhost:5000/images");
    setAllImages(res.data);
  };

  useEffect(() => {
    fetchImages();
  }, []);

  return (
    <div>
      <h2>Upload Image</h2>
      <input type="file" onChange={handleFileUpload} />
      <button onClick={uploadImage}>Upload</button>

      <h2>All Images</h2>
      {allImages.map((img) => (
        <img
          key={img._id}
          src={img.imageUrl}
          alt="uploaded"
          width="200"
        />
      ))}
    </div>
  );
}

export default App;