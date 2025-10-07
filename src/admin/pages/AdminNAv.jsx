import React from "react";
import { Link } from "react-router-dom";

const AdminNavbar = ({ handleLogout }) => {
  return (
    <nav style={styles.nav} >
        <ul style={{width:'50%'}}>
            <h3 style={{color:"white"}}>HEYTEX</h3>
        </ul>
      <ul style={styles.ul}>
         <li>
          <Link to="/dashboard" style={styles.link}>
            Dash board
          </Link>
        </li>
        <li>
          <Link to="/productmanagement" style={styles.link}>
            Product Management
          </Link>
        </li>
        <li>
          <Link to="/addproduct" style={styles.link}>
            Add Product
          </Link>
        </li>
        <li>
          <Link to="/usermanagement" style={styles.link}>
            User Management
          </Link>
        </li>
        <li>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
};
const styles = {
  nav: {
    backgroundColor: "#333",
    padding: "20px",
    display:"flex",
    alignItems:"canter"
  },
  ul: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
    margin: 0,
    padding: 0,
    alignItems: "center",
    width:"50%",
    justifyContent:"space-evenly"
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold",
  },
  logoutBtn: {
    backgroundColor: "#f44336",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
    fontWeight: "bold",
    borderRadius: "4px",
  },
};

export default AdminNavbar;
