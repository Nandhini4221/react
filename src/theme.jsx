import { useEffect, useState } from "react";

export default function Dashboard() {
  const [color, setColor] = useState("light");

  useEffect(() => {
    document.body.style.background =
      color === "light"
        ? "linear-gradient(to right, #74ebd5, #9face6)"
        : "linear-gradient(to right, #0f2027, #203a43, #2c5364)";

    document.body.style.color =
      color === "dark" ? "#ffffff" : "#080808";
  }, [color]);

  return (
    <div style={containerStyle}>
      <h2>Theme Switched Dashboard</h2>

      <button
        style={buttonStyle}
        onClick={() =>
          setColor(color === "light" ? "dark" : "light")
        }
      >
        {color === "light" ? "Dark Mode " : "Light Mode "}
      </button>
    </div>
  );
}



let containerStyle = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
};


let buttonStyle = {
  width: "200px",
  height: "60px",
  marginTop: "20px",
  fontSize: "18px",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  background: "#ffffff",
  color: "#333",
  boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
};
