import { useContext,createContext,useState } from "react";
const WhistlistContext=createContext()
export const whishlistProvider=({children})=>{
    let [whishlist,setWhislist]=useState([])
    const addToWhishlist=(product)=>{
      setWhislist((prev)=>{
        if(!prev.find((item)=>item.id==product.id)){
           return [...prev,product+0]
        }})
    }
}