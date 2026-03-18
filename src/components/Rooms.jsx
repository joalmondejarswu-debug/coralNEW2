import React from 'react';

import { useNavigate } from 'react-router-dom'; // 1. Import the hook

import './Rooms.css';



const Rooms = () => {

  const navigate = useNavigate(); // 2. Initialize the navigation hook



  const handleInquireClick = () => {

    // 3. Navigate to the accommodation route

    navigate('/accommodation');

  };



  return (

    // Changed id="accommodation" to id="rooms" to prevent conflicts

    <section className="rooms-section" id="rooms">

      <div className="rooms-header">

        <h2>Our Rooms</h2>

        <div className="teal-divider"></div>

    

      </div>



      <div className="cards-container">

        {/* CARD 1: One Bedroom */}

        <div className="room-card">

          <div className="card-image">

            <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974" alt="One Bedroom Suite" />

          </div>

          <div className="card-content">

            <h3>ONE BEDROOM SUITE</h3>

            <hr />

            <ul className="room-features">

              <li>

                <span className="icon">

                  {/* Bed Icon */}

                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#054659" xmlns="http://www.w3.org/2000/svg">

                    <path d="M20 9.5V7.5C20 6.67 19.33 6 18.5 6h-13C4.67 6 4 6.67 4 7.5v2c-1.1 0-2 .9-2 2v5h2v-2h16v2h2v-5c0-1.1-.9-2-2-2zm-12-1.5h3v2H8V8zm6 0h3v2h-3V8zM6 8h1v2H6V8zm12 2H6v-2h1v2h10V8h1v2z" />

                  </svg>

                </span>

                <span>One Bedroom Suite w/ Pool View</span>

              </li>

              <li>

                <span className="icon">

                  {/* Person/Guest Icon */}

                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#054659" xmlns="http://www.w3.org/2000/svg">

                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />

                  </svg>

                </span>

                <span>2 Adults + 2 Children</span>

              </li>

              <li>

                <span className="icon">

                  {/* Measurement/Area Icon */}

                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#054659" xmlns="http://www.w3.org/2000/svg">

                    <path d="M21 15v4h-4v2h4c1.1 0 2-.9 2-2v-4h-2zm-6-10h-4v2h4v4h2V7c0-1.1-.9-2-2-2zM9 19H5v-4H3v4c0 1.1.9 2 2 2h4v-2zM5 9h4V7H5c-1.1 0-2 .9-2 2v4h2V9zm4 10h6v-6H9v6z" />

                  </svg>

                </span>

                <span>58 sqm.</span>

              </li>

            </ul>

            <div className="card-footer">

               {/* 4. Add the onClick handler to the button */}

               <button className="inquire-btn" onClick={handleInquireClick}>Inquire Now</button>

            </div>

          </div>

        </div>



        {/* CARD 2: Two Bedroom */}

        <div className="room-card">

          <div className="card-image">

            <img src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070" alt="Two Bedroom Suite" />

          </div>

          <div className="card-content">

            <h3>TWO BEDROOM SUITE</h3>

            <hr />

            <ul className="room-features">

              <li>

                <span className="icon">

                   {/* Bed Icon */}

                   <svg width="24" height="24" viewBox="0 0 24 24" fill="#054659" xmlns="http://www.w3.org/2000/svg">

                    <path d="M20 9.5V7.5C20 6.67 19.33 6 18.5 6h-13C4.67 6 4 6.67 4 7.5v2c-1.1 0-2 .9-2 2v5h2v-2h16v2h2v-5c0-1.1-.9-2-2-2zm-12-1.5h3v2H8V8zm6 0h3v2h-3V8zM6 8h1v2H6V8zm12 2H6v-2h1v2h10V8h1v2z" />

                  </svg>

                </span>

                <span>Two Bedroom Suite w/ Pool View</span>

              </li>

              <li>

                <span className="icon">

                  {/* Person/Guest Icon */}

                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#054659" xmlns="http://www.w3.org/2000/svg">

                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />

                  </svg>

                </span>

                <span>4 Adults + 4 Children</span>

              </li>

              <li>

                <span className="icon">

                  {/* Measurement/Area Icon */}

                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#054659" xmlns="http://www.w3.org/2000/svg">

                    <path d="M21 15v4h-4v2h4c1.1 0 2-.9 2-2v-4h-2zm-6-10h-4v2h4v4h2V7c0-1.1-.9-2-2-2zM9 19H5v-4H3v4c0 1.1.9 2 2 2h4v-2zM5 9h4V7H5c-1.1 0-2 .9-2 2v4h2V9zm4 10h6v-6H9v6z" />

                  </svg>

                </span>

                <span>115+ sqm.</span>

              </li>

            </ul>

             <div className="card-footer">

               {/* 4. Add the onClick handler to the button */}

               <button className="inquire-btn" onClick={handleInquireClick}>Inquire Now</button>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

};



export default Rooms;