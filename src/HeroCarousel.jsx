// import React from "react";
// import { Carousel } from "react-bootstrap";
// import "bootstrap/dist/css/bootstrap.min.css";

// const HeroCarousel = () => {
//   return (
//     <Carousel>
//       <Carousel.Item>
//         <img
//           className="d-block w-100 hero-img"
//           src="./assets/hero2.png"
//           alt="First slide"
//         />
//         <Carousel.Caption>
//           <h3>Big Sale!</h3>
//           <p>Grab your favourite products now.</p>
//         </Carousel.Caption>
//       </Carousel.Item>

//       <Carousel.Item>
//         <img
//           className="d-block w-100 hero-img"
//          src="./assets/hero1.png"
//           alt="Second slide"
//         />
//         <Carousel.Caption>
//           <h3>Trending Products</h3>
//           <p>Check out the latest arrivals.</p>
//         </Carousel.Caption>
//       </Carousel.Item>

//       <Carousel.Item>
//         <img
//           className="d-block w-100 hero-img"
//            src="./assets/hero4.png"
//           alt="Third slide"
//         />
//         <Carousel.Caption>
//           <h3>Exclusive Deals</h3>
//           <p>Limited time offers!</p>
//         </Carousel.Caption>
//       </Carousel.Item>
//     </Carousel>
//   );
// };

// export default HeroCarousel;

import React from "react";
import { Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./HeroCarousel.css";

const HeroCarousel = () => {
  return (
    <Carousel className="hero-carousel" fade>
      <Carousel.Item>
        <img
          className="d-block w-100 hero-img"
          src="./assets/hero2.png"
          alt="First slide"
        />
        <Carousel.Caption>
          <h3 className="carousel-title">Big Sale!</h3>
          <p className="carousel-text">Grab your favourite products now.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 hero-img"
          src="./assets/hero1.png"
          alt="Second slide"
        />
        <Carousel.Caption>
          <h3 className="carousel-title">Trending Products</h3>
          <p className="carousel-text">Check out the latest arrivals.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 hero-img"
          src="./assets/hero4.png"
          alt="Third slide"
        />
        <Carousel.Caption>
          <h3 className="carousel-title">Exclusive Deals</h3>
          <p className="carousel-text">Limited time offers!</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
};

export default HeroCarousel;
