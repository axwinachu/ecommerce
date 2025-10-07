import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Offers.css";
import { Navigate, useNavigate } from "react-router-dom";

function Offers() {
  const [items, setItems] = useState(null);
  let nav=useNavigate()
  useEffect(() => {
    axios
      .get("http://localhost:5000/offers") 
      .then((data) => setItems(data.data));
  }, []);

  if (!items) {
    return <p>..loading</p>;
  }
 function handleDisplay(id){
    nav(`/details/${id}`)
  }
  return (
    <div className="p-3">
      <h5 className="mb-3">Special Offers</h5>
      <div className="scroll-container d-flex">
        {items.map((item) => (
          <div
            key={item.id}
            className="card position-relative"
            style={{ minWidth: "220px", flex: "0 0 auto" }}
            onClick={()=>{handleDisplay(item.id)}}
          >
 
            <span className="badge bg-danger position-absolute top-0 end-0 m-2">
              {item.discount} OFF
            </span>

            <img
              src={item.image}
              className="card-img-top"
              alt={item.name}
              style={{ height: "180px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h6 className="card-title mb-1">{item.name}</h6>
              <p className="card-text mb-1 text-muted text-decoration-line-through">
                ₹{item.originalPrice}
              </p>
              <p className="card-text text-success fw-bold">
                ₹{item.offerPrice}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Offers;
