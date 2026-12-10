import React from "react";
import { Link, useLoaderData } from "react-router-dom";

const Jobs = () => {
  const jobsData = useLoaderData();
  return (
    <div
      className="pageText"
      style={{ display: "flex", flexDirection: "row", gap: 4 }}
    >
      {jobsData.map((job) => {
        return (
          <Link
            style={{
              display: "flex",
              flexDirection: "row",
              textDecoration: "none",
              color: "black",
              gap: 8,
            }}
          >
            <h4>{job.id}</h4>
            <p>{job.location}</p>
          </Link>
        );
      })}
    </div>
  );
};

export default Jobs;

export const jobsLoader = async () => {
  const response = await fetch("http://localhost:5000/jobs");
  return response.json();
};
