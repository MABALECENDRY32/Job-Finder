import React from "react";

function ApiJobList({ jobs, saveJob, setSelectedJob }) {
  return (
    <div>
      {jobs.length === 0 ? (
        <p>No jobs yet</p>
      ) : (
        jobs.map((job, i) => (
          <div
            key={i}
            onClick={() => setSelectedJob(job)}
            className="border p-3 rounded mb-2 cursor-pointer hover:bg-gray-700"
          >
            <h3 className="font-bold">
              {job.company?.display_name}
            </h3>

            <p>{job.title}</p>

            <p className="text-gray-400">
              {job.location?.display_name}
            </p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                saveJob(job);
              }}
              className="bg-green-500 mt-2 px-3 rounded"
            >
              Save
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ApiJobList;