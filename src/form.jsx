import { useState, useEffect } from "react";
import axios from "axios";
import "./form.css"

export default function Form() {
  let [validation, setValidation] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  let [get,setGet]=useState([])
  let [update,setUpdate]=useState([])

  useEffect(() => {
    axios
      .get("http://localhost:2005/gets")
      .then((res) => {
        console.log(res.data.data);
        setGet(res.data.data)
      })
      .catch((error) => {
        console.log(error);
      });
  }, [update]);

  function data(e) {
    let { name, value } = e.target;
    setValidation({
      ...validation,
      [name]: value,
    });
  }

   function submit(e) {
    e.preventDefault();

    if (validation.name.trim().length < 5) {
      // alert("Invalid Name");
      return;
    }

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(validation.email)) {
      alert("Invalid Email");
      return;
    }

    let passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(validation.password)) {
      alert("Invalid Password");
      return;
    }

    if (validation.password !== validation.confirm) {
      alert("Incorrect Confirm Password");
      return;
    }

    let payload = {
      name: validation.name,
      email: validation.email,
      password: validation.password,
      confirm: validation.confirm, 
    };

    async function Posted() {
    await axios.post("http://localhost:2005/post", payload).then((res)=>{
      console.log(res.data.data)
      setUpdate(res.data.data)
      alert("completed")
    }).catch ((error)=>{
      alert("incompleted")
      console.log(error)
    })
  }
  Posted()
}
    function updates(id){
      console.log(id);
    let names = prompt("enter the name you ant to updated")
    axios.put(`http://localhost:2005/puts/${id}`,{name:names}).then((res)=>{
      console.log(res.data.data)
      setUpdate(res.data.data)
      alert("data update ")
    }).catch((error)=>{
      console.log(error)
    })
  }

    function deletes(id){
    axios.delete(`http://localhost:2005/delete/${id}`).then((res)=>{
      console.log(res.data.data)
      setUpdate(res.data.data)
      alert("deleted")
    }).catch((error)=>{
      console.log(error)
    })
  }


  return (
    <form onSubmit={submit}>
      <div
        style={{
          backgroundColor: "#e3f2fd",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "#ffffff",
            padding: "25px",
            borderRadius: "12px",
            width: "320px",
            boxShadow: "0px 0px 15px rgba(0,0,0,0.2)",
            fontFamily: "Arial",
          }}
        >
          <h2 style={{ textAlign: "center" }}>Registration Form</h2>

          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={data}
            value={validation.name}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
          />

          <input
            type="text"
            name="email"
            placeholder="Email"
            onChange={data}
            value={validation.email}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={data}
            value={validation.password}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
          />

          <input
            type="password"
            name="confirm"
            placeholder="Confirm"
            onChange={data}
            value={validation.confirm}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
          />

          <button
            type="submit"
            style={{
              width: "106%",
              padding: "9px",
              margin: "10px 0",
              backgroundColor: "skyblue",
              border: "1px solid black",
            }}
          >
            Submit
          </button>
        </div>
      </div>
      {
          get.map((item,index)=>(
            <div key={index}>
              <table>
                <thead>
                  <tr>
                    <th>name</th>
                    <th>email</th>
                    <th>password</th>
                    <th>confirm</th>
                    <th>id</th>
                    <th>update</th>
                    <th>delete</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.password}</td>
                    <td>{item.confirm}</td>
                    <td>{item._id}</td>
                    <td><button onClick={()=>updates(item._id)}>Update</button></td>
                    <td><button onClick={()=>deletes(item._id)}>Delete</button></td>
                  </tr>
                </tbody>
              </table>
              </div>
          
          ))
          }
    </form>
  );
}

