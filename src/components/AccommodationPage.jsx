import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './AccommodationPage.css';

// 1. IMPORT FIREBASE CONFIG
// Ensure you have a file named 'firebase.js' in your src folder exporting 'db'
import { db } from '../firebase'; 
import { collection, getDocs } from 'firebase/firestore';

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// 2. CONFIGURATION: Set the total number of rooms your property has
const TOTAL_ROOMS_AVAILABLE = 5; 

const AccommodationPage = () => {
  const navigate = useNavigate();
  
  // Search State
  const [searchParams, setSearchParams] = useState({ checkIn: '', checkOut: '', adults: 1, kids: 0 });
  
  // Calendar State
  const [showCalendar, setShowCalendar] = useState(false);
  const [calendarDate, setCalendarDate] = useState(new Date(2026, 2, 1)); 
  const [selectingStep, setSelectingStep] = useState('checkIn'); 
  const [bookedDatesCount, setBookedDatesCount] = useState({});
  const calendarRef = useRef(null);

  // Close calendar if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 3. FETCH BOOKINGS & CALCULATE AVAILABILITY
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "bookings"));
        const counts = {};

        querySnapshot.forEach((doc) => {
          const data = doc.data();
          if (data.checkIn && data.checkOut) {
            // Helper to get all dates between checkIn and checkOut
            let start = new Date(data.checkIn);
            let end = new Date(data.checkOut);
            
            for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
              const dateString = `${monthNames[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
              counts[dateString] = (counts[dateString] || 0) + 1;
            }
          }
        });
        setBookedDatesCount(counts);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      }
    };

    fetchBookings();
  }, []);

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({ ...prev, [name]: value }));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate('/rooms', { state: searchParams });
  };

  const handleDateClick = (day, month, year, isFullyBooked) => {
    if (isFullyBooked) return; // Do nothing if date is disabled

    const selectedDate = `${monthNames[month]} ${day}, ${year}`;
    
    if (selectingStep === 'checkIn') {
      setSearchParams(prev => ({ ...prev, checkIn: selectedDate, checkOut: '' }));
      setSelectingStep('checkOut');
    } else {
      setSearchParams(prev => ({ ...prev, checkOut: selectedDate }));
      setSelectingStep('checkIn');
      setShowCalendar(false); 
    }
  };

  const nextMonth = () => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1));
  const prevMonth = () => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1));

  const renderMonth = (dateOffset) => {
    const targetDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + dateOffset, 1);
    const year = targetDate.getFullYear();
    const month = targetDate.getMonth();
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    
    const blanks = Array.from({ length: firstDay }, (_, i) => <div key={`blank-${i}`} className="calendar-day empty"></div>);
    const days = Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const formattedDate = `${monthNames[month]} ${day}, ${year}`;
      const isCheckIn = searchParams.checkIn === formattedDate;
      const isCheckOut = searchParams.checkOut === formattedDate;
      
      // 4. CHECK AVAILABILITY
      const isFullyBooked = (bookedDatesCount[formattedDate] || 0) >= TOTAL_ROOMS_AVAILABLE;
      
      let classes = "calendar-day";
      if (isCheckIn || isCheckOut) classes += " selected";
      if (isFullyBooked) classes += " fully-booked";

      return (
        <div key={day} className={classes} onClick={() => handleDateClick(day, month, year, isFullyBooked)}>
          <span className="day-number">{day}</span>
          {/* Price Span Removed */}
        </div>
      );
    });

    return (
      <div className="calendar-month">
        <div className="month-header">
          {dateOffset === 0 && <button className="cal-nav-btn" onClick={prevMonth}>←</button>}
          <h4>{monthNames[month]} {year}</h4>
          {dateOffset === 1 && <button className="cal-nav-btn" onClick={nextMonth}>→</button>}
        </div>
        <div className="calendar-grid">
          {dayNames.map(day => <div key={day} className="calendar-day-name">{day}</div>)}
          {blanks}
          {days}
        </div>
      </div>
    );
  };

  return (
    <div className="accommodation-page">
      <div className="accommodation-hero">
        <div className="hero-overlay"></div>
        <div className="search-bar-container">
          <div className="search-bar">
            <div className="search-field date-group" ref={calendarRef}>
              <svg className="custom-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              
              <input 
                type="text" 
                readOnly
                value={searchParams.checkIn}
                placeholder="Check-in"
                className="date-input" 
                onClick={() => { setShowCalendar(true); setSelectingStep('checkIn'); }}
              />
              
              <svg className="custom-arrow" viewBox="0 0 24 24" fill="none" stroke="#0b4d54" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
              
              <input 
                type="text" 
                readOnly
                value={searchParams.checkOut}
                placeholder="Check-out"
                className="date-input" 
                onClick={() => { setShowCalendar(true); setSelectingStep('checkOut'); }}
              />

              {showCalendar && (
                <div className="custom-calendar-dropdown">
                  <div className="calendar-months-container">
                    {renderMonth(0)}
                    {renderMonth(1)}
                  </div>
                </div>
              )}
            </div>

            <div className="search-field">
              <svg className="custom-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <div className="input-wrapper">
                <input type="number" name="adults" min="1" value={searchParams.adults} onChange={handleSearchChange} />
                <span className="input-label">Guest</span>
              </div>
            </div>

            <div className="search-field">
              <svg className="custom-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <div className="input-wrapper">
                <input type="number" name="kids" min="0" value={searchParams.kids} onChange={handleSearchChange} />
                <span className="input-label">Kids</span>
              </div>
            </div>

            <button className="search-btn" onClick={handleSearchSubmit}>Search</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccommodationPage;