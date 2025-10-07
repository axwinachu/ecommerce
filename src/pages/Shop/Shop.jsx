import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Shop.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Shop() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const navigate = useNavigate();
  useEffect(() => {
    axios.get("http://localhost:5000/allproduct").then((res) => {
      setProducts(res.data);
      setFiltered(res.data);
      const uniqueCats = ["All", ...new Set(res.data.map((p) => p.category))];
      setCategories(uniqueCats);
    });
  }, []);
  useEffect(() => {
    let data = [...products];

    if (search.trim() !== "") {
      data = data.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (selectedCategory !== "All") {
      data = data.filter((item) => item.category === selectedCategory);
    }

    data = data.filter(
      (item) => item.price >= priceRange[0] && item.price <= priceRange[1]
    );

    if (sortOrder === "lowToHigh") {
      data.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "highToLow") {
      data.sort((a, b) => b.price - a.price);
    }

    setFiltered(data);
  }, [search, selectedCategory, sortOrder, priceRange, products]);

  function handleCart(productId) {
    let users = localStorage.getItem("user");

    if (!users) {
      toast.error("Please login to add items to cart");
      navigate("/login");
      return;
    }

    let converted = JSON.parse(users);
    let userId = converted.id;

    axios.get(`http://localhost:5000/users/${userId}`).then((res) => {
      const user = res.data;
      const cart = user.cart || []; 

      const existingItem = cart.find((item) => item.productId === productId);

      let updatedCart;
      if (existingItem) {
        updatedCart = cart.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedCart = [...cart, { productId, quantity: 1 }];
      }

      axios
        .patch(`http://localhost:5000/users/${userId}`, { cart: updatedCart })
        .then((res) => {
          localStorage.setItem("user", JSON.stringify(res.data));
          toast.success("Added to Cart", {
            position: "top-right",
            autoClose: 3000,
          });
        })
        .catch((err) => {
          console.error("Cart update failed:", err);
          toast.error("Failed to update cart");
        });
    });
  }

  return (
    <div className="container my-4 shop-page">
      <h2 className="text-center mb-4">🛍 Shop Products</h2>
      <div className="filters p-3 mb-4 shadow-sm rounded bg-light">
        <div className="row g-3 align-items-center">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <select
              className="form-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((cat, i) => (
                <option key={i} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <select
              className="form-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="">Sort by</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label">
              Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
            </label>
            <input
              type="range"
              min="0"
              max="5000"
              step="100"
              value={priceRange[1]}
              className="form-range"
              onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
            />
          </div>
        </div>
      </div>
      <div className="row g-4">
        {filtered.length > 0 ? (
          filtered.map((item) => (item.status?
            <div key={item.id} className="col-md-3 col-sm-6" style={{position:"relative"}}>
              
              <div className="card product-card shadow-sm h-100" style={{position:"relative"}}>
                <span style={{ position: "absolute", right: "5px",top:"0", cursor: "pointer", fontSize: "20px" }}>❤️</span>
                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top"
                  style={{ height: "220px", objectFit: "cover" }}
                  onClick={() => navigate(`/details/${item.id}`)}
                />
                <div className="card-body text-center">
                  <h6 className="card-title">{item.name}</h6>
                  <p className="text-success fw-bold">₹{item.price}</p>
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => handleCart(item.id)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
         :"" ))
        ) : (
          <p className="text-center">No products found 😢</p>
        )}
      </div>

      <ToastContainer />
    </div>
  );
}

export default Shop;
