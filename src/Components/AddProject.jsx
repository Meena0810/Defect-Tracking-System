import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const AddProject = () => {
  const [project, setProject] = useState({
    PId: "",
    PName: "",
    PDescription: "",
    PDuration: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "projects"), project);
      alert("✅ Project Added Successfully");
      setProject({ PId: "", PName: "", PDescription: "", PDuration: "" });

      // Navigate to Add Employee page
      navigate("/add-employee");
    } catch (error) {
      alert("❌ " + error.message);
    }
  };

  return (
    <div style={{ 
      background: "#1e3a8a",   // BLUE BACKGROUND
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
        <h2 style={{ textAlign: "center", marginBottom: 20 }}>Add Project</h2>

        <input 
          name="PId" 
          placeholder="Project ID" 
          value={project.PId} 
          onChange={handleChange} 
          style={{ width: "100%", padding: 12, marginBottom: 15, borderRadius: 6, border: "1px solid #ccc" }}
        />

        <input 
          name="PName" 
          placeholder="Project Name" 
          value={project.PName} 
          onChange={handleChange} 
          style={{ width: "100%", padding: 12, marginBottom: 15, borderRadius: 6, border: "1px solid #ccc" }}
        />

        <textarea 
          name="PDescription" 
          placeholder="Description" 
          value={project.PDescription} 
          onChange={handleChange} 
          rows="4"
          style={{ width: "100%", padding: 12, marginBottom: 15, borderRadius: 6, border: "1px solid #ccc" }}
        />

        <input 
          name="PDuration" 
          placeholder="Duration" 
          value={project.PDuration} 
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
          Add Project
        </button>
      </form>
    </div>
  );
};

export default AddProject;
