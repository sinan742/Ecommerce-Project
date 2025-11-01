import axios from 'axios'
import React, { useState,useEffect } from 'react'
import { FaUsers, FaShoppingCart, FaDollarSign } from "react-icons/fa";
import AdNavbar from '../../adminNavbar/AdNavbar';

function StatCard({ title, value, icon, color }) {
  return (
    <div style={{
      background: "white",
      padding: "20px",
      borderRadius: "10px",
      margin: "10px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      borderTop: `4px solid ${color}`
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h3 style={{ color: "gray" }}>{title}</h3>
          <p style={{ fontSize: "22px", fontWeight: "bold" }}>{value}</p>
        </div>
        <div style={{ color: "gray" }}>{icon}</div>
      </div>
    </div>
  );
}

export default function Dashbord() {
    const [users, setUsers] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true); 
    const [error, setError] = useState(null); 

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersResponse, ordersResponse] = await Promise.all([
                    axios.get('http://localhost:5000/users'),
                    axios.get('http://localhost:5000/orders')
                ]);

                setUsers(usersResponse.data);
                setOrders(ordersResponse.data);

            } catch (err) {
                console.error("data fecthing error:", err);
                setError("");
            } finally {
                setLoading(false); 
            }
        };

        fetchData();
    }, []); 

    if (loading) {
        return <div ><div >Loading...</div></div>;
    }

    if (error) {
        return <div ><div >{error}</div></div>;
    }
    
    const totalRevenue = orders.reduce((sum, order) => sum + order.totals.total, 0);

    return (
        <div >
            <AdNavbar/>
            <h1 style={{color:'whitesmoke'}}>Dashboard</h1>

            <div >
                <StatCard 
                    title="Total Users" 
                    value={users.length} 
                    icon={<FaUsers size={28} />} 
                    color="blue" 
                />
                <StatCard 
                    title="Total Orders" 
                    value={orders.length} 
                    icon={<FaShoppingCart size={28} />} 
                    color="green" 
                />
                 <StatCard 
                    title="Total Income" 
                    value={` ${totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                    icon={<FaDollarSign size={28} />} 
                    color="blue" 
                />
            </div>

        </div>
    );
}
