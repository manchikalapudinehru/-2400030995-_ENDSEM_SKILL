import React, { useState } from "react";
import defaultImage from "./assets/default.jpg";

export default function ImageUploadPreview() {
  const [selectedFile, setSelectedFile] = useState(null);     
  const [previewImage, setPreviewImage] = useState(defaultImage); 

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setSelectedFile(file);
  };

 
  const showImage = () => {
    if (!selectedFile) {
      alert("Please select an image first");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPreviewImage(reader.result);
    };
    reader.readAsDataURL(selectedFile);
  };

  
  const resetImage = () => {
    setPreviewImage(defaultImage);
    setSelectedFile(null);
  };

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <h2>Image Upload with Button Preview</h2>

      {/* File Select */}
      <input type="file" accept="image/*" onChange={handleFileChange} />

      {/* Show Image Button */}
      <button
        onClick={showImage}
        style={{ marginLeft: 10, padding: "8px 15px", borderRadius: 8 }}
      >
        Show Image
      </button>

      {/* Reset Button */}
      <button
        onClick={resetImage}
        style={{
          marginLeft: 10,
          padding: "8px 15px",
          borderRadius: 8,
          backgroundColor: "#f44336",
          color: "white",
        }}
      >
        Reset
      </button>

      {/* Image Preview */}
      <div style={{ marginTop: 20 }}>
        <img
          src={previewImage}
          style={{
            width: 200,
            height: 200,
            objectFit: "cover",
            borderRadius: 10,
            border: "2px solid #333",
          }}
        />
      </div>
    </div>
  );
}
