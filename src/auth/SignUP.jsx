import axios from 'axios'
import React, { use, useState } from 'react'
import { useNavigate } from 'react-router-dom'
function SignUP() {
    let nav=useNavigate()
    let [name,setName]=useState("")
    let [email,setEmail]=useState('')
    let [password,setPassword]=useState('')
    let [error,setError]=useState(null)
function handleSubmit(e){
    e.preventDefault()
    let error={}
  if(name.trim()=="" ){
     error.name="enter a validte name"
  }
  
   if(email.trim()=="" ){
     error.email="enter a validte email"
  }
  if(! /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)){
     error.email="enter a corect format email"
  }
   if(password.trim()=="" ){
     error.password="enter a validte data"
  }
  if(password.length<4){
    error.password="minimum 4 characters"
  }
  setError(error)
  if(Object.keys(error).length==0){
    console.log("valid data")
     axios.post('http://localhost:5000/users',{
    username:name,
    email:email,
    password:password,
    status:"active",
    role:"user",
    wishlist:[],
    cart:[],
    orders:[]
  })
  nav('/login')
  }
 
  
}

  return (
    <><form onSubmit={handleSubmit} className='container my-5 shadow-none p-3 mb-5 bg-body-tertiary rounded' style={{maxWidth:"500px"}}>
  <div className="form-group ">
    <label htmlFor="exampleInputEmail1">Name</label>
    <input type="text" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" onChange={(e)=>{setName(e.target.value)}}/>
    {error && error.name}
  </div>
  <div className="form-group">
    <label htmlFor="exampleInputPassword1">Email</label>
    <input type="email" className="form-control" id="exampleInputPassword1" onChange={(e)=>{setEmail(e.target.value)}}/>
    {error && error.email}
  </div>
  <div className="form-group">
    <label htmlFor="exampleInputPassword1">Password</label>
    <input type="password" className="form-control" id="exampleInputPassword2" onChange={(e)=>{setPassword(e.target.value)}}/>
    {error && error.password}
    <br />
  </div>
  <button type="submit" className="btn btn-primary">Submit</button>
</form></>
  )
}

export default SignUP