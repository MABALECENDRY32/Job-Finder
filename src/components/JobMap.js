import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";

// Dummy geocode (replace later with API)
const getCoordinates = (location) => {
  const map = {
    Johannesburg: [-26.2041, 28.0473],
    CapeTown: [-33.9249, 18.4241],
    Pretoria: [-25.7479, 28.2293],
  };
  return map[location] || [-26.2041, 28.0473];
};

// ROUTING COMPONENT
function Routing({ userLocation, jobLocation }) {
  const map = useMap();

  useEffect(() => {
    if (!userLocation || !jobLocation) return;

    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(userLocation[0], userLocation[1]),
        L.latLng(jobLocation[0], jobLocation[1]),
      ],
      lineOptions: {
        styles: [{ color: "blue", weight: 4 }],
      },
      addWaypoints: false,
      draggableWaypoints: false,
    }).addTo(map);

    return () => map.removeControl(routingControl);
  }, [userLocation, jobLocation, map]);

  return null;
}

function JobMap({ jobs, selectedJob, userLocation }) {
  const jobCoords = selectedJob
    ? getCoordinates(selectedJob.location?.display_name)
    : null;

  return (
    <MapContainer
      center={userLocation || [-26.2041, 28.0473]}
      zoom={6}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* USER MARKER */}
      {userLocation && (
        <Marker position={userLocation}>
          <Popup>You are here</Popup>
        </Marker>
      )}

      {/* JOB MARKER */}
      {jobCoords && (
        <Marker position={jobCoords}>
          <Popup>{selectedJob?.title}</Popup>
        </Marker>
      )}

      {/* ROUTE */}
      {userLocation && jobCoords && (
        <Routing
          userLocation={userLocation}
          jobLocation={jobCoords}
        />
      )}
    </MapContainer>
  );
}

export default JobMap;