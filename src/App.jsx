
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./pages/Home/Navbar/Navbar";
import AdminNAv from "./admin/pages/AdminNAv";
import Home from "./pages/Home";
import DetailedView from "./pages/Details/DetailedView";
import Cart from "./pages/Cart/Cart";
import Shop from "./pages/Shop/Shop";
import Profile from "./pages/Profile.jsx/Profile";
import Order from "./pages/Order/Order";
import Login from "./auth/Login";
import SignUP from "./auth/SignUP";
import ProductManagement from "./admin/pages/ProductManagemant";
import AddProduct from "./admin/pages/AddProduct";
import UserManagement from "./admin/pages/UserMangement";
import DashboardCharts from "./admin/pages/DashboardCharts";


function RoleProtectedRoute({ children, role }) {
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch (err) {
    user = null;
  }

  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role?.toLowerCase() !== role.toLowerCase())
    return <Navigate to="/" replace />; 
  return children;
}

function App() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.location.replace("/login"); 
  };

  return (
    <BrowserRouter>
      {!user && <Navbar handleLogout={handleLogout} />} {/* Guest Navbar */}
      {user?.role?.toLowerCase() === "user" && <Navbar handleLogout={handleLogout} />}
      {user?.role?.toLowerCase() === "admin" && <AdminNAv handleLogout={handleLogout} />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:id" element={<DetailedView />} />
        <Route path="/login" element={<Login setAppUser={setUser} />} />
        <Route path="/signup" element={<SignUP />} />
        <Route
          path="/shop"
          element={
            <RoleProtectedRoute role="user">
              <Shop />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <RoleProtectedRoute role="user">
              <Cart />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <RoleProtectedRoute role="user">
              <Profile />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/order"
          element={
            <RoleProtectedRoute role="user">
              <Order />
            </RoleProtectedRoute>
          }
        />

        {/* Admin Protected Routes */}
        <Route
          path="/productmanagement"
          element={
            <RoleProtectedRoute role="admin">
              <ProductManagement />
            </RoleProtectedRoute>
          }
        />
         <Route
          path="/dashboard"
          element={
            <RoleProtectedRoute role="admin">
              <DashboardCharts />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/addproduct"
          element={
            <RoleProtectedRoute role="admin">
              <AddProduct />
            </RoleProtectedRoute>
          }
        />
        <Route
          path="/usermanagement"
          element={
            <RoleProtectedRoute role="admin">
              <UserManagement />
            </RoleProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;  