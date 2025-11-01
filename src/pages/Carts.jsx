import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Navbar from '../Navbar Page/Navbar'
import './Cart.css'
import { useNavigate } from 'react-router-dom'

function Carts() {

    const navigate=useNavigate()

    const [cart, setcart] = useState([])

    useEffect(() => {
        axios.get("http://localhost:5000/carts")
            .then((res) => {
                const cartWithQuantity = res.data.map(item => ({ ...item, quantity: 1 }));
                setcart(cartWithQuantity);
            })

            .catch((err) => console.error(err))
    }, [])

    const handleQuantityChange = (itemToUpdate, newQuantity) => {
        if (newQuantity < 1) return;

        setcart(prevCart =>
            prevCart.map(item =>
                item.id === itemToUpdate.id ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const removeCart = (item) => {
        axios.delete(`http://localhost:5000/carts/${item.id}`)
            .then(() =>
                setcart(prev => prev.filter(p => item.id !== p.id)))
            .catch(err => console.error("Delete error:", err))
    }
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => {
        const price = parseFloat(item.price) || 0;
        return sum + (price * item.quantity);
    }, 0);

    const userstore=localStorage.getItem('authToken')

    return (
        <div className='cart'>
            
            <div>
                <div className='empty'><h1 style={{color:'wheat'}}> {cart.length === 0 ? 'Cart is Empty' : ''}</h1></div>
               {userstore? <div className='cartmain'>

                    {cart.map((item) => {
                        return (
                            <div className='itemcartdiv'>

                                <div key={item.id} className='cartdiv'>
                                    <div className='crtimg'>
                                        <img src={item.imgUrl} alt="" className='itemimg' />
                                        <div className='crtname'>
                                            <span style={{ fontWeight: 'bold' }}>{item.name}</span> <br />
                                            <div className='crtdes'>{item.description}</div>
                                        </div>

                                    </div>
                                    <div className='quantity-controls'>
                                        <button onClick={() => handleQuantityChange(item, item.quantity - 1)} className='qbutt'>-</button>
                                        <input type="number" value={item.quantity} readOnly className='qbutt' />
                                        <button onClick={() => handleQuantityChange(item, item.quantity + 1)} className='qbutt'>+</button>
                                    </div>

                                    <div className='crtbutton'>
                                        <div className='item-price'>${(parseFloat(item.price) * item.quantity).toFixed(2)}</div>
                                        <button onClick={() => removeCart(item)} className='crtdlt'>remove</button>
                                    </div>


                                </div>

                            </div>
                        )
                    })}




                    
                </div>
                
                
                
                :<h1 style={{textAlign:'center',color:'white'}}>please login</h1>}

               {userstore? <div className='outersummary'>


                <div className='order-summary'>
                    <h2 className='summary-title'>Order Summary</h2>
                    <div className='summary-row'>
                        <span>Subtotal ({totalItems} items)</span>
                        <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className='summary-row'>
                        <span>Shipping</span>
                        <span>$5.00</span>
                    </div>
                    <hr className='summary-divider' />
                    <div className='summary-total'>
                        <span>Total</span>
                        <span>${(totalPrice + 50.00).toFixed(2)}</span>
                    </div>
                    <button className='checkout-button' onClick={()=>{navigate('/checkout')}}>Proceed to Checkout</button>
                </div>
                </div>:''}
            </div>

        </div>
    )
}

export default Carts
