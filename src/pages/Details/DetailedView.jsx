import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import './Details.css';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function DetailedView() {
  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1); 
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/allproduct/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
    axios.get("http://localhost:5000/allproduct")
      .then(res => setAllProducts(res.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-center my-5">Loading...</p>;
  if (!product) return <p className="text-center my-5">Product not found</p>;

  const related = allProducts.filter(
    item => item.category === product.category && item.id !== product.id
  );
  function handleCart() {
    let user=localStorage.getItem("user");
    let convert=JSON.parse(user)
    const userId =convert.id
    axios.get(`http://localhost:5000/users/${userId}`)
      .then(res => {
        const user = res.data;
        let updatedCart = [...user.cart];
        const existingItem = updatedCart.find(item => item.productId === product.id);

        if (existingItem) {
          existingItem.quantity += quantity;
        } else {
          updatedCart.push({ productId: product.id, quantity });
        }

        return axios.patch(`http://localhost:5000/users/${userId}`, { cart: updatedCart });
      })
      .then(() => { return toast.success("added to the cart", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });})
      .catch(err => console.error(err));
  }

  return (
    <div className="container my-3">
      <div className="row">
        <div className="col-md-6 text-center">
          <img
            src={product.image}
            alt={product.name}
            style={{ maxHeight: "350px", objectFit: "contain" }}
          />
        </div>
        <div className="col-md-6">
          <h2>{product.name}</h2>
          <p className="text-muted">Category: {product.category}</p>
          <h4 className="text-success">₹ {product.price}</h4>
          <p>{product.description}</p>
          <div className="d-flex align-items-center gap-2 mb-3">
            <button
              className="btn btn-outline-secondary"
              onClick={() => setQuantity(prev => (prev > 1 ? prev - 1 : 1))}
            >
              -
            </button>
            <span>{quantity}</span>
            <button
              className="btn btn-outline-secondary"
              onClick={() => setQuantity(prev => prev + 1)}
            >
              +
            </button>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-primary" onClick={handleCart}>
              Add to Cart
            </button>
            <button className="btn btn-success" onClick={() => navigate('/cart')}>
              Go to Cart
            </button>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <div className="mt-4">
          <h5>Related Products</h5>
          <div className="d-flex overflow-auto gap-3">
            {related.map(item => (
              <div
                key={item.id}
                className="card"
                style={{ minWidth: "200px", cursor: "pointer" }}
                onClick={() => navigate(`/details/${item.id}`)}
              >
                <img
                  src={item.image}
                  className="card-img-top"
                  alt={item.name}
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6 className="card-title">{item.name}</h6>
                  <p className="text-warning fw-bold">₹{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <ToastContainer />
    </div>
  );
}

export default DetailedView;
