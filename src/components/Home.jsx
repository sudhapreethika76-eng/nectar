import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon1.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


import image1 from '../assets/images/cimg2.jpg';




function Home()
 {
  return (
    <>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'gold' }}

>
  <div className="container-fluid">
  
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "10px" }}
      />
      NECTRA🐝
    </Link>

  

  

    <button
      className="navbar-toggler bg-white mx-1"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

  
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-1">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-1">
          <Link to="/products" className="nav-link text-white d-flex align-items-center">Our Product</Link>
        </li>
        
       
        

      </ul>
    </div>
  </div>
</nav>
<div className="content mt-3">
        <div className="marquee-container">
          <div className="marquee-text">
            <h4>
        🐝Healthy Sweetness for Your Family 🍯 100% Pure Raw  Natural Honey 🐝 Straight from Beekeepers 🌸 Multi-Floral | Forest | Neem | Jamun Honey
            </h4>
          </div>
        </div>
      </div>


<h4 className="mt-4"> FROM HIVE TO HOME 🏠</h4>
<h5> 🌳🌼Born among blooms,bottled with care...</h5>
      
<div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">

      <img src={image1} className="d-block w-100" alt="grocery"/>
    </div>
  
  </div>
  </div>
<h4 className="text-warning mt-3"> Delicious and Tasty</h4>
<p>We deliver 100% natural honey sourced from wild forests and trusted farms.
Every drop is pure, rich, and packed with natural goodness — no sugar, no additives, no shortcuts.</p>


<h5>🌿 Why Our Honey?</h5>

<h6>Raw & Unprocessed — preserves enzymes & nutrients</h6>

<h6>Single-Origin & Forest Varieties — unique flavor in every jar</h6>

<h6>Eco-Friendly Harvesting — caring for bees & nature</h6>

<div className="text-center">
            <button type="submit" class="btn btn-warning px-5">
              Order now
            </button>
            </div>
      
           
      




    

    
   
<footer className="footer">
    <div className="footer-container">

        <div className="footer-col">
            <h4>About us</h4>
            <p> Golden drops,straight from Nature..
            </p>
        </div>

        <div className="footer-col">
            <h4>Occasions🎁</h4>
            <ul>
                <li><a href="#">Seasonal care</a></li>
                <li><a href="#">Special moments</a></li>
                <li><a href="#">Wedding Favours</a></li>
                <li><a href="#">Traditional lamps</a></li>
                </ul>
                </div>

 <div className="footer-col">
            <h4>Categories🔹</h4>
            <ul>
                <li><a href="#">Herbal Honey</a></li>
                <li><a href="#"> Premium Honey</a></li>
              
        </ul>
          </div>



<div className="footer-col">
            <h4>From our Hive</h4>
           <p>Email:📧beecare@gmail.com</p>
            <p>Phone📞:8567100133</p>
             <p>Instagram</p>
        </div>


    </div>
</footer> 
              
    
  
      

        

    

</>
    );
}

export default Home;








    


     