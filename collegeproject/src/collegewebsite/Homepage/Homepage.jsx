import React, { useEffect, useState } from 'react'
import '../Homepage/Homepage.css'
import image3 from "../../assets/image/img3.jpg"
import DeleteIcon from '@mui/icons-material/Delete';
import FavoriteIcon from '@mui/icons-material/Favorite';
import Groups3Icon from '@mui/icons-material/Groups3';
import { useNavigate } from 'react-router-dom';




const images = [
  "../src/assets/image/img4.jpg",
  "../src/assets/image/img5.jpg",
  "../src/assets/image/img6.jpg",
];

const images1 = [
  "../src/assets/image/img9.jpg",
  "../src/assets/image/img10.jpg",
  "../src/assets/image/img8.jpg"
];


export const Homepage = () => {

  const navigate = useNavigate()


  
  const nextSlide1 = () => {
    setCurrent((prev) => (prev + 1) % images1.length);
  };

  const prevSlide1 = () => {
    setCurrent((prev) =>
      prev === 0 ? images1.length - 1 : prev - 1
    );
  };
   useEffect(() => {
    const interval = setInterval(() => {
      nextSlide1();
    }, 4000); // 3 seconds

    return () => clearInterval(interval); // cleanup
  }, []);


  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000); 

    return () => clearInterval(interval); 
  }, []);



  return (
    <>
      <div>
        <div className='image3'>
          {/* <img src={image3}  id='image3' alt='image not found'/>    */}
          <div className='hompagepara'>
            <h1 className='head1'>Share Excess Food,</h1>
            <h1 className='head2'>Feed the Needy</h1>
            {/* <div className='Registerbutton'>
              <button className='regbut' onClick={()=>navigate('/register')}>Register Now</button>
            </div> */}
          </div>
          <div className='homepagepara1'>
            <h3>Connect Food Donors with Orphanages,Shelters & Communities</h3>
          </div>
          <div className='divcontainer'>
            <h4></h4>
            <div className='divpara'>
              <p>
                <div className='divpara1'>
                  <p><DeleteIcon sx={{ position: "relative", left: "-5px", top: "5px" }} />Reduce Food Waste</p>
                  <p>|  <FavoriteIcon sx={{ position: "relative", left: "-6px", top: "6px" }} />Help the Hungry</p>
                  <p>| <Groups3Icon sx={{ position: "relative", left: "-6px", top: "6px", fontSize: "26px" }} /> Support Communities</p>
                </div>
              </p>
            </div>
            <div className='divimages'>
              <div className="carousel">
                {/* <button className='carbut' onClick={prevSlide}>❮</button> */}
                <img
                  src={images[current]}
                  alt="carousel"
                  className="carousel-image"
                />
                {/* <button onClick={nextSlide}>❯</button> */}
              </div>
              <div className="carousel">
                <button className='carbut' onClick={prevSlide}>❮</button>
                <img
                  src={images1[current]}
                  alt="carousel"
                  className="carousel-image2"
                />
                <button className='carbut' onClick={nextSlide}>❯</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
