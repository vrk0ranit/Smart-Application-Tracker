import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [editingJob, setEditingJob] = useState(null);

  useEffect(() => {
    api.get("/jobs").then((res) => setJobs(res.data));
  }, []);

  const del = async (id) => {
    await api.delete(`/jobs/${id}`);
    setJobs(jobs.filter((j) => j._id !== id));
  };

  const saveEdit = async () => {
    const { _id, status, interviewDate, notes } = editingJob;

    const res = await api.put(`/jobs/${_id}`, {
      status,
      interviewDate,
      notes,
    });

    setJobs(jobs.map((j) => (j._id === _id ? res.data : j)));
    setEditingJob(null);
  };

  const badge = (status) => {
    switch (status) {
      case "Interview":
        return "bg-green-100 text-green-700";
      case "Offer":
        return "bg-blue-100 text-blue-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <>
      <Navbar />

      <div className="bg-gray-100 min-h-screen py-6 px-3 sm:px-6">
        <div className="max-w-7xl mx-auto bg-white rounded shadow p-4 sm:p-6">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-semibold text-gray-700">
              My Applications
            </h2>

            <Link
              to="/add-job"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
            >
              + Add Job
            </Link>
          </div>

          {/* ================= DESKTOP TABLE ================= */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full table-fixed text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-3 text-left w-[28%]">Company</th>
                  <th className="p-3 text-left w-[22%]">Position</th>
                  <th className="p-3 text-center w-[15%]">Status</th>
                  <th className="p-3 text-center w-[20%]">Interview Date</th>
                  <th className="p-3 text-center w-[15%]">Actions</th>
                </tr>
              </thead>

              <tbody>
                {jobs.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-6 text-center text-gray-500">
                      No applications added yet
                    </td>
                  </tr>
                ) : (
                  jobs.map((j) => (
                    <tr
                      key={j._id}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="p-3 text-blue-600 font-medium truncate">
                        {j.company}
                      </td>

                      <td className="p-3 truncate">{j.role}</td>

                      <td className="p-3 text-center">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${badge(
                            j.status
                          )}`}
                        >
                          {j.status}
                        </span>
                      </td>

                      <td className="p-3 text-center">
                        {j.interviewDate
                          ? new Date(j.interviewDate).toLocaleDateString()
                          : "None"}
                      </td>

                      <td className="p-3 text-center space-x-2">
                        <button
                          onClick={() => setEditingJob({ ...j })}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => del(j._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* ================= MOBILE VIEW ================= */}
          <div className="md:hidden space-y-3">
            {jobs.length === 0 ? (
              <p className="text-center text-gray-500">
                No applications added yet
              </p>
            ) : (
              jobs.map((j) => (
                <div
                  key={j._id}
                  className="bg-gray-50 border rounded p-4"
                >
                  <p className="font-semibold text-blue-600">
                    {j.company}
                  </p>

                  <p className="text-sm text-gray-600 mt-1">
                    {j.role}
                  </p>

                  <div className="flex justify-between items-center mt-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${badge(
                        j.status
                      )}`}
                    >
                      {j.status}
                    </span>

                    <span className="text-xs text-gray-500">
                      {j.interviewDate
                        ? new Date(j.interviewDate).toLocaleDateString()
                        : "No date"}
                    </span>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => setEditingJob({ ...j })}
                      className="flex-1 bg-blue-600 text-white py-2 rounded text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => del(j._id)}
                      className="flex-1 bg-red-500 text-white py-2 rounded text-sm"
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

      {/* ================= EDIT MODAL ================= */}
      {editingJob && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-3">
          <div className="bg-white rounded shadow p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">
              Edit Application
            </h3>

            {/* LOCKED FIELDS */}
            <input
              disabled
              value={editingJob.company}
              className="w-full border p-2 mb-3 rounded bg-gray-100 text-gray-600"
            />

            <input
              disabled
              value={editingJob.role}
              className="w-full border p-2 mb-3 rounded bg-gray-100 text-gray-600"
            />

            {/* EDITABLE */}
            <select
              className="w-full border p-2 mb-3 rounded"
              value={editingJob.status}
              onChange={(e) =>
                setEditingJob({ ...editingJob, status: e.target.value })
              }
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>

            <input
              type="date"
              className="w-full border p-2 mb-3 rounded"
              value={
                editingJob.interviewDate
                  ? editingJob.interviewDate.slice(0, 10)
                  : ""
              }
              onChange={(e) =>
                setEditingJob({
                  ...editingJob,
                  interviewDate: e.target.value,
                })
              }
            />

            <textarea
              className="w-full border p-2 mb-4 rounded"
              placeholder="Notes"
              value={editingJob.notes || ""}
              onChange={(e) =>
                setEditingJob({ ...editingJob, notes: e.target.value })
              }
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditingJob(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={saveEdit}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
