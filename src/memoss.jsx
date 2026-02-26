import { useState } from "react";

export default function Forms() {
  let [validation, setValidation] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  let [errors, setErrors] = useState({});

  function data(e) {
    let { name, value } = e.target;

    setValidation({
      ...validation,
      [name]: value,
    });

    // remove error while typing
    setErrors({
      ...errors,
      [name]: "",
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    let newErrors = {};

    if (!validation.name) newErrors.name = "Name is required";
    if (!validation.email) newErrors.email = "Email is required";
    if (!validation.password) newErrors.password = "Password is required";
    if (!validation.confirm) newErrors.confirm = "Confirm password required";

    if (
      validation.password &&
      validation.confirm &&
      validation.password !== validation.confirm
    ) {
      newErrors.confirm = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Form Submitted Successfully");
    }
  }

  return (
    <div
      style={{
        backgroundColor: "#e3f2fd",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form
        onSubmit={handleSubmit}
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

        Name:
        <input
          type="text"
          name="name"
          onChange={data}
          value={validation.name}
          style={{ width: "100%", padding: "8px", margin: "5px 0" }}
        />
        <span style={{ color: "red" }}>{errors.name}</span>

        Email:
        <input
          type="text"
          name="email"
          onChange={data}
          value={validation.email}
          style={{ width: "100%", padding: "8px", margin: "5px 0" }}
        />
        <span style={{ color: "red" }}>{errors.email}</span>

        Password:
        <input
          type="password"
          name="password"
          onChange={data}
          value={validation.password}
          style={{ width: "100%", padding: "8px", margin: "5px 0" }}
        />
        <span style={{ color: "red" }}>{errors.password}</span>

        Confirm:
        <input
          type="password"
          name="confirm"
          onChange={data}
          value={validation.confirm}
          style={{ width: "100%", padding: "8px", margin: "5px 0" }}
        />
        <span style={{ color: "red" }}>{errors.confirm}</span>

        <button
          type="submit"
          style={{
            width: "100%",
            marginTop: "15px",
            padding: "8px",
            backgroundColor: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}
