import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search } from 'lucide-react';
import './Userse.css'
import AdNavbar from '../../adminNavbar/AdNavbar';
import {toast} from 'react-toastify'



function Userse() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchTerm, setSearchTerm] = useState('');

    const API_URL = 'http://localhost:5000/users';

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get(API_URL);
                setUsers(response.data);
            } catch (err) {
                console.error("Error fetching users:", err);
                setError("Could not fetch user data. Is the server running?");
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []); 

    const handleStatusChange = async (userId, newStatus) => {
        try {
            const response = await axios.patch(`${API_URL}/${userId}`, {
                status: newStatus 
            });

            setUsers(users.map(user => 
                user.id === userId ? response.data : user
            ));
            toast.success(`User status has been updated to ${newStatus}.`);

        } catch (err) {
            console.error("Error updating user status:", err);
            toast.error("Failed to update user status. Please try again.");
        }
    };

    const filteredUsers = users.filter(user =>
        (user.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (user.email?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className="loading-text">Loading users...</div>;
    }

    if (error) {
        return <div className="error-text">{error}</div>;
    }

    return (
        <>
        <AdNavbar/>
            <div className="admin-users-page">
                <h1 className="page-title">User Management</h1>

                <div className="search-container">
                    <div className="search-wrapper">
                        <Search className="search-icon" size={20} />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            className="search-input"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {filteredUsers.length > 0 ? (
                    <div className="users-container">
                        {filteredUsers.map((user) => (
                            <div key={user.id} className="user-card">
                                <h3>{user.name}</h3>
                                <p>{user.email}</p>
                                <div>
                                    <select 
                                        value={user.status || 'Active'} 
                                        onChange={(e) => handleStatusChange(user.id, e.target.value)}
                                        className={`status-select status-select-${user.status || 'Active'}`}
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Blocked">Block</option>
                                    </select>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="no-results-text">
                        No users found matching your search.
                    </div>
                )}
            </div>
        </>
    );

  
}

export default Userse
