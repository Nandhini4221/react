import { useState } from "react";
import useDebounce from "./useDebounce";

export default function Usedeb() {
  let [search, setSearch] = useState("");

  let debouncedSearch = useDebounce(search);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient( #706e79, #928dab)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(10px)",
          padding: "35px",
          borderRadius: "15px",
          width: "360px",
          textAlign: "center",
          boxShadow: "0px 8px 25px rgba(0,0,0,0.4)",
          color: "white",
        }}
      >
        <h1>6. TASK</h1>
        <h2>Debounce Example</h2>

        <input
          type="text"
          placeholder="Type to search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            fontSize: "16px",
          }}
        />
        <h3>Typing: {search}</h3>
        <h3>Debounced: {debouncedSearch}</h3>
      </div>
    </div>
  );
}
