//1. Create a counter that increases by 1 when a button is clicked.

//2. Create two buttons: Increment and Decrement using useState.

//3. Display a text “Hello React” and change it to “Hello useState” on button click.

//4. Create a toggle button that switches between ON and OFF.

//5. Store a name in state and display it on the screen.

//6. Create an input field and show the typed value below using useState.

//7. Create a counter that increases by 5 on every click.

//8. Create a button that hides and shows text using useState.

//9. Store two numbers in state and display their sum.

//10. Change background color of a div on button click using useState.

//11. Store an object in useState with name and age and update only the age.

//12. Create a simple login form UI using useState (email & password).

//13. Use multiple useState hooks in a single component.

//14. Create a reset button that sets state back to initial value.

//15. Create a counter that increases on click and decreases on double click.

//16. Create a character counter for an input field.

//17. Toggle between Light Mode and Dark Mode using useState.

//18. Store an array in useState and add items on button click.

//19. Create a button that disables itself after clicking once.

//20. Show error text if input field is empty on submit

import { useState } from "react";
import { NavLink,useNavigate } from "react-router-dom";

export default function Count() {
  let [count, setCount] = useState(0);

  let [counts, setCounts] = useState(0);

  let [text, setText] = useState("Welcome To React");

  let [On, setOn] = useState("");

  let [name, setName] = useState("React");

  let [countss, setCounntss] = useState(0);

  let nav = useNavigate()

  let [num1, setNum1] = useState();
  let [num2, setNum2] = useState();
  console.log(typeof(num1))
  let num = Number(num1)
  let nums = Number(num2)
  let sum = num+nums

  let [showText, setShowText] = useState("");

  let [bgColor, setBgColor] = useState("lightpink");

  let [texts, setTexts] = useState("");

  let [names, setNames] = useState("Nandhu");
  let [age, setAge] = useState(22);
  let [city, setCity] = useState("Chennai");

  let value = 0;
  let [countsss, setCountsss] = useState("value");

  let [add, setAdd] = useState(0);

  return (
    <>
      <h1>1.Task</h1>
      <button
        style={{
          backgroundColor: "pink",
          color: "white",
          width: "80px",
          height: "40px",
          fontFamily: "cursive",
        }}
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Plus
      </button>
      <h1>{count}</h1>
      <button
        style={{
          backgroundColor: "skyblue",
          color: "white",
          width: "80px",
          height: "40px",
          fontFamily: "cursive",
        }}
        onClick={() => {
          setCount(count - 1);
          if (count <= 0) {
            setCount(0);
          }
        }}
      >
        Minus
      </button>{" "}


<NavLink to="/form">
  <button>Hello</button>
</NavLink>

<button onClick={()=>{
  nav("/videoplayer")
}}>
  Navigaters
</button>

      <br />
      <hr />


      <h1>2.Task</h1>
      <button
        style={{
          backgroundColor: "yellow",
          marginTop: "10px",
          color: "white",
          width: "80px",
          height: "40px",
          fontFamily: "cursive",
        }}
        onClick={() => {
          setCounts(counts + 1);
        }}
      >
        ADD
      </button>
      <h1>{counts}</h1>
      <hr />
      <br />


      <h1>3.Task</h1>
      <h2>{text}</h2>
      <button
        style={{
          backgroundColor: "gray",
          color: "white",
          width: "80px",
          height: "40px",
          fontFamily: "cursive",
        }}
        onClick={() => setText("Hello UseState")}
      >
        Change Text
      </button>
      <br />
      <hr />


      <h1>4.Task</h1>
      <h2>{On ? "ON" : "OFF"}</h2>
      <button
        style={{
          backgroundColor: "orange",
          color: "white",
          width: "80px",
          height: "40px",
          fontFamily: "cursive",
        }}
        onClick={() => setOn(!On)}
      >
        Toggle
      </button>
      <br />
      <hr />


      <h1>5.Task</h1>
      <h2>Name: {name}</h2>
      <button
        style={{
          backgroundColor: "purple",
          color: "white",
          width: "80px",
          height: "40px",
          fontFamily: "cursive",
        }}
        onClick={() => setName("React Developer")}
      >
        Change Name
      </button>
      <br />
      <hr />


      <h1>7..Task</h1>
      <button
        style={{
          backgroundColor: "red",
          marginTop: "30px",
          color: "white",
          width: "80px",
          height: "40px",
          fontFamily: "cursive",
        }}
        onClick={() => {
          setCounntss(countss + 5);
        }}
      >
        Incress
      </button>
      <h1>{countss}</h1>
      <hr />

      
      <h1> 9.Task</h1>
      <input type="number" value={num1} onChange={(e)=>{
      setNum1(e.target.value)
      }}placeholder="enter your  first number"/>
      <input type="number" value={num2} onChange={(e)=>{
      setNum2(e.target.value)
      }}placeholder="enter your second number"/>
      <h1>sum:{sum}</h1>


     <h1>8.Task</h1>
      <div>
        <button onClick={() => setShowText(!showText)}>
          {showText ? "Hide Text" : "Show Text"}
        </button>
        {showText && <p>This Text hidden</p>}
      </div>
      <hr />


      <h1>9.Task</h1>
      <div>
        <div
          style={{
            width: "200px",
            height: "120px",
            backgroundColor: bgColor,
            marginBottom: "10px",
            padding: "10px",
            textAlign: "center",
          }}
        >
          Color Box
        </div>
        <button onClick={() => setBgColor("lightblue")}
        >
          Change Color
        </button>
      </div>
      <hr />


      <h1>10.Task</h1>
      <div>
        <input
          type="text"
          placeholder="Type something..."
          value={texts}
          onChange={(e) => setTexts(e.target.value)}
        />

        <p>You typed: {texts}</p>
      </div>
      <br />
      <hr />


      <h1>11.Task</h1>
      <h3>{names}</h3>
      <h3>{age}</h3>
      <h3>{city}</h3>
      <button
        style={{
          backgroundColor: "lavender",
          color: "white",
          width: "80px",
          height: "40px",
          fontFamily: "cursive",
        }}
        onClick={() => setAge(age + 1)}
      >
        Increase Age
      </button>
      <br />
      <hr />


      <h1>12.Task</h1>
      <h2>{count}</h2>
      <button
        style={{
          backgroundColor: "green",
          color: "white",
          width: "80px",
          height: "40px",
          fontFamily: "cursive",
        }}
        onClick={() => setCount(count + 1)}
      >
        Increase
      </button>
      <br />
      <button
        style={{
          backgroundColor: "black",
          color: "white",
          width: "80px",
          height: "40px",
          fontFamily: "cursive",
        }}
        onClick={() => setCount(value)}
      >
        Reset
      </button>
      <br />
      <hr />

      <h1>13.Task</h1>
      <h1>{add}</h1>
      <button
        style={{
          backgroundColor: "blue",
          color: "white",
          width: "80px",
          height: "40px",
          fontFamily: "cursive",
        }}
        onClick={() => setAdd(count + 1)}
        onDoubleClick={() => setAdd(count - 1)}
      >
        Click / Double Click
      </button>
 
    </>
  );
}
