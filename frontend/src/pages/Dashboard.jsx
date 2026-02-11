import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api.get("/jobs").then((res) => setJobs(res.data));
  }, []);

  /* ================= COUNTS ================= */
  const count = (status) =>
    jobs.filter((j) => j.status === status).length;

  /* ================= BAR CHART (GROUP BY MONTH) ================= */
  const monthlyCount = {};

  jobs.forEach((j) => {
    if (!j.applicationDate) return;
    const month = new Date(j.applicationDate).toLocaleString("default", {
      month: "short",
    });
    monthlyCount[month] = (monthlyCount[month] || 0) + 1;
  });

  const barData = {
  labels: Object.keys(monthlyCount),
  datasets: [
    {
      label: "Applications",
      data: Object.values(monthlyCount),
      backgroundColor: "#2563eb",
      borderRadius: 6,
      maxBarThickness: 40,        // ✅ key fix
      categoryPercentage: 0.6,    // ✅ spacing
      barPercentage: 0.5,
    },
  ],
};

const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
  },
  scales: {
    x: {
      grid: { display: false },
    },
    y: {
      beginAtZero: true,
      ticks: { stepSize: 1 },
      grid: { color: "#e5e7eb" },
    },
  },
};


  /* ================= PIE CHART ================= */
  const pieData = {
    labels: ["Applied", "Interview", "Offer", "Rejected"],
    datasets: [
      {
        data: [
          count("Applied"),
          count("Interview"),
          count("Offer"),
          count("Rejected"),
        ],
        backgroundColor: [
          "#facc15",
          "#22c55e",
          "#3b82f6",
          "#ef4444",
        ],
      },
    ],
  };

  const pieOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top",
      labels: {
        boxWidth: 12,
        padding: 12,
      },
    },
  },
};

  /* ================= RECENT JOBS ================= */
  const recentJobs = [...jobs]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  return (
    <>
      <Navbar />

      <div className="p-4 sm:p-6 bg-gray-100 min-h-screen space-y-6">

        {/* ================= SUMMARY CARDS ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Applied" value={count("Applied")} color="text-yellow-500" />
          <StatCard title="Interview" value={count("Interview")} color="text-green-600" />
          <StatCard title="Offer" value={count("Offer")} color="text-blue-600" />
          <StatCard title="Rejected" value={count("Rejected")} color="text-red-500" />
        </div>

        {/* ================= CHARTS ================= */}
        <div className="bg-white rounded shadow p-4 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">


          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">
              Applications Over Time
            </h3>
            <div className="h-56 sm:h-64">
              <Bar data={barData} options={barOptions} />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">
              Application Status
            </h3>
            <div className="h-56 sm:h-64 flex justify-center items-center">
              <Pie data={pieData} options={pieOptions} />
            </div>
          </div>

        </div>

        {/* ================= RECENT APPLICATIONS ================= */}
        <div className="bg-white rounded shadow p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Recent Applications
          </h3>

          {recentJobs.length === 0 ? (
            <p className="text-gray-500 text-sm">No applications yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[600px]">
                <thead className="bg-gray-50 text-gray-700 text-xs uppercase tracking-wide">
                  <tr>
                    <th className="p-2 text-left">Company</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Interview Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentJobs.map((j) => (
                    <tr key={j._id} className="border-t">
                      <td className="p-2 text-blue-600 font-medium">
                        {j.company}
                      </td>
                      <td>{j.role}</td>
                      <td>
                        <StatusBadge status={j.status} />
                      </td>
                      <td>
                        {j.interviewDate
                          ? new Date(j.interviewDate).toLocaleDateString()
                          : "None"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </>
  );
}

/* ================= COMPONENTS ================= */

function StatCard({ title, value, color }) {
  return (
    <div className="bg-white rounded shadow p-4">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    Applied: "bg-yellow-100 text-yellow-700",
    Interview: "bg-green-100 text-green-700",
    Offer: "bg-blue-100 text-blue-700",
    Rejected: "bg-red-100 text-red-700",
  };

  return (
    <span className={`px-2 py-1 rounded text-xs font-semibold ${map[status]}`}>
      {status}
    </span>
  );
}
