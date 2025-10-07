import axios from "axios";
import React, { useEffect, useState } from "react";
import "./DashBoard.css";
import {BarChart,Bar,XAxis,YAxis,CartesianGrid,Tooltip,Legend,ResponsiveContainer} from "recharts";

function DashboardCharts() {
  const [users, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [revenue, setRevenue] = useState(0);
  const [salesData, setSalesData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/users").then((res) => {
      setUser(res.data);
    });

    axios.get("http://localhost:5000/AllOrders").then((res) => {
      setOrders(res.data);
      const totalRevenue = res.data.reduce(
        (sum, item) => sum + item.totalPrice,
        0
      );
      setRevenue(totalRevenue);
      const grouped = {};
      res.data.forEach((order) => {
        const date = new Date().toLocaleDateString(); 
        if (!grouped[date]) grouped[date] = { date, revenue: 0, orders: 0 };
        grouped[date].revenue += order.totalPrice;
        grouped[date].orders += 1;
      });
      setSalesData(Object.values(grouped));
    });
  }, []);

  if (!users) return <p>Loading....</p>;
  if (!orders) return <p>Loading...</p>;

  const totalUser = users.length;
  const blocked = users.filter((user) => user.status === "block");
  const recentOrders = [...orders].reverse();
  const recent = recentOrders.slice(0, 4);
  const recentItems = recent.flatMap((order) => order.items).reverse();

  return (
    <div className="con">
      <h2 style={{ textAlign: "center" }}>USER STATUS</h2>
      <div className="roots d-flex">
        <div className="total-user">
          <h3 className="user-count">Total User: {totalUser}</h3>
        </div>
        <div className="blocked-user">
          <h3 className="blocked-count">Blocked User: {blocked.length}</h3>
        </div>
        <div className="active-user">
          <h3 className="active-count">
            Active User: {totalUser - blocked.length}
          </h3>
        </div>
      </div>

      <h3 style={{ fontFamily: "sans-serif", textAlign: "center" }}>
        Recent Orders
      </h3>
      <div className="Top-movings">
        {recentItems.map((item) => (
          <div key={item.id} className="card product-card shadow-sm h-100">
            <img src={item.image} alt={item.name} className="card-img-top" />
            <div className="card-body text-center">
              <h6 className="card-title">{item.name}</h6>
              <p className="text-success fw-bold">₹{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="sales-details">
        <div className="toatl-orders">
          <p className="revenu">Total Orders: {orders.length}</p>
        </div>
        <div className="total-revenue">
          <p className="revenue">Total Revenue: ₹{revenue}</p>
        </div>
        <div className="total-profit">
          <p className="profit">Profit: ₹{(revenue / 9).toFixed(2)}</p>
        </div>
      </div>
      <h3 style={{ textAlign: "center", marginTop: "30px" }}>Sales Chart</h3>
      <div style={{ width: "80%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="revenue" fill="#82ca9d" name="Revenue (₹)" />
            <Bar dataKey="orders" fill="#8884d8" name="Orders" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default DashboardCharts;
