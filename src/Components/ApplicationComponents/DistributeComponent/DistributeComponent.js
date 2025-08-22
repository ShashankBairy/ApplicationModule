import "./distributecomponent.css";
import applicationnavtabsicon from "../../../assets/applicationnavtabsicon";
import { NavLink, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState } from "react";

import DistributeForm from "./DistributeFrom"; 

const DistributeComponent = () => {
  // States to handle the selected tab and route change
  const [selectedTab, setSelectedTab] = useState("zone");

  // Function to handle active tab styling based on selected tab
  const handleTabChange = (tab) => {
    setSelectedTab(tab);
  };

  // Tabs data
  const distributetabs = [
    { label: "Zone", path: "/application/distribute/zone", formType: "Zone" },
    { label: "DGM", path: "/application/distribute/dgm", formType: "DGM" },
    { label: "Campus", path: "/application/distribute/campus", formType: "Campus" },
  ];

  // Set the active tab from the current location
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <>
      <div className="distribute_content_left">
        <div className="distribute_content_top">
          <div className="distribute_content_top_left">
            {applicationnavtabsicon}
            <div className="distribute_content_heading">
              <p className="heading mb-0">Distribute Applications</p>
              <p className="sub mb-0">
                Distribute Applications to all Zones, DGM, and Campuses
              </p>
            </div>
          </div>
          <div className="distribute_content_nav_tabs">
            <ul className="nav nav-tabs">
                {distributetabs.map((mode) => (
                  <li
                    key={mode.label}
                    className={`nav-item ${currentPath === mode.path ? "active" : ""}`}
                  >
                    <NavLink
                      to={mode.path}
                      className="nav-link"
                      onClick={() => handleTabChange(mode.formType)}
                    >
                      {mode.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
          </div>
        </div>
        <div className="distribute_nav_content">
          <Routes>
            <Route path="" element={<Navigate to="zone" replace />} />
            <Route
              path="/zone"
              element={<DistributeForm formType="Zone" />}
            />
            <Route
              path="/dgm"
              element={<DistributeForm formType="DGM" />}
            />
            <Route
              path="/campus"
              element={<DistributeForm formType="Campus" />}
            />
          </Routes>
        </div>
      </div>
      <div className="distribute_content_graph">
        
      </div>
    </>
  );
};

export default DistributeComponent;
