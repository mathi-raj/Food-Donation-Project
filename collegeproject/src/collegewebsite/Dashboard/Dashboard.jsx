import React from 'react'
import '../Dashboard/Dashboard.css'
import logo from '../../assets/image/logo1.jpg'
import { Outlet, useNavigate } from 'react-router-dom'


export const Dashboard = () => {
    const navigate=useNavigate()
  return (
    <>
    <div>
        <div>
            <div className='dashboard'>
                <div>
                    <img src={logo} alt="logo" id='logo'/>
                </div>
                <h2>Zero Hunger Hub</h2>
                <div className='dashpage'>
                <p onClick={()=>navigate('/homepage')}>Home</p>
                <p onClick={()=>navigate('/marriagehall')}>How it works</p>
                <p onClick={()=>navigate('/about')}>About</p>
                <p onClick={()=>navigate('/service')}>Service</p>
            </div>
            </div> 
        </div>
    </div>
    <div>
        <Outlet/>
    </div>
    </>
  )
}
