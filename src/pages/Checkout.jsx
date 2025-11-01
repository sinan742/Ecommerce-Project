import axios from 'axios'
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';  
import './Checkout.css';
import Navbar from '../Navbar Page/Navbar';

function Checkout() {
     const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const [totals, setTotals] = useState({ subtotal: 0, shipping: 50, total: 0 });
    const [isLoading, setIsLoading] = useState(false); 

    
    useEffect(() => {
        axios.get("http://localhost:5000/carts")
            .then((res) => {
                setCartItems(res.data);
                const subtotal = res.data.reduce((sum, item) => sum + (parseFloat(item.price) * (item.quantity || 1)), 0);
                const shipping = 50.00; 
                setTotals({
                    subtotal: subtotal,
                    shipping: shipping,
                    total: subtotal + shipping
                });
            })
            .catch((err) => console.error("error ", err));
    }, []);

    const handleBuyNow = () => {
        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        setIsLoading(true); 

        const orderDetails = {
            items: cartItems,
            totals: totals,
            orderDate: new Date().toISOString(),
            status: 'Processing'
        };

        axios.post('http://localhost:5000/orders', orderDetails)
            .then(response => {
                console.log('added to order', response.data);

                const deleteRequests = cartItems.map(item =>
                    axios.delete(`http://localhost:5000/carts/${item.id}`)
                );

                return Promise.all(deleteRequests);
            })
            .then(() => {
                console.log("clear cart");
                
                navigate('/success');
            })
            .catch(error => {
                console.error("failed order", error);
                alert("order failed");
            })
            .finally(() => {
                setIsLoading(false); 
            });
    };
    
  return (
    <div className='maincheckout'>
        <div>
            <Navbar/>
            <div className='order-outer'>

            <div className="order-container">
                <h2>Confirm Your Order</h2>
                <div className="order-summary">
                    <h3>Order Summary</h3>
                    {cartItems.length > 0 ? (
                        cartItems.map(item => (
                            <div className="summary-item" key={item.id}>
                                <span>{item.name} (x{item.quantity || 1})</span>
                                <span>${(parseFloat(item.price) * (item.quantity || 1)).toFixed(2)}</span>
                            </div>
                        ))
                    ) : (
                        <p>Your cart is empty.</p>
                    )}
                    <hr />
                    <div className="summary-total">
                        <span>Subtotal</span>
                        <span>₹{totals.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-total">
                        <span>Shipping</span>
                        <span>₹{totals.shipping.toFixed(2)}</span>
                    </div>
                    <hr />
                    <div className="summary-total final-total">
                        <strong>Total</strong>
                        <strong>₹{totals.total.toFixed(2)}</strong>
                    </div>
                    <div className='buy-now-btn-div'>
                         <button 
                    className="buy-now-btn" 
                    onClick={handleBuyNow} 
                    disabled={isLoading || cartItems.length === 0}
                    >
                    {isLoading ? 'Processing...' : 'Buy Now'}
                </button>
                    </div>
                </div>
               
            </div>
        </div>
        </div>
    </div>
  )
}

export default Checkout
