import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import "./RoomResultPage.css"; 

// FIREBASE IMPORTS
import { db } from "../firebase"; 
import { collection, getDocs, addDoc } from "firebase/firestore";

// --- CONSTANTS ---
const AMENITIES_LIST = [
  "Room Service", "Car Rental", "24 hour front desk",
  "Property is cleaned with disinfectant", "Restaurant", "Property confirms they are implementing guest safety measures",
  "Coffee Maker", "Concierge", "Wheelchair Access",
  "Swimming Pool - Outdoor", "Guests are provided with free hand sanitizer", "Microwave",
  "In room safe", "Social distancing measures are in place", "Mini-Bar",
  "Internet Access - Free Public Access", "Kitchenette", "Laundry",
  "Non-Smoking Facility"
];

const DAYS_OF_WEEK = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const RoomResultPage = () => {
  const location = useLocation();
  const searchParams = location.state || { checkIn: 'March 1, 2026', checkOut: 'March 2, 2026', adults: 1, kids: 0 };

  // --- STATE ---
  const [availableRooms, setAvailableRooms] = useState([]);
  const [isLoadingRooms, setIsLoadingRooms] = useState(true);
  
  // 1 = Room Selection, 2 = Add-ons & Guests, 3 = Payment Option, 4 = Bank Instructions, 5 = Success Screen
  const [step, setStep] = useState(1); 
  
  // Cart & Modal State
  const [cart, setCart] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null); 
  const [popoverForm, setPopoverForm] = useState({ quantity: 1, name: '', email: '', contact: '' });

  // Amenities Dropdown State
  const [expandedRoomId, setExpandedRoomId] = useState(null);

  // Guest Info & Payment State (Captured in Step 2 & 3)
  const [genericGuestCount, setGenericGuestCount] = useState(0); 
  const [paymentMethod, setPaymentMethod] = useState('Bank Transfer');
  const [guestInfo, setGuestInfo] = useState({ firstName: '', lastName: '', email: '', phone: '' });

  const handleGuestInfoChange = (e) => {
    const { name, value } = e.target;
    setGuestInfo(prev => ({ ...prev, [name]: value }));
  };

  // Addons State
  const [selectedBreakfastDays, setSelectedBreakfastDays] = useState([]);

  // T&C Modal State
  const [showTcModal, setShowTcModal] = useState(false);
  const [agreedToTc, setAgreedToTc] = useState(false);

  // File Upload & Success State (Step 4 & 5)
  const [receiptFile, setReceiptFile] = useState(null);
  const fileInputRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reservationNumber, setReservationNumber] = useState(''); 

  // Generic Quantity Modal State
  const [quantityModalState, setQuantityModalState] = useState({ isOpen: false, targetType: null, itemData: null });
  const [tempQuantity, setTempQuantity] = useState(1);
  

  // --- CALCULATIONS (Must be before handleCompleteBooking) ---
  const subtotal = cart.reduce((sum, item) => sum + (Number(item.price || 0) * item.quantity), 0);
  const taxes = 0; 
  const total = subtotal + taxes;
  const deposit = total / 2; 

  const formatCurrency = (amount) => amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // Mock data for the new Guest addon
  const guestAddonData = { 
    title: 'Guest', 
    price: 1200, 
    oldPrice: null, 
    image: 'https://via.placeholder.com/800x200', 
    description: null, 
    rateLabel: 'Per Guest Per Night'
  };

  // --- FETCH ROOMS FROM FIREBASE ---
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const roomsCollection = collection(db, 'rooms');
        const roomSnapshot = await getDocs(roomsCollection);
        const roomList = roomSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        if (roomList.length === 0) {
           setAvailableRooms([
             { id: '1', title: '1 Bedroom Suite w/ Pool View (58sqm)', description: 'Escape to our inviting One Bedroom Suite w/ Pool View...', oldPrice: 4200, price: 2940, image: 'https://via.placeholder.com/300x200' },
             { id: '2', title: '2 Bedroom Suite w/ Pool View (115+sqm)', description: 'Escape to our luxurious Two Bedroom Suite with Pool...', oldPrice: 6500, price: 4550, image: 'https://via.placeholder.com/300x200' }
           ]);
        } else {
           setAvailableRooms(roomList);
        }
      } catch (error) {
        console.error("Error fetching rooms: ", error);
        setIsLoadingRooms(false);
      } finally {
        setIsLoadingRooms(false);
      }
    };

    fetchRooms();
  }, []);

  // --- MODAL & CART HANDLERS ---
  const openModal = (room) => {
    setSelectedRoom(room);
    setPopoverForm({ quantity: 1, name: '', email: '', contact: '' });
  };

  const closeModal = () => setSelectedRoom(null);

  const updatePopoverForm = (field, delta, max = 5) => {
    setPopoverForm(prev => {
      const newValue = prev[field] + delta;
      if (newValue < 0 || newValue > max) return prev;
      if (field === 'quantity' && newValue < 1) return prev; 
      return { ...prev, [field]: newValue };
    });
  };

  const handlePopoverTextChange = (e) => {
    const { name, value } = e.target;
    setPopoverForm(prev => ({ ...prev, [name]: value }));
  };

  const handleConfirmAdd = () => {
    const newItem = {
      ...selectedRoom,
      cartId: Math.random().toString(36).substr(2, 9), 
      quantity: popoverForm.quantity // Only capture quantity here
    };
    setCart([...cart, newItem]);
    closeModal();
    
    // Redirect to Guest Details
    setStep(2); 
  };

  // --- ADDON DAYS TOGGLE HANDLER ---
  const toggleBreakfastDay = (day) => {
    setSelectedBreakfastDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  // --- GENERIC QUANTITY MODAL HANDLERS ---
  const openAddonQuantityModal = (itemData, targetType) => {
    setQuantityModalState({ isOpen: true, targetType, itemData });
    setTempQuantity(1);
  };

  const updateTempQuantity = (delta) => {
    setTempQuantity(prev => {
      const newVal = prev + delta;
      if (newVal < 1) return 1;
      return newVal;
    });
  };

  const confirmAddWithQuantity = () => {
    const { targetType, itemData } = quantityModalState;
    const finalQuantity = tempQuantity;

    if (!itemData || typeof itemData.price !== 'number' || itemData.price <= 0) {
        console.error("Invalid item data or price for modal confirm.");
        setQuantityModalState({ isOpen: false, targetType: null, itemData: null });
        return;
    }

    let formattedExtraItem = {
        title: itemData.title,
        price: itemData.price, 
        quantity: finalQuantity, 
        selectedDays: itemData.selectedDays || [], // Pass days if available
        cartId: Math.random().toString(36).substr(2, 9),
        isAddOn: true
    };

    setCart([...cart, formattedExtraItem]);
    alert(`${itemData.title} added to your reservation!`);

    if (targetType === 'guest') {
      setGenericGuestCount(finalQuantity);
    }
    setQuantityModalState({ isOpen: false, targetType: null, itemData: null });
  };

  // --- FLOW HANDLERS ---
const handleContinue = () => {
    if (step === 1) {
      if (cart.length === 0) return alert("Please add a room first.");
      setStep(2); 
    } else if (step === 2) {
      // Validate Guest Details before proceeding
      if (!guestInfo.firstName || !guestInfo.lastName || !guestInfo.email || !guestInfo.phone) {
        return alert("Please fill in all required guest details.");
      }
      setStep(3); // Go to Add-ons
    } else if (step === 3) {
      setShowTcModal(true); // Trigger T&C before payment
    } else if (step === 4) {
      setStep(5); // Go to Bank Instructions
    } else if (step === 5) {
      if (!receiptFile) {
        fileInputRef.current.click();
      } else {
        handleCompleteBooking();
      }
    }
  };

  const handleAcceptTc = () => {
    if (agreedToTc) {
      setShowTcModal(false);
      setStep(4); // Advance to Payment
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setReceiptFile(e.target.files[0]);
    }
  };

  const toggleAmenities = (roomId) => {
    setExpandedRoomId(prev => (prev === roomId ? null : roomId));
  };

  // --- FINAL FIREBASE SUBMISSION ---
  const handleCompleteBooking = async () => {
    setIsSubmitting(true);
    try {
      const generatedResNumber = Math.floor(Math.random() * 9000000000000) + 1000000000000;
      setReservationNumber(generatedResNumber.toString());

      const bookingData = {
        reservationNumber: generatedResNumber.toString(),
        checkInDate: searchParams.checkIn,
        checkOutDate: searchParams.checkOut,
        genericGuestCount: genericGuestCount, 
        cartItems: cart,
        financials: {
          subtotal: subtotal,
          taxes: taxes,
          total: total,
          depositRequired: deposit
        },
        paymentMethod: paymentMethod,
        status: 'Pending Booking', 
        receiptFileName: receiptFile ? receiptFile.name : null, 
        createdAt: new Date().toISOString()
      };

      await addDoc(collection(db, 'bookings'), bookingData);
      setStep(5);
      
    } catch (error) {
      console.error("Error saving booking: ", error);
      alert("Failed to complete booking. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- RENDER SUCCESS SCREEN (STEP 5) ---
  if (step === 5) {
    return (
      <div className="results-page-wrapper success-page-wrapper">
        <div className="success-card">
          <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <h1 className="success-title">Thank you for your order!</h1>
          <p className="success-res-number">The reservation number is #{reservationNumber}</p>
          <p className="success-pending-msg"><strong>Reservation pending confirmation.</strong></p>
          <p className="success-email-msg">Check your e-mail or contact the property to confirm your booking.</p>
        </div>
      </div>
    );
  }

  // --- RENDER NORMAL FLOW (STEPS 1-4) ---
  return (
    <div className="results-page-wrapper">
      
      {/* TOP FLOATING DATE BAR */}
      {step !== 4 && (
        <div className="top-date-bar">
          <div className="date-display">
            <div className="calendar-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <span className="date-text">{searchParams.checkIn}</span>
            <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
            <span className="date-text">{searchParams.checkOut}</span>
          </div>
          <button className="promo-btn">Promo Code</button>
        </div>
      )}

      <div className="results-layout-container">
        
        {/* LEFT COLUMN: DYNAMIC BASED ON STEP */}
        <div className="rooms-column">
          
          {step === 1 && (
            isLoadingRooms ? (
              <p className="loading-text">Loading available suites...</p>
            ) : (
              availableRooms.map(room => (
                <div className="horizontal-room-card" key={room.id}>
                  <div className="card-top-content">
                    <div className="card-image-wrapper">
                      <img src={room.image || 'https://via.placeholder.com/300x200'} alt={room.title} />
                      <span className="image-badge">BEDROOM</span>
                    </div>

                    <div className="card-details-wrapper">
                      <div className="card-text-content">
                        <h3>{room.title}</h3>
                        <p>{room.description}</p>
                      </div>

                      <div className="card-action-row">
                        <div className="price-block">
                          <span className="strikethrough-price">{formatCurrency(Number(room.oldPrice || 4200))}</span>
                          <div className="current-price-row">
                            <span className="large-price">{formatCurrency(Number(room.price || 2940))}</span>
                            <span className="night-label">1 Night</span>
                          </div>
                        </div>
                        
                        <div className="add-button-container">
                          <button className="add-btn" onClick={() => openModal(room)}>Add</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AMENITIES TOGGLE BAR */}
                  <div 
                    className="card-bottom-bar" 
                    onClick={() => toggleAmenities(room.id)}
                    style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <span>View Amenities and Details</span>
                    <svg 
                      style={{ transform: expandedRoomId === room.id ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }} 
                      width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>

                  {/* EXPANDABLE AMENITIES DROPDOWN */}
                  {expandedRoomId === room.id && (
                    <div className="amenities-dropdown-content" style={{ padding: '20px', backgroundColor: '#f9fafa', borderTop: '1px solid #eee' }}>
                      <h4 style={{ margin: '0 0 15px 0', color: '#333' }}>Amenities:</h4>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
                        {AMENITIES_LIST.map((amenity, idx) => (
                          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="#0b8471">
                              <circle cx="12" cy="12" r="10" />
                              <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span style={{ fontSize: '14px', color: '#444' }}>{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              ))
            )
          )}

          {step === 2 && (
            <div className="step-two-container">
              {/* Add-ons Section */}
              <div className="white-panel">
                <div className="panel-header-back" onClick={() => setStep(1)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                  <h2>Add-ons and Extras</h2>
                </div>
                <p className="panel-subtitle">Enhance your stay with our special perks & upgrades.<br/>Add-ons are on a per-room basis, please select the items individually for each accommodation below.</p>
                
                <h4 className="addon-room-heading">1 Bedroom Suite w/ Pool View (58sqm)</h4>
                
                {/* Breakfast Package card */}
                <div className="addon-card">
                  <div className="addon-img-container">
                    <img src="/src/assets/52.png" alt="Breakfast Package" />
                  </div>
                  <div className="addon-details">
                    <h3>Breakfast Package</h3>
                    <p className="addon-rate"><strong>250.00</strong> Per Guest Per Night</p>
                    
                    <p className="addon-availability-label">Available on</p>
                    <div className="days-pills" style={{ display: 'flex', gap: '8px', marginBottom: '15px' }}>
                      {DAYS_OF_WEEK.map(day => {
                        const isSelected = selectedBreakfastDays.includes(day);
                        return (
                          <span 
                            key={day} 
                            className="day-pill" 
                            onClick={() => toggleBreakfastDay(day)}
                            style={{
                              cursor: 'pointer',
                              padding: '5px 12px',
                              borderRadius: '20px',
                              border: isSelected ? '1px solid #0b4d54' : '1px solid #ccc',
                              backgroundColor: isSelected ? '#0b4d54' : 'transparent',
                              color: isSelected ? '#fff' : '#555',
                              fontSize: '13px',
                              userSelect: 'none',
                              transition: 'all 0.2s ease-in-out'
                            }}
                          >
                            {day}
                          </span>
                        )
                      })}
                    </div>

                    <div className="addon-footer">
                      <div className="addon-total">
                        <strong>500.00</strong> <span>Total</span>
                      </div>
                      <button 
                        className="action-btn-dark" 
                        onClick={() => openAddonQuantityModal({ 
                          title: 'Breakfast Package', 
                          price: 250, 
                          selectedDays: selectedBreakfastDays 
                        }, 'addon')}
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guest Addon Section */}
              <div className="white-panel generic-guest-panel" style={{ marginTop: '20px' }}>
                <h4 className="addon-room-heading">Guest</h4>
                <div className="addon-card generic-guest-card">
                  <div className="addon-img-container">
                    <img src="/src/assets/32.png" alt="Guest addon banner" />
                  </div>
                  <div className="addon-details">
                    <h3>Guest</h3>
                    <p className="addon-rate"><strong>1,200.00</strong> Per Guest Per Night</p>
                    
                    <div className="addon-footer">
                      <div className="addon-total">
                        <strong>1,200.00</strong> <span>Total</span>
                      </div>
                      <button 
                        className="action-btn-dark" 
                        onClick={() => openAddonQuantityModal(guestAddonData, 'guest')} 
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {step === 3 && (
            <div className="step-three-container">
               <div className="white-panel payment-panel">
                  <div className="panel-header-back" onClick={() => setStep(2)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                    <h2>Payment</h2>
                  </div>
                  
                  {['Bank Transfer', 'Paypal', 'Gcash', 'Paymaya', 'Credit/Debit Card'].map(method => (
                    <label key={method} className="payment-option-row">
                      <div className="payment-option-left">
                        <input 
                          type="radio" 
                          name="paymentMethod" 
                          value={method} 
                          checked={paymentMethod === method}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                        />
                        <span className="payment-label-text">{method}</span>
                      </div>
                      <div className="payment-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="6" width="20" height="12" rx="2"></rect>
                          <circle cx="12" cy="12" r="2"></circle>
                          <path d="M6 12h.01M18 12h.01"></path>
                        </svg>
                      </div>
                    </label>
                  ))}
               </div>
            </div>
          )}

          {step === 4 && (
            <div className="step-four-container">
              <div className="s4-dates-header">
                <div className="s4-date-item">
                  <div className="s4-date-label">Check-in</div>
                  <div className="s4-date-value">{searchParams.checkIn}</div>
                </div>
                <svg className="s4-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
                <div className="s4-date-item">
                  <div className="s4-date-label">Check-out</div>
                  <div className="s4-date-value">{searchParams.checkOut}</div>
                </div>
              </div>

          <div className="s4-box accom-box">
                <div className="s4-box-header">Accommodations</div>
                <div className="s4-box-content" style={{ padding: '20px' }}>
                  {cart.filter(item => !item.isAddOn).map((item, index) => (
                    <div 
                      className="s4-room-row" 
                      key={index} 
                      style={{ 
                        display: 'flex', 
                        gap: '20px', 
                        alignItems: 'center',
                        marginBottom: index !== cart.length - 1 ? '20px' : '0'
                      }}
                    >
                      <img 
                        src={item.image || 'https://via.placeholder.com/150x100'} 
                        alt={item.title} 
                        style={{ 
                          width: '180px', 
                          height: '120px', 
                          objectFit: 'cover', 
                          borderRadius: '12px' 
                        }} 
                      />
                      <div className="s4-room-details" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <h4 style={{ margin: '0 0 4px 0', fontSize: '16px', fontWeight: 'bold', color: '#000' }}>
                          {item.title}
                        </h4>
                        
                        {/* Render User Inputs from Popover Form */}
                        {item.selections && (
                          <>
                            <span style={{ color: '#666', fontSize: '14px' }}>
                              {item.selections.name}
                            </span>
                            <span style={{ color: '#888', fontSize: '14px', textDecoration: 'underline' }}>
                              {item.selections.email}
                            </span>
                            <span style={{ color: '#666', fontSize: '14px' }}>
                              {item.selections.contact}
                            </span>
                          </>
                        )}
                        
                        {/* Render Guest Count from Search Params */}
                        <span style={{ color: '#888', fontSize: '14px', marginTop: '4px' }}>
                          Adults: {searchParams?.adults || 0} &nbsp;&nbsp; Kids: {searchParams?.kids || 0}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="s4-box instr-box">
                <div className="s4-box-header">{paymentMethod} Instructions</div>
                <div className="s4-box-content s4-instructions">
                  <p>Please deposit 50% downpayment to guarantee your reservation to the ff bank accounts and email the deposit slip to info@coralpoint.asia.</p>
                  <p>Please scan the QR Code to pay via Gcash, Bank Transfer or many other available methods.</p>
                  
                  <div className="s4-qr-section">
                    <img src="src/assets/QR-Code.png" alt="QR Code" className="s4-qr-img" />
                  </div>

                  <p>Or you may deposit directly to:</p>
                  <p>
                    Bank Name: EASTWEST<br/>
                    Account Name: MACTAN SOUTH GATE HOLDINGS, INC.<br/>
                    Account No: 200061756239<br/>
                    Branch: 2115-CEBU-LAPU LAPU
                  </p>
                  <p style={{marginTop: '20px'}}>For any questions, please contact us at info@coralpoint.asia</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: RESERVATION SUMMARY */}
        <div className="cart-sidebar">
          {cart.length === 0 ? (
            <div className="empty-cart-state">
              <div className="cart-image-placeholder"></div>
              <h3 className="empty-cart-text">Accommodations Added</h3>
            </div>
          ) : (
            <div className="reservation-summary">
              <h2 className="summary-title">Reservation Summary</h2>
              
              <div className="summary-dates">
                <span>{searchParams.checkIn}</span>
                <svg className="summary-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
                <span>{searchParams.checkOut}</span>
              </div>

              <hr className="summary-divider" />

              <div className="summary-items-list">
                {cart.map((item) => (
                  <div key={item.cartId} className="summary-item">
                    <div className="summary-item-header">
                      <span className="item-name">{item.title}</span>
                      <span className="item-price">{formatCurrency(Number(item.price) * item.quantity)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <hr className="summary-divider" />

              <div className="summary-totals">
                <div className="totals-row">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="totals-row">
                  <span>Taxes and fees</span>
                  <span>{formatCurrency(taxes)}</span>
                </div>
                <div className="totals-row bold-total">
                  <span>Total</span>
                  <span>PHP {formatCurrency(total)}</span>
                </div>
              </div>

              <hr className="summary-divider" />

              <div className="totals-row deposit-row">
                <span>Deposit</span>
                <span>PHP {formatCurrency(deposit)}</span>
              </div>

              <input 
                type="file" 
                accept="image/*" 
                ref={fileInputRef} 
                style={{ display: 'none' }} 
                onChange={handleFileChange} 
              />

              <button 
                className="book-now-btn" 
                onClick={handleContinue}
                disabled={isSubmitting}
              >
                {step === 4 
                  ? (receiptFile ? (isSubmitting ? "Submitting..." : "Complete Booking") : "Upload Receipt") 
                  : "Continue"}
              </button>
              
              {step === 4 && receiptFile && (
                <div style={{textAlign:'center', marginTop: '10px', fontSize: '13px', color: '#0b4d54'}}>
                  ✅ {receiptFile.name} attached
                </div>
              )}
            </div>
          )}
        </div>
      </div>

    {/* --- ADD ROOM MODAL --- */}
      {selectedRoom && (
        <div className="modal-overlay" onClick={closeModal} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000 }}>
          <div className="booking-modal-content" onClick={(e) => e.stopPropagation()} style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '12px', width: '100%', maxWidth: '400px', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
            
            <div style={{ backgroundColor: '#eaeaea', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 'bold' }}>Quantity</span>
                <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#fff', borderRadius: '20px', padding: '2px 10px' }}>
                  <button style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', padding: '0 5px' }} onClick={() => updatePopoverForm('quantity', -1)}>-</button>
                  <span style={{ margin: '0 10px', fontWeight: 'bold' }}>{popoverForm.quantity}</span>
                  <button style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', padding: '0 5px' }} onClick={() => updatePopoverForm('quantity', 1)}>+</button>
                </div>
              </div>
              <div style={{ textAlign: 'right', fontSize: '12px', color: '#888', marginTop: '5px' }}>Max: 5</div>
            </div>

            <button 
              onClick={handleConfirmAdd}
              style={{ width: '100%', padding: '12px', backgroundColor: '#0b8471', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}
            >
              Add to Reservation
            </button>
          </div>
        </div>
      )}

      {/* --- ADDONS / GUEST QUANTITY MODAL (image_5.png style) --- */}
    {quantityModalState.isOpen && (
        <div 
          className="modal-overlay" 
          onClick={() => setQuantityModalState({ isOpen: false, targetType: null, itemData: null })} 
          style={{ 
            display: 'flex', 
            justifyContent: 'center', /* Centers horizontally */
            alignItems: 'center',     /* Centers vertically */
            position: 'fixed', 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0, 
            backgroundColor: 'rgba(0,0,0,0.5)', 
            zIndex: 1000 
          }}
        >
          <div 
            className="quantity-modal-content" 
            onClick={(e) => e.stopPropagation()} 
            style={{ 
              backgroundColor: '#fff', 
              padding: '25px', 
              borderRadius: '20px', /* Nice rounded corners */
              width: '90%', 
              maxWidth: '350px', 
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}
          >
            
            <h3 style={{ margin: '0 0 20px 0', fontSize: '18px' }}>Select Quantity</h3>

            <div style={{ backgroundColor: '#f9fafa', padding: '15px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                <span style={{ fontWeight: '500', fontSize: '16px' }}>Quantity</span>
                <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#fff', borderRadius: '20px', padding: '5px 12px', border: '1px solid #ddd' }}>
                    <button style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer', padding: '0 8px', color: '#0b4d54' }} onClick={() => updateTempQuantity(-1)}>-</button>
                    <span style={{ margin: '0 15px', fontWeight: '600', fontSize: '18px', width: '30px', textAlign: 'center' }}>{tempQuantity}</span>
                    <button style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer', padding: '0 8px', color: '#0b4d54' }} onClick={() => updateTempQuantity(1)}>+</button>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button 
                onClick={() => setQuantityModalState({ isOpen: false, targetType: null, itemData: null })} 
                style={{ padding: '10px 20px', border: '1px solid #ccc', borderRadius: '20px', backgroundColor: '#fff', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }}
              >
                Cancel
              </button>
              <button 
                onClick={confirmAddWithQuantity} 
                style={{ padding: '10px 20px', border: 'none', borderRadius: '20px', backgroundColor: '#0b4d54', color: '#fff', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }}
              >
                Confirm
              </button>
            </div>

          </div>
        </div>
      )}

      {/* --- TERMS AND CONDITIONS MODAL --- */}
      {showTcModal && (
        <div className="modal-overlay" onClick={() => setShowTcModal(false)}>
          <div className="tc-modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 className="tc-title">Terms and Conditions</h2>
            
            <div className="tc-scroll-area">
              <div className="tc-section">
                <h3>Check-In and Check-Out Policies</h3>
                <ul>
                  <li>Check-in: 3:00 PM</li>
                  <li>Check-out: 12:00 PM</li>
                </ul>
              </div>

              <div className="tc-section">
                <h3>Cancellation Policy</h3>
                <ul>
                  <li>Any cancellation received within 7 days prior to arrival date will incur the first night charge.</li>
                  <li>Failure to arrive at your hotel or property will be treated as a No-Show and will incur the first night charge (Property policy).</li>
                </ul>
              </div>

              <div className="tc-section">
                <h3>Terms and Conditions</h3>
                <p className="tc-sub-bold">IMPORTANT HOUSE RULES AND RESERVATION POLICIES</p>
                <p className="tc-sub-bold">House Rules</p>
                <ul>
                  <li>No visitors, speakers, or pets are allowed inside the premises.</li>
                  <li>Security Deposit: A cash deposit of PHP 1,000.00 per room is required upon check-in to cover any incidental or security-related concerns.</li>
                  <li>Children Policy: Children 10 years old and below may stay free of charge.</li>
                  <li>Smoking Policy: Smoking is allowed only on room balconies and in designated smoking areas.</li>
                  <li>Valuables: Please do not leave valuables unattended in pool or beach areas. The hotel is not liable for any loss or damage.</li>
                </ul>
                
                <p className="tc-sub-bold">Exclusive Amenities</p>
                <ul>
                  <li>Infinity Pool</li>
                  <li>Saltwater Pool (currently under renovation until further notice)</li>
                  <li>Private Beach Access (2–3 minutes walking distance; across Coralpoint Residence)</li>
                  <li>Ocean Access</li>
                  <li>Private Lagoon</li>
                </ul>

                <p className="tc-sub-bold">Reservation & Payment</p>
                <ul>
                  <li>A 50% deposit is required to confirm your reservation.</li>
                  <li>Email a copy of your deposit slip to info@coralpointgardens.com for verification.</li>
                </ul>
              </div>
            </div>

            <div className="tc-footer">
              <label className="tc-checkbox-container">
                <input 
                  type="checkbox" 
                  checked={agreedToTc} 
                  onChange={(e) => setAgreedToTc(e.target.checked)} 
                />
                <span className="tc-checkmark"></span>
                <span className="tc-checkbox-label">I agree to the Terms and Conditions</span>
              </label>
              <button 
                className={`action-btn-dark tc-proceed-btn ${!agreedToTc ? 'disabled' : ''}`} 
                onClick={handleAcceptTc}
                disabled={!agreedToTc}
              >
                Proceed
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default RoomResultPage;