import React from "react";
import MissionForm from "../components/MissionForm";
import { useNavigate } from "react-router-dom";

const MissionCreationPage = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto max-w-xl mt-8">
      <MissionForm
        onSuccess={() => {
          // after successful creation, redirect user to missions list
          navigate("/missions");
        }}
      />
    </div>
  );
};

export default MissionCreationPage;
