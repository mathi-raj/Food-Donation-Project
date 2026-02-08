import React, { useEffect } from 'react'
import '../Aboutpage/Aboutpage.css'
import image1 from "../../assets/image/img8.jpg"
import image2 from "../../assets/image/img10.jpg"
import image3 from "../../assets/image/img2.jpg"
import image4 from "../../assets/image/img5.jpg"
import image from "../../assets/image/img9.jpg"







export const Aboutpage = () => {


  return (
    <>
      <div>
        <div>
          <div className='aboutpage'>
            <div>
              <img id='abtimg' src={image} alt='image not found' />
            </div>
            <div className='abtpara1'>
              <p>Our platform is designed to reduce food wastage and help people in need by connecting food donors with needy organizations.
                Every day, large quantities of food are wasted by hotels, restaurants, marriage halls, and event organizers. At the same time, many people struggle to get even one proper meal. Our website acts as a bridge between these two sides.
                Food donors can easily share details of their surplus food, such as quantity, location, and pickup time. Orphanages, shelters, old age homes, and NGOs can view available food and collect it quickly.
                Our mission is to minimize food waste, fight hunger, and promote social responsibility using technology.</p>
            </div>
          </div>
          <div className='abtmission'>
            <h2 className='missionhead'>Our Mission</h2>
            <p>Our mission is to ensure that no edible food goes to waste and no person goes hungry. We work to collect surplus food and deliver it to those who need it the most, with dignity and care.</p>
            <ul>
              <li>To reduce food wastage</li>
              <li>To feed hungry and needy people</li>
              <li>To support social welfare organizations</li>
              <li>To create a sustainable and caring society</li>
            </ul>
          </div>
          <div className='abtmis'>
            <div className='abtmission'>
              <h2>Our Vision</h2>
              <p>We envision a world where:</p>
              <ul>
                <li>Food is valued, not wasted</li>
                <li>Communities support one another</li>
                <li>Hunger is eliminated through collective action</li>
              </ul>
            </div>
            <div className='abtmission2'>
              <h2>What We Do</h2>
              <ul>
                <li>Connect food donors with verified NGOs and individuals</li>
                <li>Collect and distribute surplus food safely</li>
                <li>Encourage responsible food consumption</li>
                <li>Support community-driven hunger relief efforts</li>
              </ul>
            </div>
          </div>
          <div className='abtmissionvalues'>
            <h2>Our Values</h2>
            <ul>
              <li><strong>Compassion:</strong> Every person deserves access to food</li>
              <li><strong>Transparency:</strong> Clear and honest operations</li>
              <li><strong>Safety:</strong> Hygienic handling and timely distribution</li>
              <li><strong>Community: </strong>Working together for a better future</li>
            </ul>
          </div>
          <div class="car02">
          <div class="container py-4 carousel-wrapper">
            <div id="carousel-scroll" >
              <div class="cake-item">
                <img src={image1} alt="Cakes with Flowers" />
              </div>
              <div class="cake-item ">
                <img src={image4} alt="Bestsellers" />
              </div>
              <div class="cake-item ">
                <img src={image3} alt="Get Same Day" />
              </div>
              <div class="cake-item ">
                <img src={image2} alt="Get Same Day" />
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>







    </>
  )
}
