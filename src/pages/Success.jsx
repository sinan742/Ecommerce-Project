import React from 'react'
import { GoVerified } from "react-icons/go";
import { useNavigate } from 'react-router-dom';
function Success() {
  const navigete=useNavigate()
  return (
    <div style={{display:'flex',justifyContent:'center',marginTop:'100px'}}>

    <div style={{color:'black',backgroundColor:'whitesmoke',width:'1000px',height:'400px',borderRadius:'10px'}}>
      <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>

      <h1 style={{fontSize:'80px'}}>Order Successfully <GoVerified style={{color:'green'}}/></h1> 
      </div>
      
    <div style={{display:'flex',justifyContent:'center'}}> <button onClick={(()=>{navigete('/')})}>Go to home</button></div>
    </div>
   
    </div>
  )
}

export default Success
