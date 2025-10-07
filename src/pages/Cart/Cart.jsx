import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Cart() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const data = localStorage.getItem("user");
  const conv = JSON.parse(data);
  const userId = conv.id;
  const nav = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:5000/users/${userId}`)
      .then((res) => setUser(res.data));
    axios
      .get("http://localhost:5000/allproduct")
      .then((res) => setProducts(res.data));
  }, []);

  if (!user || products.length === 0) {
    return <p>Loading...</p>;
  }

  const cartItems = (user?.cart || [])
  .map((cartItem) => {
    const product = products.find((p) => p.id === cartItem.productId);
    return product ? { ...product, quantity: cartItem.quantity } : null;
  })
  .filter(Boolean);


  if (cartItems.length === 0) {
    return (
      <>
        <h3 style={{textAlign:"center",marginTop:"50px"}}>No items found</h3>
        <div style={{display:"flex",justifyContent:"center",height:"300px",alignItems:"center"}}>
          <Button
          variant="contained"
          color="primary"
          onClick={() => nav("/shop")}
        >
          Shop Now
        </Button>

        </div>
        
      </>
    );
  }

  const updateQuantity = (productId, newQty) => {
    if (newQty < 1) return;
    const updatedCart = user.cart.map((item) =>
      item.productId === productId ? { ...item, quantity: newQty } : item
    );
    axios
      .patch(`http://localhost:5000/users/${userId}`, { cart: updatedCart })
      .then((res) => setUser(res.data))
      .catch((err) => console.error(err));
  };

  const removeFromCart = (productId) => {
    const updatedCart = user.cart.filter(
      (item) => item.productId !== productId
    );
    axios
      .patch(`http://localhost:5000/users/${userId}`, { cart: updatedCart })
      .then((res) => setUser(res.data))
      .catch((err) => console.error(err));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const total = subtotal;

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      return alert("Cart is empty");
    }

    const newOrder = {
      id: Date.now().toString(),
      items: cartItems,
      totalPrice: total,
      date: new Date().toLocaleString(),
    };

    try {
      await axios.post("http://localhost:5000/AllOrders", {userId:userId,...newOrder,});
      const updatedOrders = [...(user.orders || []), newOrder];
      const updatedUser = { ...user, cart: [], orders: updatedOrders };
      await axios.patch(`http://localhost:5000/users/${userId}`, {
        cart: [],
        orders: updatedOrders,
      });
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      nav("/order");
    } catch (err) {
      console.error(err);
      alert("errror");
    }
  };

  return (
    <div className="container my-4">
      <h2 style={{ textAlign: "center" }}>Your Cart</h2>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="center">Quantity</TableCell>
              <TableCell align="right">Subtotal</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cartItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "cover",
                      marginRight: "10px",
                    }}
                  />
                  {item.name}
                </TableCell>
                <TableCell align="right">₹{item.price}</TableCell>
                <TableCell align="center">
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </Button>
                  <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </Button>
                </TableCell>
                <TableCell align="right">
                  ₹{(item.price * item.quantity)}
                </TableCell>
                <TableCell align="center">
                  <Button
                    size="small"
                    variant="contained"
                    color="error"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <div className="mt-3 text-center">
        <h3>Total: ₹{total}</h3>
        <Button variant="contained" color="primary" onClick={handlePlaceOrder}>
          Place Order
        </Button>
      </div>
      <ToastContainer />
    </div>
  );
}

export default Cart;
