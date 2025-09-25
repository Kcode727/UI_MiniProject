import { useState, useEffect } from "react";
import img1 from './assets/guaranteed.png';
import img2 from './assets/environmental.png';
import img3 from './assets/certificate.png';
import img4 from './assets/client.png';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const productImages = [
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % productImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [productImages.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) =>
    prev === 0 ? productImages.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentSlide((prev) =>
    prev === productImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      {/* Hero Section */}
      <div className="page1">
        <canvas id="canvas" className="canvas"></canvas>
        <h1>Sanjeevani Botanics</h1>
        <p>
          Where every ingredient has a story and every product is eco-friendly
          and enhances your skin cells
        </p>
      </div>

      {/* About Section */}
      <div className="page2">
        <h1>Know us</h1>
        <p>
          Sanjeevani Botanics is dedicated to creating sustainable, natural skincare 
          solutions that honor both your skin and the planet. Our products are crafted 
          with carefully selected botanicals that work in harmony with your skin's natural biology.
        </p>

        <div className="features">
          <div className="feature">
            <div className="feature-icon"><img src={img1}></img></div>
            <p>Assured Quality</p>
          </div>
          <div className="feature">
            <div className="feature-icon"><img src={img2}></img></div>
            <p>Eco-friendly</p>
          </div>
          <div className="feature">
            <div className="feature-icon"><img src={img3}></img></div>
            <p>Certified</p>
          </div>
          <div className="feature">
            <div className="feature-icon"><img src={img4}></img></div>
            <p>Trusted by 1 lakh+ people</p>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="page3">
        <div className="left">
          <h1>Products</h1>
          <p>Discover our range of natural skincare products crafted with organic ingredients and sustainable practices.</p>
          <a href="/shop">
            <button>Shop Now!</button>
          </a>
        </div>
        <div className="right">
          {/* Image Carousel of products */}
          <div className="carousel">
            <div className="carousel-inner" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {productImages.map((img, index) => (
                <div className="carousel-item" key={index}>
                  <img src={img} alt={`Product ${index + 1}`} />
                </div>
              ))}
            </div>
            <div className="carousel-controls">
                <button className="prev" onClick={prevSlide}>&lsaquo;</button>
                <button className="next" onClick={nextSlide}>&rsaquo;</button>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="page4">
        <h1>Write to us!</h1>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5"></textarea>
          <button type="submit">Send</button>
        </form>
      </div>
    </>
  );
}