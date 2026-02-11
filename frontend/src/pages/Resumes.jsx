import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function Resumes() {
  const [file, setFile] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [error, setError] = useState("");

  const loadResumes = async () => {
    try {
      const res = await api.get("/resumes");
      setResumes(res.data || []);
    } catch (err) {
      setError("Failed to load resumes");
    }
  };

  useEffect(() => {
    loadResumes();
  }, []);

  const uploadResume = async () => {
    if (!file) {
      alert("Please select a resume");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      await api.post("/resumes", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setFile(null);
      loadResumes();
    } catch (err) {
      alert("Upload failed");
    }
  };

  const deleteResume = async (id) => {
    await api.delete(`/resumes/${id}`);
    loadResumes();
  };

  return (
    <>
      <Navbar />

      <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
        <div className="max-w-4xl mx-auto bg-white rounded shadow p-4">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700">
              My Resumes
            </h2>

            <label className="bg-blue-600 text-white px-4 py-2 rounded text-sm cursor-pointer">
              Upload Resume
              <input
                type="file"
                className="hidden"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </label>
          </div>

          {/* UPLOAD BUTTON */}
          {file && (
            <button
              onClick={uploadResume}
              className="mb-4 bg-green-600 text-white px-4 py-2 rounded text-sm"
            >
              Confirm Upload
            </button>
          )}

          {error && <p className="text-red-500">{error}</p>}

          {/* RESUME LIST */}
          <div className="space-y-3">
            {resumes.length === 0 ? (
              <p className="text-gray-500 text-sm">
                No resumes uploaded yet.
              </p>
            ) : (
              resumes.map((r) => (
                <div
                  key={r._id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between border rounded p-3 bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-blue-600 text-xl">📄</span>
                    <div>
                      <p className="font-medium text-gray-700">
                        {r.fileName}
                      </p>
                      <p className="text-xs text-gray-500">
                        Uploaded:{" "}
                        {new Date(r.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-3 sm:mt-0">
                    <a
                      href={`http://localhost:5000/${r.filePath}`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
                    >
                      View
                    </a>

                    <button
                      onClick={() => deleteResume(r._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded text-xs"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}
