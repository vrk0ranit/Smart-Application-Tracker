import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function AddJob() {
  const [job, setJob] = useState({
    company: "",
    role: "",
    status: "Applied",
    applicationDate: "",
    interviewDate: "",
    notes: "",
  });

  const saveJob = async () => {
    if (!job.company || !job.role) {
      alert("Company and Role are required");
      return;
    }

    await api.post("/jobs", job);
    window.location.href = "/jobs";
  };

  return (
    <>
      <Navbar />

      <div className="p-4 max-w-md mx-auto">
        <h2 className="text-xl font-bold mb-4">Add Job Application</h2>

        {/* Company */}
        <input
          className="w-full border p-2 mb-3 rounded"
          placeholder="Company Name"
          onChange={(e) => setJob({ ...job, company: e.target.value })}
        />

        {/* Role */}
        <input
          className="w-full border p-2 mb-3 rounded"
          placeholder="Job Role"
          onChange={(e) => setJob({ ...job, role: e.target.value })}
        />

        {/* Application Date */}
        <input
          type="date"
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) =>
            setJob({ ...job, applicationDate: e.target.value })
          }
        />

        {/* Status */}
        <select
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) => setJob({ ...job, status: e.target.value })}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        {/* Interview Date */}
        <input
          type="date"
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) =>
            setJob({ ...job, interviewDate: e.target.value })
          }
        />

        {/* Notes */}
        <textarea
          className="w-full border p-2 mb-3 rounded"
          placeholder="Notes"
          onChange={(e) => setJob({ ...job, notes: e.target.value })}
        />

        <button
          onClick={saveJob}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Save Job
        </button>
      </div>
    </>
  );
}
