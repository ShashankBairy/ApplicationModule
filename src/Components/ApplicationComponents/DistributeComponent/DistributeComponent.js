import "./distributecomponent.css";
import applicationnavtabsicon from "../../../assets/applicationnavtabsicon";
import { NavLink, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState } from "react";

import DistributeForm from "./DistributeFrom"; 

const DistributeComponent = () => {
  // States to handle the selected tab and route change
  const [selectedTab, setSelectedTab] = useState("zone");

  const pathLocation = useLocation();

  const currentPathLocation = pathLocation.pathname;
 
  // Render specific content based on active route
  const renderGraphContent = () => {
    if (currentPathLocation.includes("zone")) {
      return <div>Graph Content for Zone</div>; // Replace with actual Graph component
    }
    if (currentPathLocation.includes("dgm")) {
      return <div>Graph Content for DGM</div>; // Replace with actual Graph component
    }
    if (currentPathLocation.includes("campus")) {
      return <div>Graph Content for Campus</div>; // Replace with actual Graph component
    }
  };
 
  // const renderTableContent = () => {
  //   if (currentPath.includes("zone")) {
  //     return <div>{<TableContent currentPath={"zone"} />}</div>; // Replace with actual Table component
  //   }
  //   if (currentPath.includes("dgm")) {
  //     return <div>{<TableContent currentPath={"dgm"} />}</div>; // Replace with actual Table component
  //   }
  //   if (currentPath.includes("campus")) {
  //     return <div>{<TableContent currentPath={"campus"} />}</div>; // Replace with actual Table component
  //   }
  // };
  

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
      <div className="distribute_module_form_graph">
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
         {renderGraphContent()}
      </div>
      </div>
      <div className="distribute_table_content">

      </div>
    </>
  );
};

export default DistributeComponent;
