import { useState } from "react";
import UsePrevious from "./usePrevious";

export default function Prev1() {
  let [count, setCount] = useState(0);

  let prevCount = UsePrevious(count);

  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #74ebd5, #acb6e5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          textAlign: "center",
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 0 15px rgba(0,0,0,0.2)",
          width: "300px",
        }}
      >
        <h1>9.TASK</h1>
        <h2>usePrevious Example</h2>

        <h3>Current: {count}</h3>
        <h3>Previous: {prevCount}</h3>

        <button
          onClick={() => setCount(count + 1)}
          style={{
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginTop: "15px",
            fontSize: "16px",
          }}
        >
          Increase
        </button>
      </div>
    </div>
  );
}
