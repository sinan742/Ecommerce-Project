import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom'; 
import Navbar from '../Navbar Page/Navbar'
import './Details.css'
function Details() {
    const [product, setProduct] = useState(null); 
    const { id } = useParams(); 
    const userdata = localStorage.getItem('authToken');

    useEffect(() => {
        axios.get(`http://localhost:5000/products/${id}`)
            .then(res => {
                setProduct(res.data);
            })
            .catch(err => console.error("Error fetching product:", err));
    }, [id]); 

    const handleAddToCart = () => {
        if (!userdata) {
            alert('Please login to add items to your cart.');
            return;
        }

        if (!product) return;

        axios.get(`http://localhost:5000/carts?id=${product.id}`)
          .then((res) => {
            if (res.data.length > 0) {
              alert(`${product.name} is already in the cart`);
            } else {
              const cartItem = { ...product, quantity: 1 };
              axios.post('http://localhost:5000/carts', cartItem)
                .then(() => {
                    alert(`${product.name} has been added to your cart!`);
                })
                .catch(err => {
                    console.error("Error adding to cart:", err);
                    alert("Failed to add item to cart.");
                });
            }
          });
    };

    if (!product) {
        return <div>Loading product...</div>;
    }

    return (
        <div>
            <div className='outerdetails'>

            <div className='product-detail-container'>
                <div className='product-detail-image'>
                    <img className='dtlimg' src={product.imgUrl} alt={product.name} />
                </div>
                <div className='product-detail-info'>
                    <h1 className='product-title'>{product.name}</h1>
                    <p className='product-brand'>Brand: {product.brand}</p>
                    <p className='product-description'>{product.description}</p>
                    <h2 className='product-price'>{product.price}$</h2>
                   <div className='bt-add-cart'> <button onClick={handleAddToCart} className='add-to-cart-btn'>Add to Cart</button></div>
                </div>
            </div>
            </div>
        </div>
    );
}

export default Details
