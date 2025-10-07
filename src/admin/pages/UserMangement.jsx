import React, { useEffect, useState } from "react";
import styles from "./User.module.css";
import axios from "axios";

function UserManagement() {
  const [user, setUser] = useState(null);
  const [update, setUpdate] = useState("user");

  useEffect(() => {
    axios.get("http://localhost:5000/users").then((res) => {
      setUser(res.data);
    });
  }, []);

  if (user == null) {
    return <>Loading...</>;
  }

  const users = user.filter((user) => user.role === "user");

  async function handleStatus(id) {
    const res = await axios.get(`http://localhost:5000/users/${id}`);
    setUpdate(res.data);

    await axios.patch(`http://localhost:5000/users/${id}`, {
      status: update.status === "active" ? "block" : "active",
    });

    const refreshed = await axios.get("http://localhost:5000/users");
    setUser(refreshed.data);
  }

  function handleRemove(id) {
    const filtered = user.filter((user) => user.id !== id);
    setUser(filtered);
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>USER MANAGEMENT</h2>
      <div className={styles.row}>
        {users.map((user) => (
          <ul key={user.id} className={styles.userCard}>
            <li className={styles.userId}>ID: {user.id}</li>
            <li className={styles.userEmail}>Email: {user.email}</li>
            <li className={styles.userStatus}>
              Status: {user.status}
              <button
                className={styles.switchBtn}
                onClick={() => handleStatus(user.id)}
              >
                Switch
              </button>
            </li>
            <li className={styles.userOrders}>Orders: {user.orders.length}</li>
            <li className={styles.userRemove}>
              <button
                className={styles.removeBtn}
                onClick={() => handleRemove(user.id)}
              >
                Remove
              </button>
            </li>
          </ul>
        ))}
      </div>
    </div>
  );
}

export default UserManagement;
