import { useReducer } from "react";

let initialState = 0;

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return state + 1;

    case "MINUS":
      return state - 1;

    default:
      return state;
  }
}

export default function Reducer() {
  let [count, dispatch] = useReducer(reducer, initialState);

  console.log(count);
  return (
    <>
      <h1>Reducer</h1>
      <h2>Count:{count}</h2>
      
      <button
        onClick={() => dispatch({ type: "ADD" })}
        style={{ width: "100px", height: "40px", color: "pink" }}
      >
        Add
      </button>

      <br />

      <button
        onClick={() => dispatch({ type: "MINUS" })}
        style={{ width: "100px", height: "40px", color: "pink" }}
      >
        Minus
      </button>
    </>
  );
}
