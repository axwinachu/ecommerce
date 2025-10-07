import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Profile() {
  const [user, setUser] = useState(null);
  const nav = useNavigate();
  useEffect(() => {
    const getData = localStorage.getItem("user");
    if (!getData) return;
    const convert = JSON.parse(getData);
    const userId = convert.id;

    axios
      .get(`http://localhost:5000/users/${userId}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.error(err));
  }, []);
  if (!user) return <p>Loading profile...</p>;
  const totalQuantity = user.cart.reduce((sum, item) => sum + item.quantity, 0);
  function handleLogOut() {
    localStorage.clear();
    nav("/");
  }
  return (
    <div className="container my-4">
      <h2 className="mb-4">👤 {user.username || "Guest"}</h2>
      <div className="card shadow p-3">
        <div className="card-body">
          <h4>{user.name}</h4>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Cart items:</strong> {user.cart.length}
          </p>
          <p>
            <strong>Total quantity:</strong> {totalQuantity}
          </p>
        </div>
      </div>
      <div className="mt-4">
        <h3>Your Cart Summary</h3>
        {user.cart.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <ul className="list-group">
            {user.cart.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between"
              >
                <span>Product ID: {item.productId}</span>
                <span>Qty: {item.quantity}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-4">
        <h3>📦 Your Past Orders</h3>
        {user.orders && user.orders.length > 0 ? (
          <div>
            {user.orders.map((order, idx) => (
              <div key={order.id || idx} className="card my-3 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">
                    Order Date: {order.date}
                  </h5>
                  <p>
                    <strong>Total:</strong> ₹{order.totalPrice}
                  </p>
                  <ul className="list-group">
                    {order.items.map((item, i) => (
                      <li
                        key={i}
                        className="list-group-item d-flex justify-content-between"
                      >
                        <span>{item.name || `Product ID: ${item.id}`}</span>
                        <span>
                          {item.quantity} × ₹{item.price} = ₹
                          {item.quantity * item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No past orders found.</p>
        )}
      </div>
      <div className="mt-4">
        <button className="btn btn-danger" onClick={handleLogOut}>
          Log out ←
        </button>
      </div>
    </div>
  );
}

export default Profile;
