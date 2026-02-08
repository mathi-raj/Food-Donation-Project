import React from 'react'
import '../Loginpage/Loginpage.css'
import { useNavigate } from 'react-router-dom'

export const Loginpage = () => {
  const navigate=useNavigate()
  return (
    <>
    <div className='loginimage'>
      <div className='login'>
         <h2 className='Sub_heading01'>Login</h2>
         <div className='loginform'>
          <form>
            <input type='text' placeholder='Enter username..'/>
            <br/><br/><br/>
            <input type='password' placeholder='Enter password..'/>
          </form>
         </div>
         <div className='loginbutton'>
          <button onClick={()=>navigate('/homepage')} className='logbut'>Login</button>
         </div>
      </div>
    </div>
    </>
  )
}
