import React from "react";
import "./style.css";

export default function BugattiPage() {
  return (
    <div>
      {/* Banner */}
      <div className="banner">
        <div className="navbar">
          <a href="https://www.bugatti.com">
            <img src="bugattilogo.png" alt="Bugatti Logo" className="logo" />
          </a>
          <ul>
            <li>
              <a href="https://www.bugatti.com/">Official Site</a>
            </li>
            <li>
              <a href="#">Interior</a>
            </li>
            <li>
              <a href="#">Exterior</a>
            </li>
            <li>
              <a href="project2.html">Engine</a>
            </li>
            <li>
              <a href="#">Models</a>
            </li>
          </ul>
        </div>

        <div className="content">
          <h1>WELCOME TO BUGATTI</h1>
          <p>
            This is a conceptual website made by Daniel M.A. Branch. Here you
            can find more information about the Latest Bugatti Models.
            <br />
            For accurate specs and pricing, click on the "Official Site" tab.
          </p>
        </div>
      </div>

      {/* Chiron 300+ Section */}
      <section className="Chiron300">
        <h2>Chiron 300+ Catalogue</h2>
        <p>
          Bugatti is well-known for setting new limits and moving boundaries.
          Through our passion for innovation and technical advancement, Bugatti
          has been the first automotive manufacturer to produce a
          hyper-sportscar breaking the 300 MPH barrier.
        </p>

        <div className="banner2">
          <button
            onClick={() =>
              (window.location.href =
                "https://www.youtube.com/watch?v=FuS_bXJNync&t=39s")
            }
          >
            <span></span> WATCH MORE
          </button>
          <button
            onClick={() =>
              (window.location.href = "https://newsroom.bugatti.com/en/news")
            }
          >
            <span></span> READ MORE
          </button>
        </div>

        <div className="speedometer">
          490.484 Km/h
          <img
            src="speedometer.png"
            alt="Speedometer"
            className="speedometer-img"
          />
        </div>

        <div className="row2">
          <div className="column">
            <h3>Chiron 300+</h3>
            <p>
              The Chiron 300+ is the first car to breach the 300mph boundary...
            </p>
            <img src="bugatti2.jpg" alt="Chiron" className="car-image" />
          </div>

          <div className="column">
            <h3>Engine + Bodywork</h3>
            <p>Powerful engine and aerodynamic body design...</p>
            <img src="bodywork.jpg" alt="Bodywork" className="car-image" />
          </div>

          <div className="column">
            <h3>Hardwork</h3>
            <p>Made possible by skilled engineers and drivers...</p>
            <img src="bugatti3.jpg" alt="Hardwork" className="car-image" />
          </div>
        </div>

        <div className="video">
          <video autoPlay loop muted playsInline className="back-video">
            <source src="bugattiloopedvideo2.mp4" type="video/mp4" />
          </video>
        </div>
      </section>
    </div>
  );
}
