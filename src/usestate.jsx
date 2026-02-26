import { useState } from "react";

export default function Usestate() {

  let [counts, setCounts] = useState(0);

  let [count, setCount] = useState(0);

  let [text, setText] = useState("Hello React");

  let [on, setOn] = useState();

  let [name, setName] = useState("React");

  let [texts, setTexts] = useState("");

  let [countss, setCountss] = useState(0);

  let [showText, setShowText] = useState(false);


  let [num1, setNum1] = useState(0);
  let [num2, setNum2] = useState(0);
  let sum = Number(num1) + Number(num2);  

  let [bgColor, setBgColor] = useState("pink");


  let [names] = useState("Nandhu");
  let [age, setAge] = useState(22);
  let [city] = useState("Chennai");

  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  
  let Submit = (e) => {
  e.preventDefault();
  console.log("Email:", email);
  console.log("Password:", password);
  };

  let [add, setAdd] = useState(0);


  return (
    <>
    
      <h1>1.Task</h1>
      <button onClick={() => setCounts(counts + 1)}>ADD</button>
      <h1>{counts}</h1>
      <hr />

      <h1>2.Task</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Plus
      </button>
      <h1>{count}</h1>
      <button onClick={() => {setCount(count - 1);
          if (count <= 0) {
             setCount(0);
          }
        }}
      > Minus  </button>
      <br />
      <hr />


      <h1>3.Task</h1>
      <h2>{text}</h2>
      <button onClick={() => setText("Hello useState")}>Change Text</button>
      <hr />


      <h1>4.Task</h1>
      <h2>{on ? "ON" : "OFF"}</h2>
      <button onClick={() => setOn(!on)}>Toggle</button>
      <br />
      <hr />

      <h1>5.Task</h1>
      <h2>Name: {name}</h2>
      <button onClick={() => setName("Nandhini")}>Change Name</button>
      <hr />

      
      <h1>6.Task</h1>
      <input type="text"value={texts} onChange={(e) => 
        setTexts(e.target.value)}
        placeholder="Type something"
      />
      <p>You typed: {texts}</p>
      <hr />


      <h1>7.Task</h1>
      <button onClick={() => setCountss(countss + 5)}>Increase +5</button>
      <h1>{countss}</h1>
      <hr />


     <h1>8.Task</h1>
      <div>
        <button onClick={() => setShowText(!showText)}>
          {showText ? "Hide Text" : "Show Text"}
        </button>
        {showText && <p>This Text hidden</p>}
      </div>
      <hr />

         <h1>9.Task</h1>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        placeholder="First number"
      />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        placeholder="Second number"
      />
      <h2>Sum: {sum}</h2>
      <hr />


      <h1>10.Task</h1>
      <div>
        <div
          style={{
            width: "200px",
            height: "120px",
            backgroundColor: bgColor,
          }}
        >
          Color Box
        </div>
        <button onClick={() => setBgColor("lightblue")}>Change Color </button>
      </div>
      <hr />



      <h1>11.Task</h1>
      <h3>{names}</h3>
      <h3>{age}</h3>
      <h3>{city}</h3>
      <button onClick={() => setAge(age + 1)}>Increase Age</button>
      <hr />


      <h1>12.Task</h1>
          <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f4f4",
      }}
    >
      <form
        onSubmit={Submit}
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "8px",
          width: "300px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px",
            margin: "10px 0",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "#4CAF50",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </form>
    </div>


      <h1>14.Task</h1>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <hr />


      <h1>15.Task</h1>
      <h2>{add}</h2>
      <button
        onClick={() => setAdd(add + 1)}
        onDoubleClick={() => setAdd(add - 1)}
      >
        Click / Double Click
      </button>

      
    </>
  );
}


