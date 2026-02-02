import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const uploadFile = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      await API.post("/files/upload", formData);
      setMessage("File uploaded successfully ✅");
      setFile(null);
    } catch (error) {
      setMessage("Upload failed ❌");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <form
          onSubmit={uploadFile}
          className="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
        >
          <h2 className="text-2xl font-bold text-blue-600 mb-4 text-center">
            Upload Study Files
          </h2>

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full border p-2 mb-4"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Upload
          </button>

          {message && (
            <p className="text-center mt-4 text-gray-700">{message}</p>
          )}
        </form>
      </div>
    </>
  );
}
