import React from "react";

function FilterBar({ search, setSearch, filterStatus, setFilterStatus }) {
  return (
    <div className="mb-4 flex gap-2">

      <input
        className="border p-2 rounded"
        placeholder="Search company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="border p-2 rounded"
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="All">All</option>
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>

    </div>
  );
}

export default FilterBar;