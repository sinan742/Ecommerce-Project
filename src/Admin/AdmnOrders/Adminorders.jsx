import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, X, Eye, Trash2 } from 'lucide-react';
import './Adminorders.css'
import AdNavbar from '../../adminNavbar/AdNavbar';
import {toast} from 'react-toastify'




const OrderDetailsModal = ({ order, onClose }) => {
    if (!order) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2 className="page-title">Order #{order.id}</h2>
                    <button onClick={onClose}>Cancel</button>
                </div>

                <div>
                    <h3 className="modal-section-title">Order Summary</h3>
                    <div className="order-details-grid">
                        <div className="detail-item"><strong>Order Date:</strong> <span>{new Date(order.orderDate).toLocaleDateString()}</span></div>
                        <div className="detail-item"><strong>Status:</strong> <span>{order.status}</span></div>
                    </div>

                    <h3 className="modal-section-title">Items Ordered ({order.items.length})</h3>
                    <div>
                        {order.items.map(item => (
                            <div key={item.id} className="ordered-item">
                                <span>{item.name} (x{item.quantity})</span>
                                <strong>₹{(item.price * item.quantity).toFixed(2)}</strong>
                            </div>
                        ))}
                    </div>

                    <div className="totals-summary">
                        <div className="total-row"><span>Subtotal</span> <span>₹{order.totals.subtotal.toFixed(2)}</span></div>
                        <div className="total-row"><span>Shipping</span> <span>₹{order.totals.shipping.toFixed(2)}</span></div>
                        <div className="total-row final-total"><span>Total</span> <span>₹{order.totals.total.toFixed(2)}</span></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

function Adminorders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const API_URL = 'http://localhost:5000/orders';

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const response = await axios.get(API_URL);
            setOrders(response.data);
        } catch (err) {
            console.error("Error fetching orders:", err);
            setError("Could not fetch order data. Is the server running?");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleOpenModal = (order) => {
        setSelectedOrder(order);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedOrder(null);
    };

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            const response = await axios.patch(`${API_URL}/${orderId}`, { status: newStatus });
            setOrders(orders.map(o => (o.id === orderId ? response.data : o)));
            toast.success(`Order #${orderId} status updated to ${newStatus}.`)
        } catch (err) {
            toast.error("`Failed to update status for order #${orderId}.`")
        }
    };

    const handleDeleteOrder = async (orderId) => {
        if (window.confirm(`Are you sure you want to permanently delete order #${orderId}?`)) {
            try {
                await axios.delete(`${API_URL}/${orderId}`);
                setOrders(orders.filter(o => o.id !== orderId));
                toast.info(`Order #${orderId} has been deleted.`)
            } catch (err) {
                toast.error(`Failed to delete order #${orderId}.`)
            }
        }
    };

    const filteredOrders = orders.filter(order =>
        (order.id?.toString() || '').includes(searchTerm.toLowerCase())
    );

    if (loading) return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading orders...</div>;
    if (error) return <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>{error}</div>;

    return (
        <>
        <AdNavbar/>
            {isModalOpen && <OrderDetailsModal order={selectedOrder} onClose={handleCloseModal} />}

            <div className="admin-orders-container">
                <header className="page-header">
                    <h1 className="page-title">Order Management</h1>
                    <div className="search-container">
                        <Search className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search by Order ID..."
                            className="search-input"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </header>

                <div className="table-container">
                    <table className="order-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th className="hide-on-mobile">Date</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.reverse().map(order => (
                                <tr key={order.id}>
                                    <td><span className="order-id">#{order.id}</span></td>
                                    <td className="hide-on-mobile">{new Date(order.orderDate).toLocaleDateString()}</td>
                                    <td>₹{order.totals.total.toFixed(2)}</td>
                                    <td>
                                        <select
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                            className={`status-select status-${order.status}`}
                                        >
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                    <td>
                                        <div className="action-buttons">
                                            <button onClick={() => handleOpenModal(order)} className="action-btn-view" title="View Details"><Eye /></button>
                                            <button onClick={() => handleDeleteOrder(order.id)} className="action-btn-delete" title="Delete Order"><Trash2 /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredOrders.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                            No orders found.
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default Adminorders
