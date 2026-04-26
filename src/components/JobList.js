import React from "react";
import JobItem from "./JobItem";

function JobList({ jobs, deleteJob, setEditJob }) {
  return (
    <div>
      {jobs.length === 0 ? (
        <p>No jobs yet</p>
      ) : (
        jobs.map((job) => (
          <JobItem
            key={job.id}
            job={job}
            deleteJob={deleteJob}
            setEditJob={setEditJob}
          />
        ))
      )}
    </div>
  );
}

export default JobList;