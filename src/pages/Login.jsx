import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import {toast} from 'react-toastify'


function Login() {
  let navigate=useNavigate()
  const [formData, setFormData] = useState({
    name:'',
    email: '',
    password: ''
  });


  const [error, setError] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    })
  };

  const validate = () => {
    let tempErrors = {}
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
    setError(tempErrors);
    return Object.keys(tempErrors).length == 0;
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (validate()) {

      setError('')

      axios.get('http://localhost:5000/users').then(res => {
        const user = res.data.find(
          (user) => user.email === formData.email && user.password === formData.password)
       

        
       if (user && user.status !== 'Blocked' && user.email !== 'admin@gmail.com') {

  toast.success("login Successfully");
  const userstore = JSON.stringify(user.email);
  localStorage.setItem('authToken', userstore);
  localStorage.setItem('name', user.name);
  navigate('/');
} else if (user && user.email === 'admin@gmail.com') {
  
  const admnemail = 'admin@gmail.com';
  localStorage.setItem('authToke',admnemail);
  navigate('/dashboard');
} else if (user && user.status === 'Blocked') {

  toast.warning("User not Found")
}
else if(!user){
  toast.error("Loigin faild")

}
      });

      
    }
    
    
 

  }


  return (
    <div className='logbox'>
      <div className='login'>

        <h2 className='head'>Login</h2>
        <div>

          <form action="" onSubmit={handleSubmit}>
            <label>Email</label><br /><br />
            <input
              type="email"
              placeholder='Enter youre email'
              onChange={handleChange}
              name='email'
              value={formData.email} />
            {error.email && <p className='err'>{error.email}</p>}
            <br /><br />


            <label className='password'>Password</label> <br /><br />
            <input
              type="password"
              placeholder='Enter youre Password'
              onChange={handleChange}
              name='password'
              value={formData.password}

            />

            {error.password && <p className='err'>{error.password}</p>}

            <button type='submit' className='butlog'>Login</button>

          </form>
          <button className='regnow'onClick={()=>{navigate('/register')}}>Register Now</button>
        </div>
      </div>
    </div>
  )
}

export default Login
