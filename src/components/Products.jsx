import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon1.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


import image2 from '../assets/images/pimg1.jpg';
import image3 from '../assets/images/pimg2.jpg';
import image4 from '../assets/images/pimg3.jpg';
import image5 from '../assets/images/pimg4.avif';




function Products()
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



<div className="container mt-3">
  <div className="row align-items-center">
    <h4> OUR PRODUCTS</h4>



<div className="col-sm-3 mb-5">
  <img src={image2} className="img-fluid rounded circle" alt="donut"/>
  <h5 class="cart">JAMUN HONEY</h5>
                     <a href="#"class= "btn btn-warning px-3 py-1 mb-2">Add to cart</a>
                    
</div>

  <div className="col-sm-3 mb-5">
  <img src={image3} className="img-fluid rounded circle" alt="donut"/>
  <h5 class="cart"> RAW NATURAL HONEY</h5>
                     <a href="#"class= "btn btn-warning px-3 py-1 mb-2">Add to cart</a>
                     
  
  </div>
   <div className="col-sm-3 mb-5">
  <img src={image4} className="img-fluid rounded circle" alt="donut"/>
  <h5 class="cart">  SEASONAL FLOWER NECTAR</h5>
                     <a href="#"class= "btn btn-warning px-3 py-1 mb-2">Add to cart</a>
                     
  </div>
 <div className="col-sm-3 mb-5">
  <img src={image5} className="img-fluid rounded circle" alt="donut"/>
  <h5 class="cart"> FOREST HONEY</h5>
                     <a href="#"class= "btn btn-warning px-3 py-1 mb-2">Add to cart</a>
                     

  </div>

</div>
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

export default Products;








    


     