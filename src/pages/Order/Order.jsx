import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

export default function OrderSummary() {
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  (function () {
    toast.info("Order place sucessfully", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  })();

  useEffect(() => {
    const data = localStorage.getItem("user");
    if (!data) return;
    const userId = JSON.parse(data).id;

    axios.get(`http://localhost:5000/users/${userId}`).then((res) => {
      const userData = res.data;
      setUser(userData);
      const cartData = userData.cart || [];
      axios.get("http://localhost:5000/allproduct").then((res) => {
        const allProducts = res.data;
        const items = cartData.map((c) => {
          const product = allProducts.find((p) => p.id === c.productId);
          return product ? { ...product, quantity: c.quantity } : null;
        });
        setCartItems(items.filter(Boolean));
      });
    });
  }, []);

  if (!user)
    return <Typography>Please log in to view your order summary.</Typography>;

  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) return alert("Cart is empty!");

    const newOrder = {
      id: Date.now().toString(),
      items: cartItems,
      totalPrice,
      date: new Date().toLocaleString(),
    };

    try {
      const updatedOrders = [...(user.orders || []), newOrder];
      await axios.patch(`http://localhost:5000/users/${user.id}`, {
        cart: [],
        orders: updatedOrders,
      });
      const updatedUser = { ...user, cart: [], orders: updatedOrders };
      setUser(updatedUser);
      setCartItems([]);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setOrderPlaced(true);
      setTimeout(() => setOrderPlaced(false), 3000);
    } catch (err) {
      console.error(err);
      alert("error");
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Order Summary
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6">User Details</Typography>
        <Typography>Name: {user.username}</Typography>
        <Typography>Email: {user.email}</Typography>
      </Box>
      {cartItems.length > 0 && (
        <TableContainer component={Paper} sx={{ mb: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell align="right">Price</TableCell>
                <TableCell align="right">Quantity</TableCell>
                <TableCell align="right">Subtotal</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {cartItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: 60, height: 60, objectFit: "cover" }}
                      />
                      <span>{item.name}</span>
                    </Box>
                  </TableCell>
                  <TableCell align="right">₹{item.price}</TableCell>
                  <TableCell align="right">{item.quantity}</TableCell>
                  <TableCell align="right">
                    ₹{item.price * item.quantity}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell rowSpan={2} />
                <TableCell colSpan={2}>Total Quantity</TableCell>
                <TableCell align="right">{totalQty}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell colSpan={2}>Total Price</TableCell>
                <TableCell align="right">₹{totalPrice}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      )}
      {cartItems.length > 0 && (
        <Box textAlign="center" sx={{ mb: 5 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handlePlaceOrder}
          >
            Place Order
          </Button>
        </Box>
      )}
      {user.orders && user.orders.length > 0 && (
        <>
          <Typography variant="h5" gutterBottom>
            Past Orders
          </Typography>
          {user.orders.map((order) => (
            <TableContainer component={Paper} sx={{ mb: 3 }} key={order.id}>
              <Typography sx={{ p: 2 }}>
                Order Date: {order.date} | Total: ₹{order.totalPrice}
              </Typography>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Product</TableCell>
                    <TableCell align="right">Price</TableCell>
                    <TableCell align="right">Quantity</TableCell>
                    <TableCell align="right">Subtotal</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {order.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.name}</TableCell>
                      <TableCell align="right">₹{item.price}</TableCell>
                      <TableCell align="right">{item.quantity}</TableCell>
                      <TableCell align="right">
                        ₹{item.price * item.quantity}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ))}
        </>
      )}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{ marginTop: 20, textAlign: "center", position: "relative" }}
      >
        <AnimatePresence>
          {orderPlaced && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                position: "absolute",
                top: -50,
                left: "50%",
                transform: "translateX(-50%)",
                color: "green",
              }}
            >
              <CheckCircleOutlineIcon sx={{ fontSize: 50 }} />
              <Typography>Order Placed!</Typography>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      <ToastContainer/>
    </Box>
  );
}
