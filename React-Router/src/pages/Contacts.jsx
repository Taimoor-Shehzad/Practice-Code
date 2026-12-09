import React from "react";
import { useNavigate } from "react-router-dom";

const Contacts = () => {
  const navigate = useNavigate();

  return (
    <div className="pageText">
      Contacts
      <button onClick={() => navigate("info")}>Info</button>
      <button onClick={() => navigate("form")}>Contact Form</button>
    </div>
  );
};

export default Contacts;
