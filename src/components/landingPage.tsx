import React from 'react'

const heroUrl =
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80'

const LandingPage = () => {
  return (
    <section className="landing">
      <nav className="nav">
        <a href="#">Home</a>
        <a href="#">About us</a>
        <a href="#">Contact us</a>
      </nav>

      <div className="content">
        <div className="copy">
          <div className="eyebrow">Timeless homes</div>
          <h1 className="headline">
            Built with intent.
            <br />
            Designed with care.
            <br />
            Made to last for generations.
          </h1>
          <p className="subhead">
            Thoughtfully crafted homes with flexible floor plans, timeless elevations,
            and spaces built around your everyday life.
          </p>
          <button className="cta">Explore Our Models</button>
        </div>

        <div className="hero">
          <img src={heroUrl} alt="Modern home exterior at sunset" />
        </div>
      </div>
    </section>
  )
}

export default LandingPage
