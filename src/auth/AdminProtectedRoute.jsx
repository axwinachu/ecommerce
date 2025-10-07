import React from "react";
import { Navigate } from "react-router-dom";

function AdminProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));
  if (
    
    user.role !== "admin") {
    return <Navigate to="/login" />;
  }
  return children;
}

export default AdminProtectedRoute;
