import Useclick from "./toggle1";

export default function Custom() {
  const { on, plus, minus } = Useclick();

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        padding: "30px",
        backgroundColor: on ? "lightgreen" : "lightcoral",
        borderRadius: "10px",
        width: "300px",
        margin: "50px auto",
      }}
    >
      <h1>2. TASK</h1>

      <h2>Status: {on ? "ON" : "OFF"}</h2>

      <button onClick={plus}>On</button>

      <button onClick={minus} style={{ marginLeft: "10px" }}>
        Off
      </button>
    </div>
  );
}
