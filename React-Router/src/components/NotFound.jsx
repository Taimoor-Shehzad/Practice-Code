import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="pageText">
      404 | Page Not Found
      <button onClick={() => navigate("/")}>Back To Home</button>
    </div>
  );
};

export default NotFound;
