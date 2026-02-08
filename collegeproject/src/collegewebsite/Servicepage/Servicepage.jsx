import React from 'react'
import "../Servicepage/Servicepage.css"
import image1 from "../../assets/image/img8.jpg"
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import EmailIcon from '@mui/icons-material/Email';




export const Servicepage = () => {
  return (
    <>
      <div>
        <div>
          <div className='servicepage'>
            <div>
              <img id='serimg' src={image1} alt="image not found" />
            </div>
            <div>
              <h2 className='serhead'>🛠️ Our Services</h2>
              <h3 className='serhead2'>🍽️ Food Donation Service</h3>
              <p className='serpara1'>Hotels, restaurants, marriage halls, and individuals can donate surplus food by providing basic details like food type, quantity, and location.</p>
            </div>
            <div>
              <h3 className='serhead2'>🏠 Food Request Service</h3>
              <p className='serpara1'>Orphanages, shelters, NGOs, and needy organizations can request food based on availability near their location.</p>
            </div>
            <div>
              <h3 className='serhead2'>📍 Location-Based Matching</h3>
              <p className='serpara1'>The system matches donors and receivers based on location to ensure quick and safe food distribution.</p>
            </div>
            <div>
              <h3 className='serhead2'>📞 Easy Communication</h3>
              <p className='serpara1'>Donors and receivers can contact each other easily for smooth coordination and timely pickup.</p>
            </div>
            <div>
              <h3 className='serhead2'>♻️ Reduce Food Wastage</h3>
              <p className='serpara1'>By redistributing excess food, the platform helps in reducing food waste and protecting the environment.</p>
            </div>
          </div>
         <div className='hrline'>
           <hr/><hr/>
         </div>
          <div className='contactpage'>
            <div>
              <h1 className='contact'>Contact :</h1>
              <div className='contactimg'>
                <p><InstagramIcon sx={{position:"relative",fontSize:"37px",color:"green"}}/></p>
                <p><WhatsAppIcon sx={{position:"relative",fontSize:"37px",color:"green"}}/></p>
                <p><FacebookIcon sx={{position:"relative",fontSize:"37px",color:"green"}}/></p>
                <p><TwitterIcon sx={{position:"relative",fontSize:"37px",color:"green"}}/></p>
              </div>
              <div className='seremail'>
                <p><EmailIcon sx={{position:"relative",fontSize:"37px",color:"green",top:"1rem"}}/> xxxxxx@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
