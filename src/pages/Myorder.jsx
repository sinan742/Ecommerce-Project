import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Navbar from '../Navbar Page/Navbar';

const formatCurrency = (amount) => {
    if (typeof amount !== 'number') {
        return '$0.00';
    }
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
};

function Myorder() {
  const user=localStorage.getItem('authToken')
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await axios.get('http://localhost:5000/orders');

                const ordersData = response.data.orders || response.data;

                if (Array.isArray(ordersData)) {
                    setOrders(ordersData);
                } else {
                    console.error("API did not return an array of orders:", ordersData);
                    setOrders([]); 
                }

            } catch (err) {
                console.error("Error fetching orders:", err);
                setError("Could not fetch order data. Is the server running?");
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []); 


    if (loading) {
        return <div className="status-message">Loading your orders...</div>;
    }

    if (error) {
        return <div className="status-message error-message">{error}</div>;
    }

    return (
        <>
            <style>{`
                .my-order-page {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                    color: #333;
                    background-color: #f8f9fa;
                    padding: 2rem;
                    max-width: 900px;
                    margin: 2rem auto;
                    border-radius: 12px;
                }
                .order-list-title {
                    text-align: center;
                    margin-bottom: 2rem;
                    color: #1a1a1a;
                }
                .order-container {
                    background-color: #ffffff;
                    border: 1px solid #e0e0e0;
                    border-radius: 8px;
                    padding: 1.5rem;
                    margin-bottom: 2rem;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
                }
                .order-header h2 {
                    margin-top: 0;
                    margin-bottom: 0.5rem;
                    font-size: 1.25rem;
                }
                .order-header p {
                    margin: 0;
                    color: #6c757d;
                }
                .item-container {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                    margin-top: 1.5rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid #f1f1f1;
                }
                .item-image {
                    width: 80px;
                    height: 80px;
                    object-fit: cover;
                    border-radius: 6px;
                }
                .item-details h4 { margin: 0 0 0.25rem; }
                .item-details p { margin: 0.2rem 0; color: #555; font-size: 0.9rem; }
                .totals-container {
                    text-align: right;
                    margin-top: 1.5rem;
                    padding-top: 1rem;
                    border-top: 1px solid #eee;
                }
                .totals-container strong { font-size: 1.1rem; }
                .status-message { text-align: center; font-size: 1.2rem; padding: 3rem; color: #6c757d; }
                .error-message { color: #d8000c; }
                .no-orders { text-align: center; padding: 3rem; }
            `}</style>

            {user?<div className="my-order-page">
                <h1 className="order-list-title">Your Order List</h1>

                {orders.length > 0 ? (
                    orders.map((order) => (
                        <div key={order.id} className="order-container">
                            <div className="order-header">
                                <h2>Order ID: #{order.id}</h2>
                                <p><strong>Status:</strong> {order.status}</p>
                            </div>
                            
                            {order.items.map((item) => (
                                <div key={item.id} className="item-container">
                                    <img src={item.imgUrl || 'https://placehold.co/80x80/EFEFEF/333?text=Img'} alt={item.name} className="item-image" />
                                    <div className="item-details">
                                        <h4>{item.name}</h4>
                                        <p><strong>Brand:</strong> {item.brand}</p>
                                        <p><strong>Price:</strong> {formatCurrency(item.price)}</p>
                                        <p><strong>Quantity:</strong> {item.quantity}</p>
                                    </div>
                                </div>
                            ))}

                            <div className="totals-container">
                                <p><strong>Total: {formatCurrency(order.totals.total)}</strong></p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="no-orders">
                        <h2>You have no orders yet.</h2>
                        <p>When you make a purchase, it will appear here.</p>
                    </div>
                )}
            </div>:<div style={{display:'flex',justifyContent:'center'}}><h1 style={{color:'white'}}>Please login</h1></div>}
        </>
    );
}

export default Myorder
