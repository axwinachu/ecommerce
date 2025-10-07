import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Newarrival.css" 
import { useNavigate } from "react-router-dom";
function NewArrivals() {
  let nav=useNavigate()
  const [items, setItems] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/newarrivals")
      .then((data) => setItems(data.data));
  }, []);

  if (!items) {
    return <p>..loading</p>;
  }
  function handleDisplay(id){
    nav(`/details/${id}`)
  }

  return (
    <div className="p-3" >
      <h5 className="mb-3">New Arrivals</h5>
      <div className="scroll-container d-flex">
        {items.map((item) => (
          <div
            key={item.id}
            className="card"
            style={{ minWidth: "200px", flex: "0 0 auto" }}
            onClick={()=>{handleDisplay(item.id)}}
          >
            <img
              src={item.image}
              className="card-img-top"
              alt={item.name}
              style={{ height: "180px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h6 className="card-title mb-1">{item.name}</h6>
              <p className="card-text text-warning fw-bold">₹{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NewArrivals;
