import React from 'react'

const Home = () => {
  return (
 
    <div className="homepage">
      <header className="hero">
        <div className="hero-content">
          <h1>Welcome to Sweet Crumbs Bakery</h1>
          <p>Freshly baked goodness, made with love every day.</p>
          <button className="cta-btn">Order Now</button>
        </div>
      </header>

      <section className="featured-products">
        <h2>Our Bestsellers</h2>
        <div className="product-list">
          <div className="product-card">
            <img src="https://images.pexels.com/photos/5477986/pexels-photo-5477986.jpeg" alt="Cupcakes" />
            <h3>Chocolate Cupcakes</h3>
            <p>Rich and creamy chocolate frosting on moist cupcakes.</p>
          </div>
          <div className="product-card">
            <img src="https://images.pexels.com/photos/30926142/pexels-photo-30926142.jpeg" alt="Croissant" />
            <h3>Butter Croissants</h3>
            <p>Flaky, buttery layers baked to golden perfection.</p>
          </div>
          <div className="product-card">
            <img src="https://images.pexels.com/photos/30785702/pexels-photo-30785702.jpeg" alt="Bread" />
            <h3>Artisan Bread</h3>
            <p>Handmade daily with the finest ingredients.</p>
          </div>
        </div>
      </section>

      <section className="about">
        <h2>About Us</h2>
        <p>
          At Sweet Crumbs Bakery, we believe every bite should bring joy. Our bakers
          craft everything by hand using traditional recipes and locally sourced
          ingredients.
        </p>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Sweet Crumbs Bakery | All rights reserved.</p>
      </footer>
    </div>
 
  )
}

export default Home

