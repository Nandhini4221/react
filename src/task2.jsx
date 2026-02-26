import { useState } from "react";

export default function Pop(props) {
  let [count, setCount] = useState(0);
//   console.log(props.name);
console.log(props)
//   console.log(props.course);
//   console.log(props.age);
  return (
    <>
    <button onClick={()=>{setCount (count+1)}}>Name</button>
    
    </>
  );
}
