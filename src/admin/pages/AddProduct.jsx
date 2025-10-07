import React, { useState } from "react";
import {useNavigate} from 'react-router-dom'
import axios from "axios";
import './AddProduct.css'
function AddProduct() {
    let nav=useNavigate()
    let [product,setProduct]=useState({name:"",description:"",price:"",category:"",image:""})
    let [category,setCategory]=useState(["Shirt","Jeans","T-Shirt","Trouser","Jackets","Accessories"])
    console.log(product)
    async function handleSubmit(e){
        e.preventDefault()
       await axios.post('http://localhost:5000/allproduct',{...product})
        setProduct({name:"",description:"",price:"",category:"",image:"",status:true})
        nav('/productmanagement')
    }
  return (
    <form onSubmit={handleSubmit} className="forms"> 
      <input className="inp-1" placeholder="enter the porduct name " onChange={(e)=>{setProduct({...product,name:e.target.value})}} value={product.name}/>
      <input className="inp-2" placeholder="enter the porduct details" onChange={(e)=>{setProduct({...product,description:e.target.value})}} value={product.description} />
      <select className="select-1" onChange={(e)=>setProduct({...product,category:e.target.value})}>
        {
            category.map((cat)=>{return <option key={cat} value={cat}>{cat}</option>})
        }
      </select>
      <input className="inp-3" type="number" placeholder="Enter the Price " onChange={(e)=>{setProduct({...product,price:e.target.value})}} value={product.price} />
      <input className="input-4" type="text" placeholder="enter the image URL"onChange={(e)=>{setProduct({...product,image:e.target.value})}} value={product.image} />
      <button className="input-5" type="submit">ADD</button>
    </form>
  );
}

export default AddProduct;
