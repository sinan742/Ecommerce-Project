import React, { useState } from 'react'
import './Home.css'
import Navbar from '../Navbar Page/Navbar'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Footer from './Footer'

function Home() {
  const[product,setproduct]=useState([])
  axios.get('http://localhost:5000/products').then((res)=>setproduct(res.data.slice(0,3)))
  const navigate=useNavigate()
  return (
    <div className='home'>
        <div className='homecontent'>
          
            <div className='homediv'>
             
             <h1 className='htitle'>Score youre dreams...</h1>
             <div>

              check the quality Footballs

             </div>

            <div className='shopdiv'>

             <div className='shopnow' onClick={()=>{navigate('/products')}}>ShopNow</div>
             

            </div>
            

            </div>

            <div className='prhdiv'>
              {product.map((list)=>(
                <div className='prhmain'>
                  <img src={list.imgUrl} style={{width:'220px',borderRadius:'10px'}} alt="" />
                  <h3>{list.name}</h3>
                  <button onClick={(()=>{navigate('/Products')})}>View Products</button>
                </div>
              ))}
            </div>

            <div className='himgdiv'>
                <div className='img1'><img style={{width:'460px',borderRadius:'10px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz3vWzrbthRs8Q6KrcUBOD0B0DXDmAw7D0jw&s" alt="" /></div>
                <div className='img1'><img style={{width:'400px',borderRadius:'10px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOnu_nXi-g-UsuTxiLj3G5cnicdk9gdSu6bQ&s" alt="" /></div>
                <div className='img1'><img style={{width:'400px',borderRadius:'10px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLp-m5CvQgHMbiC9vg1eclpQpgx6va1ONrpQ&s" alt="" /></div>
            </div>
            


        </div>
        <Footer/>
    </div>
    
  )
}

export default Home
