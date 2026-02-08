import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Getstartpage } from './collegewebsite/Getstartpage/Getstartpage'
import { Loginpage } from './collegewebsite/Loginpage/Loginpage'
import { Homepage } from './collegewebsite/Homepage/Homepage'
import { Dashboard } from './collegewebsite/Dashboard/Dashboard'
import { Howitworkpage } from './collegewebsite/Howitworkpage/Howitworkpage'
import { Aboutpage } from './collegewebsite/Aboutpage/Aboutpage'
import { Servicepage } from './collegewebsite/Servicepage/Servicepage'
import { Marriagehall } from './collegewebsite/Howitworkpage/Marriagehall'
import { Orphanage } from './collegewebsite/Howitworkpage/Orphanage'
import { Register } from './collegewebsite/Homepage/Register'
import { Addbutton } from './collegewebsite/Howitworkpage/Addbutton'

function App() {
  

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Getstartpage/>}/>
        <Route path='/loginpage' element={<Loginpage/>}/>

        <Route  element={<Dashboard/>}>
        <Route path='/homepage' element={<Homepage/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/howitwork' element={<Howitworkpage/>}/>
        <Route path='/marriagehall' element={<Marriagehall/>} />
        <Route path='/add' element={<Addbutton/>}/>
        <Route path='/orphanage' element={<Orphanage/>}/>
        <Route path='/about' element={<Aboutpage/>}/>
        <Route path='/service' element={<Servicepage/>}/>
        </Route>
     
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
