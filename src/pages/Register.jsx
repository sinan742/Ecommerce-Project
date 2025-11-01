import React, { useState } from 'react'
import axios from 'axios'
import './Register.css'
import { useNavigate } from 'react-router-dom';
import './Login.css'

export default function Register() {

 let navigate=useNavigate()



  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    status:''
  });

  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.name) tempErrors.name = 'Name is required.';
    if (!formData.email) {
      tempErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is not valid.';
    }
    if (!formData.password) {
      tempErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters long.';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length == 0
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      axios.post('http://localhost:5000/users', formData)
        .then(response => {
          setFormData({ name: '', email: '', password: '' });
          navigate('/login')
          setErrors({});
        })
        .catch(error => {
          console.error('There was an error!', error);
        });
    }
      
           
    
  };


     
    return (
      <div className='bodyreg'>
        
         <div className="form-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            placeholder='Enter youre Name'
            name="name"
            value={formData.name}
            onChange={handleChange}
            />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder='example@gmail.com'
            name="email"
            value={formData.email}
            onChange={handleChange}
            />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder='Create a Password'
            name="password"
            value={formData.password}
            onChange={handleChange}
            />
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
            </div>
    )
}
