import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './Products.css'
import { FaHeart } from "react-icons/fa6";
import { NavLink,Link } from 'react-router-dom';
import {toast} from 'react-toastify'




function Products() {
  const userdata=localStorage.getItem('authToken')
  const [products, setproducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('default');
  const [selectedBrand, setSelectedBrand] = useState('all');

  const [wadd,setwadd]= useState([])

  const [brands, setBrands] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:5000/products")
      .then((res) => {
        setproducts(res.data);
        const uniqueBrands = [...new Set(res.data.map(item => item.brand))];
        setBrands(uniqueBrands);
      })
      .catch(err => console.error(err));
  }, []);
  useEffect(() => {
    let processedProducts = [...products];

    if (selectedBrand !== 'all') {
      processedProducts = processedProducts.filter(product => product.brand === selectedBrand);
    }

    if (searchTerm) {
      processedProducts = processedProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    switch (sortOption) {
      case 'price-asc':
        processedProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        processedProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        processedProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    setFilteredProducts(processedProducts);
  }, [products, searchTerm, sortOption, selectedBrand]);

  
  const addtoCart = (product) => {
  if(userdata){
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
        axios.post("http://localhost:5000/carts", { ...product, quantity: +1 });
        toast.success(`${product.name} added to cart`)
      }
      
    })
    .catch(err => console.error(err));
  }else{
    toast.warning('please login')
  }
};
  const addtoWlist = (product) => {
    if(userdata){
      axios.get(`http://localhost:5000/whishlist?id=${product.id}`)
    .then((res) => {
      if (res.data.length > 0) {
        const existingItem = res.data[0];
        axios.put(`http://localhost:5000/whishlist/${existingItem.id}`, {
          ...existingItem,
          quantity: existingItem.quantity + 1
        });
        alert(`${product.name} alredy added to whishlist`);
      } else {
        axios.post("http://localhost:5000/whishlist", { ...product, quantity: +1 });
        alert(`${product.name} added to wishlist`);
      }
      
    })
    .catch(err => console.error(err));
  }else{
    toast.warning('please login')
  }
  }

  axios.get('http://localhost:5000/whishlist').then(res=>setwadd(res.data))


  return (
    <div className='productsbox'>
      <div className='controlbox'>

        <div className='controls-container'>
          <input
            type="text"
            placeholder="Search by name..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select className="filter-select" value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
            <option value="default">Sort By</option>
            <option value="price-asc">Price: Low to High </option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A-Z</option>
          </select>

          <select className="filter-select" value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
            <option value="all">All Brands</option>
            {brands.map(brand => (

              <option key={brand} value={brand}>{brand}</option>



            ))}
          </select>
        </div>
      </div>

      <div className='headdiv'>
        < h1 className='phead'>Products</h1>
      </div>
      <div className='product'>


        {filteredProducts.map((product) => {
          return (

            <div className='prdiv' key={product.id}>
              <div className='imgdiv'>

                <img src={product.imgUrl} alt="nofound" className='productimg' />
               <div className='wicon'> <FaHeart className='wicon' style={wadd.id==product.id?{color:'red'}:{color:'black'}}  onClick={(e) => addtoWlist(product)} /></div>

              </div>
              <div className='prname'>{product.name}</div>
              <div>{product.description}</div>
              <div className='pricediv'><div className='price'>{product.price}$</div></div>
              <div className='btdiv' onClick={() => addtoCart(product)}><button className='prbutton'>Add to Cart</button></div>
                <Link to={`/product/${product.id}`} style={{textDecoration:'none'}}>
                   <div className='viewdiv'> <button className='view-button'>View Details</button></div>
                </Link>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Products
