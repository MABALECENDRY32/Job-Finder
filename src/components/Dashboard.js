import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";

function Dashboard({ jobs }) {
  const [filterLocation, setFilterLocation] = useState("All");

  // FILTERED DATA
  const filteredJobs =
    filterLocation === "All"
      ? jobs
      : jobs.filter((j) => j.location === filterLocation);

  // TOTAL
  const totalJobs = filteredJobs.length;

  // GROUP BY LOCATION
  const locationData = Object.values(
    filteredJobs.reduce((acc, job) => {
      if (!acc[job.location]) {
        acc[job.location] = { name: job.location, count: 0 };
      }
      acc[job.location].count++;
      return acc;
    }, {})
  );

  // GROUP BY COMPANY
  const companyData = Object.values(
    filteredJobs.reduce((acc, job) => {
      if (!acc[job.company]) {
        acc[job.company] = { name: job.company, count: 0 };
      }
      acc[job.company].count++;
      return acc;
    }, {})
  );

  // JOBS OVER TIME
  const timeData = Object.values(
    filteredJobs.reduce((acc, job) => {
      if (!acc[job.date]) {
        acc[job.date] = { date: job.date, count: 0 };
      }
      acc[job.date].count++;
      return acc;
    }, {})
  );

  // TOP COMPANY
  const topCompany =
    companyData.sort((a, b) => b.count - a.count)[0]?.name || "N/A";

  // TOP LOCATION
  const topLocation =
    locationData.sort((a, b) => b.count - a.count)[0]?.name || "N/A";

  const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444"];

 

  
  return (
    <div>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Dashboard</h2>

        {/* FILTER */}
        <select
          value={filterLocation}
          onChange={(e) => setFilterLocation(e.target.value)}
          className="bg-gray-700 p-2 rounded"
        >
          <option>All</option>
          {locationData.map((loc, i) => (
            <option key={i}>{loc.name}</option>
          ))}
        </select>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-4 gap-4 mb-6">

        <div className="bg-gray-700 p-4 rounded">
          <h3>Total Jobs</h3>
          <p className="text-2xl font-bold">{totalJobs}</p>
        </div>

        <div className="bg-gray-700 p-4 rounded">
          <h3>Top Company</h3>
          <p className="text-xl">{topCompany}</p>
        </div>

        <div className="bg-gray-700 p-4 rounded">
          <h3>Top Location</h3>
          <p className="text-xl">{topLocation}</p>
        </div>

        <div className="bg-gray-700 p-4 rounded">
          <h3>Unique Locations</h3>
          <p className="text-2xl">{locationData.length}</p>
        </div>

      </div>

      {/* CHARTS GRID */}
      <div className="grid grid-cols-2 gap-4">

        {/* LINE CHART */}
        <div className="bg-gray-700 p-4 rounded">
          <h3 className="mb-2">Jobs Over Time</h3>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={timeData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="count" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* BAR CHART */}
        <div className="bg-gray-700 p-4 rounded">
          <h3 className="mb-2">Jobs by Location</h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={locationData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div className="bg-gray-700 p-4 rounded col-span-2">
          <h3 className="mb-2">Jobs by Company</h3>

          <ResponsiveContainer width="80%" height={200}>
            <PieChart>
              <Pie
                data={companyData}
                dataKey="count"
                nameKey="name"
                outerRadius={100}
              >
                {companyData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
 {/* PROGRESS SECTION */}
  <div className="mt-6 space-y-4">

    {/* EMPLOYMENT */}
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>Employment</span>
        <span>80%</span>
      </div>

      <div className="w-full bg-gray-600 rounded h-3">
        <div
          className="bg-blue-500 h-3 rounded"
          style={{ width: "80%" }}
        ></div>
      </div>
    </div>

    {/* JOBS */}
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>Jobs Coverage</span>
        <span>70%</span>
      </div>

      <div className="w-full bg-gray-600 rounded h-3">
        <div
          className="bg-green-500 h-3 rounded"
          style={{ width: "70%" }}
        ></div>
      </div>
    </div>

  </div>
</div>
      </div>
  );
}

export default Dashboard;