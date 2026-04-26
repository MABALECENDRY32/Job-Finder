import React from "react";

function getStatusColor(status) {
  switch (status) {
    case "Applied": return "text-gray-500";
    case "Interview": return "text-blue-500";
    case "Offer": return "text-green-500";
    case "Rejected": return "text-red-500";
    default: return "";
  }
}

function JobItem({ job, deleteJob, setEditJob }) {
  return (
    <div className="bg-white border rounded-xl shadow p-4 mb-4">

      <h3 className="font-bold">{job.company}</h3>
      <p>{job.position}</p>

      <p className={getStatusColor(job.status)}>
        {job.status}
      </p>

      <p>{job.location}</p>
      <p className="text-sm text-gray-400">{job.date}</p>

      <button
        className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
        onClick={() => setEditJob(job)}
      >
        Edit
      </button>

      <button
        className="bg-red-500 text-white px-3 py-1 rounded"
        onClick={() => deleteJob(job.id)}
      >
        Delete
      </button>

    </div>
  );
}

export default JobItem;