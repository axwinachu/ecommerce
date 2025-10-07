import axios from "axios";
import React, { useEffect, useState } from "react";
import "./productmanagemant.css";
import { useNavigate } from "react-router-dom";

function ProductManagemant() {
  
  let [allProducts, setAllProducts] = useState([]);
  let [selected, setSelected] = useState("all");
  let [edit, setEdit] = useState(null);
  let nav=useNavigate()
  useEffect(() => {
    axios
      .get("http://localhost:5000/allproduct")
      .then((res) => setAllProducts(res.data))

  }, [handleDelete]);
  let filtered =
    selected == "all"
      ? allProducts
      : allProducts.filter((p) => p.category == selected);
  function handleEdit(id) {
    let Editingproduct = allProducts.find((product) => product.id == id);
    setEdit(Editingproduct);
  }
  async function handleSave() {
    await axios.patch(`http://localhost:5000/allproduct/${edit.id}`, {
      name: edit.name,
      price: edit.price,
    });
    axios.get(`http://localhost:5000/allproduct`).then((data) => {
      setAllProducts(data.data);
    });
    setEdit(null);
  }
  function handleCancel() {
    setEdit(null);
  }
  async function handleDelete(id,nStatus) {
    await axios.patch(`http://localhost:5000/allproduct/${id}`, {
      status:!nStatus
    });
  }
  function handleAdd(){
    nav('/addProduct')
  }
  return (
    <div>
      <div className="select-category">
        <h1 style={{textAlign:"center"}}>Product Managemant</h1>
        <select value={selected} onChange={(e) => setSelected(e.target.value)}>
          <option value="all">All</option>
          <option value="Shirts">Shirts</option>
          <option value="Jeans">Jeans</option>
          <option value="T-Shirts">T-Shirts</option>
          <option value="Trousers">Trousers</option>
          <option value="Jackets">Jackets</option>
          <option value="Accessories">Accessories</option>
        </select>
      
      </div>
      
      {edit && (
        <div className="edit-form">
          <ul>
            <li>
              <img className="edit-image" src={edit.image} alt="" />
            </li>
            <li>
              {" "}
              <input
                type="text"
                value={edit.name}
                onChange={(e) => setEdit({ ...edit, name: e.target.value })}
              />
            </li>
            <li>
              <input
                type="text"
                value={edit.price}
                onChange={(e) => setEdit({ ...edit, price: e.target.value })}
              />
            </li>
            <li>
              <button onClick={handleSave}>save</button>
            </li>
            <li>
              <button onClick={handleCancel}>cancel</button>
            </li>
          </ul>
        </div>
      )}
      <div className="product-listing">
        {filtered &&
          filtered.map((product) => (
            <div key={product.id} className="list-container">
              <ul>
                <li>
                  <img
                    className="icon"
                    src={product.image}
                    alt={product.name}
                  />
                </li>
                <li>
                  <h6>{product.name}</h6>
                </li>
                <li>
                  <h6>₹{product.price}</h6>
                </li>
                <li>
                  <button
                    onClick={() => {
                      handleEdit(product.id);
                    }}
                  >
                    edit
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      handleDelete(product.id,product.status);
                    }}
                  >
                    {product.status?"decative":"active"}
                  </button>
                </li>
              </ul>
            </div>
          ))}
      </div>
    </div>
  );
}

export default ProductManagemant;

