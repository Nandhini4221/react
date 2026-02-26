import React from "react";
import OnlineStatus from "./online.jsx";

export default function Offline() {
  let isOnline = OnlineStatus();

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        padding: "30px",
        width: "300px",
        margin: "50px auto",
        borderRadius: "12px",
        backgroundColor: isOnline ? "#b6f5c9" : "#e98a8a",
        boxShadow: "0 0 10px rgba(0,0,0,0.2)",
      }}
    >
      <h1>5. TASK</h1>
      <h1>Internet Status</h1>

      {isOnline ? (
        <h2 style={{ color: "green" }}>You are Online</h2>
      ) : (
        <h2 style={{ color: "red" }}>You are Offline</h2>
      )}
    </div>
  );
}
