import React, { useState } from 'react';
import './ContactPage.css';

// FIREBASE IMPORTS
import { db } from '../firebase'; 
import { collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';

const ContactPage = () => {
  // --- STATE ---
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '' // Removed checkIn and checkOut
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', text: '' });

  // --- HANDLERS ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: '', text: '' }); 

    // 1. Basic Validation
    if (!formData.name || !formData.email) {
      setSubmitStatus({ type: 'error', text: 'Please fill in your name and email.' });
      return;
    }

    setIsSubmitting(true);

    try {
      const contactRef = collection(db, 'contact');

      // 2. DUPLICATE CHECK: Look for the same email AND same message
      const duplicateQuery = query(
        contactRef,
        where('email', '==', formData.email),
        where('message', '==', formData.message)
      );
      
      const duplicateSnapshot = await getDocs(duplicateQuery);

      if (!duplicateSnapshot.empty) {
        // If the query isn't empty, it means this exact message already exists
        setSubmitStatus({ 
          type: 'error', 
          text: 'You have already submitted this exact message. We will get back to you soon!' 
        });
        setIsSubmitting(false);
        return; // Stop the execution here so it doesn't add to the database
      }

      // 3. Add data to Firestore if no duplicate is found
      await addDoc(contactRef, {
        ...formData,
        createdAt: serverTimestamp() 
      });

      // 4. On Success
      setSubmitStatus({ type: 'success', text: 'Message sent successfully! We will get back to you shortly.' });
      
      // Removed checkIn and checkOut from reset
      setFormData({ name: '', email: '', phone: '', message: '' }); 

    } catch (error) {
      console.error("Error submitting contact form: ", error);
      setSubmitStatus({ type: 'error', text: 'Something went wrong. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      {/* HEADER SECTION */}
      <div className="contact-page-header">
        <h1>Contact Us</h1>
        <div className="teal-divider"></div>
      </div>

      <div className="contact-container">
        {/* LEFT COLUMN: FORM */}
        <div className="contact-form-section">
          <form className="contact-form" onSubmit={handleSubmit}>
            
            {/* STATUS MESSAGES */}
            {submitStatus.text && (
              <div className={`status-message ${submitStatus.type}`}>
                {submitStatus.text}
              </div>
            )}

            <div className="form-group">
              <label>Your name *</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-group">
              <label>Your email *</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Your message (optional)</label>
              <textarea 
                rows="6"
                name="message"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="submit-btn" 
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Submit'}
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: INFO */}
        <div className="contact-info-section">
          
          <div className="info-block">
            <h3>Contact Details</h3>
            <div className="teal-divider-small"></div>
            
            <div className="info-item">
              <span className="icon-pin">📍</span>
              <span>Punta Engaño Rd, Mactan Island, Lapu-Lapu City, 6015 Cebu</span>
            </div>
            <hr className="faint-line"/>

            <div className="info-item">
              <span className="icon-phone">📞</span>
              <span>09537229489 | (032) 4012783</span>
            </div>
            <hr className="faint-line"/>

            <div className="info-item">
              <span className="icon-mail">✉️</span>
              <a href="mailto:info@coralpointgardens.com">info@coralpointgardens.com</a>
            </div>
            <hr className="faint-line"/>
          </div>

          <div className="info-block follow-us">
            <h3>Follow Us</h3>
            <div className="teal-divider-small"></div>
            
            <div className="social-icons-contact">
              <a href="#" className="social-link-large">
                <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor">
                  <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.15 5.96C15.21 5.96 16.12 6.04 16.12 6.04V8.51H15.01C13.77 8.51 13.38 9.28 13.38 10.07V12.06H16.15L15.71 14.96H13.38V21.96C18.16 21.21 21.82 17.06 21.82 12.06C21.82 6.53 17.32 2.04 12 2.04Z" />
                </svg>
              </a>
              <a href="#" className="social-link-large">
                 <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor">
                  <path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M12,6.8A5.2,5.2 0 0,1 17.2,12A5.2,5.2 0 0,1 12,17.2A5.2,5.2 0 0,1 6.8,12A5.2,5.2 0 0,1 12,6.8M12,8.8A3.2,3.2 0 0,0 8.8,12A3.2,3.2 0 0,0 12,15.2A3.2,3.2 0 0,0 15.2,12A3.2,3.2 0 0,0 12,8.8M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="map-section">
        <iframe 
          title="Coralpoint Gardens Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15701.373245084918!2d124.0199146!3d10.3156992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a990afaaaaaaab%3A0x6b6ee1c7423b8f60!2sCoralpoint%20Gardens!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph"
          width="100%" 
          height="450" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade">
        </iframe>
      </div>

    </div>
  );
};

export default ContactPage;