import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const AddEmployee = () => {
  const [employee, setEmployee] = useState({
    EId: "",
    EName: "",
    EAddress: "",
    PhoneNumber: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "employees"), employee);
      alert("✅ Employee Added Successfully");
      setEmployee({ EId: "", EName: "", EAddress: "", PhoneNumber: "" });

      // Go to Assign Project page
      navigate("/assign-project");
    } catch (error) {
      alert("❌ " + error.message);
    }
  };

  return (
    <div style={{
      background: "#1e3a8a",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: "white",
          color: "#1e3a8a",
          padding: 30,
          maxWidth: 500,
          width: "100%",
          borderRadius: 12,
          boxShadow: "0px 4px 12px rgba(0,0,0,0.3)"
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: 20 }}>Add Employee</h2>

        <input
          name="EId"
          placeholder="Employee ID"
          value={employee.EId}
          onChange={handleChange}
          style={{ width: "100%", padding: 12, marginBottom: 15, borderRadius: 6, border: "1px solid #ccc" }}
        />

        <input
          name="EName"
          placeholder="Employee Name"
          value={employee.EName}
          onChange={handleChange}
          style={{ width: "100%", padding: 12, marginBottom: 15, borderRadius: 6, border: "1px solid #ccc" }}
        />

        <input
          name="EAddress"
          placeholder="Address"
          value={employee.EAddress}
          onChange={handleChange}
          style={{ width: "100%", padding: 12, marginBottom: 15, borderRadius: 6, border: "1px solid #ccc" }}
        />

        <input
          name="PhoneNumber"
          placeholder="Phone Number"
          value={employee.PhoneNumber}
          onChange={handleChange}
          style={{ width: "100%", padding: 12, marginBottom: 20, borderRadius: 6, border: "1px solid #ccc" }}
        />

        <button
          style={{
            background: "#2563eb",
            color: "white",
            padding: 12,
            width: "100%",
            border: "none",
            borderRadius: 6,
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Add Employee
        </button>
      </form>
    </div>
  );
};

export default AddEmployee;
