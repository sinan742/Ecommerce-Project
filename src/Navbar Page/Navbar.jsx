import React, { useEffect, useState } from 'react'
import './Navbar.css'
import { NavLink, useNavigate } from 'react-router-dom'
import { FaHeart } from "react-icons/fa6";
import { FaCartShopping } from "react-icons/fa6";
import { IoPersonCircleOutline } from "react-icons/io5";
import axios from 'axios';

function Navbar({ cart,wlength}) {
  const userlog=localStorage.getItem('name')
  const user=localStorage.getItem('authToken')
  const navigate=useNavigate()

  const [carts,setcart]= useState('')
  const [wlist,setwlist] = useState('')

  useEffect(()=>{
   if(user){
      axios.get('http://localhost:5000/carts').then((res)=>setcart(res.data))
      axios.get('http://localhost:5000/whishlist').then((res)=>setwlist(res.data))
      
   }
    
     
  },[])
  
  return (
    <div>
      <div className='navapp'>

        <div className='appname'>Beyond The Pitch</div>

        <div className='content'>

          <div> <NavLink to="/" style={{ textDecoration: 'none', color: 'white' }}>Home</NavLink></div>
          <div><NavLink to="/Products" style={{ textDecoration: 'none', color: 'white' }}>Products</NavLink></div>
          <div><NavLink to="/orders" style={{ textDecoration: 'none', color: 'white' }}>My Order</NavLink></div>
          <div><NavLink to="/about" style={{ textDecoration: 'none', color: 'white' }}>About</NavLink></div>

        </div>

        <div className='contentsec'>

          <div className='wiconlist'>
            <NavLink style={{ textDecoration: 'none', color: 'white' }} to='/wlist'> <FaHeart style={{ fontSize: '23px' }} /> </NavLink><span>{wlist.length< 1 ?'':wlist.length}</span>
          </div>
          <div className='cartlink'>
         <NavLink style={{ textDecoration: 'none', color: 'white' }} to='/carts'><FaCartShopping style={{ fontSize: '23px' }} /> </NavLink> <span>{carts.length < 1 ?'':carts.length}</span>
          </div>
          <div className='loginicon'>
            <NavLink style={{ textDecoration: 'none', color: 'white' }} to='/profile'><IoPersonCircleOutline style={{ fontSize: '30px' }} /></NavLink>

          </div>
          </div>
          <div>
            {userlog?<h5>welcome {userlog}</h5>:<h3 onClick={()=>{navigate('/login')}}>login</h3>}

          </div>

        

        </div>


      </div>
    
  )
}

export default Navbar
