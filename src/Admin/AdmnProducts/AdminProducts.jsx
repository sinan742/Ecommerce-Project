import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, Search, X, Package } from 'lucide-react';
import AdNavbar from '../../adminNavbar/AdNavbar';
import './AdminProducts.css'
import {toast} from 'react-toastify'




const ProductModal = ({ product, onClose, onSave }) => {
    const [formData, setFormData] = useState(
        product || {
            name: '',
            category: '',
            price: '',
            stock: '',
            description: '',
            imgUrl: ''
        }
        
    );

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.price || !formData.stock) {
            alert("Name, Price, and Stock are required fields.");
            return;
        }
        onSave(formData);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>{product ? 'Edit Product' : 'Add New Product'}</h2>
                    <button onClick={onClose}>Cancel</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-form-group">
                        <label>Product Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="modal-form-group">
                        <label>Category</label>
                        <input type="text" name="category" value={formData.category} onChange={handleChange} />
                    </div>
                    <div className="modal-form-group">
                        <label>Price (₹)</label>
                        <input type="number" name="price" value={formData.price} onChange={handleChange} required min="0" step="0.01" />
                    </div>
                    <div className="modal-form-group">
                        <label>Stock Quantity</label>
                        <input type="number" name="stock" value={formData.stock} onChange={handleChange} required min="0" />
                    </div>
                    <div className="modal-form-group">
                        <label>Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange}></textarea>
                    </div>
                    <div className="modal-form-group">
                        <label>Image URL</label>
                        <input type="text" name="imgUrl" value={formData.imgUrl} onChange={handleChange} />
                    </div>
                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="btn-cancel">Cancel</button>
                        <button type="submit" className="btn-save">Save Product</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default function AdminProducts() {
 const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [editingProduct, setEditingProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const API_URL = 'http://localhost:5000/products';

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await axios.get(API_URL);
            setProducts(response.data);
        } catch (err) {
            console.error("Error fetching products:", err);
            setError("Could not fetch product data. Is the server running?");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleOpenModal = (product = null) => {
        setEditingProduct(product);
        setIsModalOpen(true);

    };


    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingProduct(null);
    };

    const handleSaveProduct = async (productData) => {
        try {
            if (productData.id) {
                await axios.put(`${API_URL}/${productData.id}`, productData);
                toast.success("Product updated successfully!")
            } else {
                await axios.post(API_URL, productData);
                toast.success("Product added successfully!")
            }
            handleCloseModal();
            fetchProducts(); 
        } catch (err) {
            toast.error("Failed to save product.")
        }
    };

    const handleDeleteProduct = async (productId) => {
        if (window.confirm('Are you sure you want to permanently delete this product?')) {
            try {
                await axios.delete(`${API_URL}/${productId}`);
                setProducts(products.filter(p => p.id !== productId));
                toast.success("Product deleted successfully.")
            } catch (err) {
                toast.error("Failed to delete product.")
            }
        }
    };

    const filteredProducts = products.filter(product =>
        (product.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (product.category?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    if (loading) return <div style={{textAlign: 'center', padding: '2rem'}}>Loading products...</div>;
    if (error) return <div style={{textAlign: 'center', padding: '2rem', color: 'red'}}>{error}</div>;

    return (
        <>
            <AdNavbar/>

            {isModalOpen && <ProductModal product={editingProduct} onClose={handleCloseModal} onSave={handleSaveProduct} />}
            
            <div className="admin-products-container">
                <header className="page-header">
                    <h1 className="page-title">Product Management</h1>
                    <div className="header-actions">
                        <div className="search-container">
                             <Search className="search-icon" />
                             <input
                                type="text"
                                placeholder="Search by name or category..."
                                className="search-input"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button onClick={() => handleOpenModal()} className="add-product-btn">
                            <Plus /> Add Product
                        </button>
                    </div>
                </header>

                <div className="table-container">
                    <table className="product-table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th className="hide-on-mobile">Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th style={{textAlign: 'right'}}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.map(product => (
                                <tr key={product.id}>
                                    <td>
                                        <div className="product-info">
                                            <img 
                                                src={product.imgUrl || `https://placehold.co/50x50/EFEFEF/333?text=N/A`} 
                                                alt={product.name} 
                                                className="product-image" 
                                            />
                                            <div>
                                                <div className="product-name">{product.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="hide-on-mobile">{product.category || 'N/A'}</td>
                                    <td className="product-price">₹{parseFloat(product.price || 0).toFixed(2)}</td>
                                    <td className={`product-stock ${product.stock < 10 ? 'stock-low' : 'stock-ok'}`}>
                                        {product.stock}
                                    </td>
                                    <td>
                                        <div className="action-buttons">
                                            <button onClick={() => handleOpenModal(product)} className="action-btn-edit" title="Edit"><Edit /></button>
                                            <button onClick={() => handleDeleteProduct(product.id)} className="action-btn-delete" title="Delete"><Trash2 /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {filteredProducts.length === 0 && (
                        <div style={{textAlign: 'center', padding: '2rem', color: '#6b7280'}}>
                            No products found.
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
