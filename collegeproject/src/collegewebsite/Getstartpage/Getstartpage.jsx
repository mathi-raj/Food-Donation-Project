import React from 'react'
import '../Getstartpage/Getstartpage.css'
import { useNavigate } from 'react-router-dom'

export const Getstartpage = () => {
   const navigate=useNavigate()
  return (
    <>
    {/* <div>Getstart page</div> */}
    <div className='Getstartimage'>
      <div className='startpara'>
        <p>The aim of this project is to develop a web-based platform that connects food donors with people in need.
          Large amounts of food are wasted daily in hotels, restaurants, and marriage functions, even though many people 
          lack proper meals. This website will allow food providers to share details of their surplus food, while orphanages,
          shelters, and other needy organizations can access and collect it.The system helps in minimizing food wastage 
          and supports social welfare by distributing excess food efficiently.
          and generate a UI image for this</p>
        </div>
        <div>
          <button onClick={()=>navigate('/loginpage')} className='startbutton'>Getstart</button>
        </div>
      
    </div>
    </>
  )
}
