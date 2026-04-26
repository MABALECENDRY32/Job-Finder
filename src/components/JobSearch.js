import React, { useState } from "react";

function JobSearch({ onSearch }) {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");

  return (
    <div className="flex gap-2 mb-4">

      <input
        placeholder="Job title"
        className="bg-gray-800 p-2 rounded w-1/3"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Location"
        className="bg-gray-800 p-2 rounded w-1/3"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <button
        onClick={() => onSearch(title, location)}
        className="bg-blue-600 px-4 rounded"
      >
        Search
      </button>

    </div>
  );
}

export default JobSearch;