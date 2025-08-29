import React from "react";
import { useNavigate } from "react-router-dom";
import companyLogo from "../assets/react.svg";

const TrainerNavbar = ({ trainerName }) => {
  const navigate = useNavigate();

  // Get just the first letter of the first name
  const firstInitial = trainerName 
    ? trainerName.trim().split(" ")[0][0].toUpperCase()
    : "";

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Left - Logo */}
        <div className="flex items-center">
          <img
            src={companyLogo}
            alt="Company Logo"
            className="h-11 w-28 object-contain"
          />
        </div>

        {/* Right - Trainer profile */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/profile")}
        >
          {/* Simple blue circle with first initial */}
          <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
            {firstInitial}
          </div>

          {/* Trainer name (hidden on mobile) */}
          {trainerName && (
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-800">
                {trainerName}
              </p>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default TrainerNavbar;