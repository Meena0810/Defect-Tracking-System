import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";

const AssignProject = () => {
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [assignment, setAssignment] = useState({ PId: "", EId: "", Role: "" });

  useEffect(() => {
    const fetchData = async () => {
      const projectSnap = await getDocs(collection(db, "projects"));
      setProjects(projectSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      const empSnap = await getDocs(collection(db, "employees"));
      setEmployees(empSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setAssignment({ ...assignment, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "assignments"), assignment);
      alert("✅ Project Assigned Successfully");
      setAssignment({ PId: "", EId: "", Role: "" });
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
        <h2 style={{ textAlign: "center", marginBottom: 20 }}>Assign Project</h2>

        <select
          name="PId"
          value={assignment.PId}
          onChange={handleChange}
          style={{ width: "100%", padding: 12, marginBottom: 15, borderRadius: 6, border: "1px solid #ccc" }}
        >
          <option value="">Select Project</option>
          {projects.map(p => (
            <option key={p.id} value={p.PId}>{p.PName}</option>
          ))}
        </select>

        <select
          name="EId"
          value={assignment.EId}
          onChange={handleChange}
          style={{ width: "100%", padding: 12, marginBottom: 15, borderRadius: 6, border: "1px solid #ccc" }}
        >
          <option value="">Select Employee</option>
          {employees.map(emp => (
            <option key={emp.id} value={emp.EId}>{emp.EName}</option>
          ))}
        </select>

        <input
          name="Role"
          placeholder="Role"
          value={assignment.Role}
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
          Assign Project
        </button>
      </form>
    </div>
  );
};

export default AssignProject;
