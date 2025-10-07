import axios from "axios";
import React, { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

function Whistlist() {
  let [products, setProducts] = useState([]);
  let [user,setUser]=useState(null)
  const data = localStorage.getItem("user");
  const conv = JSON.parse(data);
  const userId = conv.id;
  useEffect(() => {
    axios
      .get(`http://localhost:5000/allproduct`)
      .then((res) => setProducts(res.data))
      .catch((error) => alert("error to fetch data",error.message));
    axios.get(`http://localhost:5000/users/${userId}`).then((res)=>{
        setUser(res.data)
    })
  }, []);
  if(!user || products.legth==0){
    return (<h1>Loading....</h1>)
  }

  return <div>Whistlist</div>;
}

export default Whistlist;
