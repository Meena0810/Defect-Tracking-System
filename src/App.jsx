import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./Components/Login.jsx";
import AddEmployee from "./Components/AddEmployee.jsx";
import AddProject from "./Components/AddProject.jsx";
import AssignProject from "./Components/AssignProject.jsx";

function App() {
  const [user, setUser] = useState(null); // store logged in admin

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login setUser={setUser} />} />

        {/* Protected routes */}
        <Route 
          path="/add-employee" 
          element={user ? <AddEmployee /> : <Navigate to="/" />} 
        />
        <Route 
          path="/add-project" 
          element={user ? <AddProject /> : <Navigate to="/" />} 
        />
        
        <Route 
          path="/assign-project" 
          element={user ? <AssignProject /> : <Navigate to="/" />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
