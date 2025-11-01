import React from 'react'
import './Profile.css'
import Navbar from '../Navbar Page/Navbar'
import { useNavigate } from 'react-router-dom'
function Profile() {
  const navigate=useNavigate()
   const user= localStorage.getItem('authToken')
   const logsubmit=()=>{
    localStorage.clear('authToken')
    navigate('/')
   }

  return (
    <div >
     <div className='outerprof'>

    <div className='profile'>



      <h1>{user}</h1>
    <div className='logoutdiv'>

      {user?<button className='logoutbut' onClick={logsubmit}>Logout</button>:<button onClick={()=>{navigate('/login')}}>login</button>}
      
     </div>
    </div>
    </div>
    </div>
  )
}

export default Profile
