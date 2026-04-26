import React, { useState, useEffect } from "react";
import JobSearch from "./components/JobSearch";
import ApiJobList from "./components/ApiJobList";
import Dashboard from "./components/Dashboard";
import JobMap from "./components/JobMap";
import leaflet from "leaflet";
import "leaflet/dist/leaflet.css"; 


function App() {
  const [apiJobs, setApiJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [activeView, setActiveView] = useState("jobs");
  const [userLocation, setUserLocation] = useState(null);
  const [view, setView] = useState("welcome");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Load saved jobs
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("savedJobs"));
    if (data) setSavedJobs(data);
  }, []);

  // Save jobs
  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  }, [savedJobs]);

  // SEARCH (mock for now)
  const handleSearch = (title, location) => {
    setApiJobs([
      {
        title: "Frontend Developer",
        company: { display_name: "Google" },
        location: { display_name: "Johannesburg" },
        description: "React developer role building UI systems...",
      },
      {
        title: "Backend Developer",
        company: { display_name: "Amazon" },
        location: { display_name: "CapeTown" },
        description: "Node.js backend role working with APIs and databases that power our services",
        
      },

      {
        title: "Software Engineer",
        company: { display_name: "TakeAlot" },
        location: { display_name: "CapeTown" },
        description: "Node.js backend role working with APIs and databases that power our services",
        
      },

      {
        title: "Frontend Developer",
        company: { display_name: "WBS" },
        location: { display_name: "Pretoria" },
        description: "React developer role building UI systems...",
      },
      {
        title: "UIX/UI Designer",
        company: { display_name: "Amazon" },
        location: { display_name: "North West" },
        description: "Node.js backend role working with APIs and databases that power our services",
        requirements: "Experience with design tools, understanding of user experience principles, and strong visual design skills.",
      },

      {
        title: "Software Tester",
        company: { display_name: "TestCompany" },
        location: { display_name: "Limpopo" },
        description: "Node.js backend role working with APIs and databases that power our services",
        requirements: "Experience with testing frameworks, attention to detail, and strong problem-solving skills.",
      },
    ]);
  };

  // SAVE JOB
  const saveJob = (job) => {
    const newJob = {
      id: Date.now(),
      company: job.company?.display_name,
      position: job.title,
      location: job.location?.display_name,
      date: new Date().toISOString().split("T")[0],
    };
    setSavedJobs([...savedJobs, newJob]);
  };
//Welcome, Register, Login components
if (view === "welcome") return <Welcome setView={setView} />;

if (view === "register") return <Register setView={setView} />;

if (view === "login")
  return <Login setView={setView} setIsLoggedIn={setIsLoggedIn} />;

if (!isLoggedIn) {
  return <Welcome setView={setView} />;
}

  return (
    <div className="flex h-screen overflow-hidden bg-gray-900 text-white">

      {/* SIDEBAR */}
      <div className="w-64 bg-gray-950 p-4">
        <h2 className="text-lg font-bold mb-6">Job Finder</h2>

        <ul className="space-y-4">
          <li
            onClick={() => setActiveView("jobs")}
            className={`cursor-pointer ${
              activeView === "jobs" ? "text-blue-400" : ""
            }`}
          >
            Jobs
          </li>

          <li
            onClick={() => setActiveView("saved")}
            className={`cursor-pointer ${
              activeView === "saved" ? "text-blue-400" : ""
            }`}
          >
            Saved Jobs
          </li>

          <li
            onClick={() => setActiveView("dashboard")}
            className={`cursor-pointer ${
              activeView === "dashboard" ? "text-blue-400" : ""
            }`}
          >
            Dashboard
          </li>

          <li
            onClick={() => setActiveView("profile")}
            className={`cursor-pointer ${
              activeView === "profile" ? "text-blue-400" : ""
            }`}
          >
            Profile
          </li>
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col p-4 overflow-y-auto">

        {/* ================= JOBS VIEW ================= */}
        {activeView === "jobs" && (
          <>
            <JobSearch onSearch={handleSearch} />

            <div className="flex gap-4 min-h-0">

              {/* JOB LIST (SMALL) */}
              <div className="w-[300] bg-gray-800 p-3 rounded overflow-y-auto">
                <ApiJobList
                  jobs={apiJobs}
                  saveJob={saveJob}
                  setSelectedJob={setSelectedJob}
                />
              </div>

              {/* JOB DETAILS (MAIN) */}
              <div className="flex-[1] bg-gray-800 p-4 rounded overflow-y-auto">
                {selectedJob ? (
                  <>
                    <h2 className="text-xl font-bold">
                      {selectedJob.title}
                    </h2>

                    <p className="text-gray-400">
                      {selectedJob.company?.display_name}
                    </p>

                    <p className="mt-3 text-sm">
                      {selectedJob.description?.slice(0, 300)}...
                    </p>

                    <button
                      onClick={() => saveJob(selectedJob)}
                      className="bg-green-500 mt-4 px-4 py-2 rounded"
                    >
                      Save Job
                    </button>
                  </>
                ) : (
                  <p>Select a job to view details</p>
                )}
              </div>

              {/* MAP */}
              <div className="flex-[1.5] bg-gray-800 rounded overflow-hidden min-h-[400px]">
                <JobMap jobs={savedJobs}
                selectedJob={selectedJob}
                userLocation={userLocation} />
              </div>

            </div>
          </>
        )}

        {/* ================= SAVED JOBS ================= */}
        {activeView === "saved" && (
          <div className="bg-gray-800 p-4 rounded">
            <h2 className="text-xl font-bold mb-4">Saved Jobs</h2>

            {savedJobs.length === 0 ? (
              <p>No saved jobs yet</p>
            ) : (
              savedJobs.map((job) => (
                <div key={job.id} className="border p-3 mb-2 rounded">
                  <h3 className="font-bold">{job.company}</h3>
                  <p>{job.position}</p>
                  <p className="text-gray-400">{job.location}</p>
                </div>
              ))
            )}
          </div>
        )}

        {/* ================= DASHBOARD ================= */}
        {activeView === "dashboard" && (
          <div className="bg-gray-800 p-4 rounded">
            <Dashboard jobs={savedJobs} />
          </div>
        )}

        {/* ================= PROFILE ================= */}
        {activeView === "profile" && (
          <div className="bg-gray-800 p-6 rounded">
            <h2 className="text-xl font-bold mb-4">Profile</h2>

            <p><strong>Name:</strong> Your Name</p>
            <p><strong>Email:</strong> your@email.com</p>
            <p><strong>Saved Jobs:</strong> {savedJobs.length}</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;