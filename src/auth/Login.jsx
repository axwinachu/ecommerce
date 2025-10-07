import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login({ setAppUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      if (user.role === "admin") navigate("/productmanagement", { replace: true });
      else navigate("/", { replace: true });
    }
  }, [navigate]);

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await axios.get(
        `http://localhost:5000/users?email=${email}&password=${password}`
      );

      if (res.data.length > 0) {
        const user = res.data[0];
        if (user.status === "block") {
          toast.error("Your account is blocked. Please contact admin.", {
            position: "top-right",
            autoClose: 3000,
          });
          return;
        }
        localStorage.setItem("user", JSON.stringify(user));
        setAppUser(user);

        toast.success("Login Successful", {
          position: "top-right",
          autoClose: 2000,
        });
        setTimeout(() => {
          if (user.role === "admin") navigate("/dashboard", { replace: true });
          else navigate("/", { replace: true });
        }, 2000);
      } else {
        toast.error("Invalid Email or Password", {
          position: "top-right",
          autoClose: 2000,
        });
      }
    } catch (err) {
      toast.error("Error occurred.");
      console.error(err);
    }
  }

  return (
    <div className="container my-5 shadow-none p-3 mb-5 bg-body-tertiary rounded" style={{maxWidth:"500px"}}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="form-control my-5"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="form-control my-5"
          required
        />
        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>
      <Link to="/signup">Don’t have an account?</Link>
      <ToastContainer />
    </div>
  );
}

export default Login;
