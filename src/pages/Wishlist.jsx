import axios from 'axios'
import React, { useState } from 'react'
import {toast} from 'react-toastify'

function Wishlist() {
    const userdata=localStorage.getItem('authToken')

    const [wlist,setwlist]=useState([])

    axios.get('http://localhost:5000/whishlist')
    .then((res)=>setwlist(res.data))
    .catch(err=>console.error(err))

      const addtoCart = (product) => {
  axios.get(`http://localhost:5000/carts?id=${product.id}`)
    .then((res) => {
      if (res.data.length > 0) {
        const existingItem = res.data[0];
        axios.put(`http://localhost:5000/carts/${existingItem.id}`, {
          ...existingItem,
          quantity: existingItem.quantity + 1
        });
        toast.info(`${product.name} alredy added to cart`)
      } else {
        axios.post("http://localhost:5000/carts", { ...product, quantity: 1 });
        toast.success(`${product.name} added to cart`)
      }
    })
    .catch(err => console.error(err));
};

  const removeCart = (item) => {
        axios.delete(`http://localhost:5000/whishlist/${item.id}`)
            .then(() =>
                setcart(prev => prev.filter(p => item.id !== p.id)))
            .catch(err => console.error("Delete error:", err))
    }

  return (
    <div className='wlist'>
       {userdata?<div className='productw'>
        {wlist.map((product)=>(
              <div className='prdiv' key={product.id}>
                         <div className='imgdiv'>
           
                           <img src={product.imgUrl} alt="nofound" className='productimg' />
           
                         </div>
                         <div className='prname'>{product.name}</div>
                         <div>{product.description}</div>
                         <div className='pricediv'><div className='price'>{product.price}$</div></div>
                         <div className='bottom'>

                         <div className='btdiv' onClick={() => addtoCart(product)}><button className='wadd'>Add to Cart</button></div>
                         <div><button className='removebut' onClick={()=>removeCart(product)}>remove</button></div>
                         </div>
                       </div>
        ))}
       </div>:<h2 style={{color:'white'}}>please login</h2>}
    </div>
  )
}

export default Wishlist
