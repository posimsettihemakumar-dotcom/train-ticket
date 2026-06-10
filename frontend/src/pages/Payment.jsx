import { useState } from "react";
import {
  useNavigate,
  useLocation,
} from "react-router-dom";

import api from "../services/api";
import "../css/Payments.css";

function Payment() {
  const [paymentSuccess, setPaymentSuccess] =
    useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const {
    trainId,
    passengers,
  } = location.state || {};

  const handlePayment = async () => {
    try {
      // Create booking after payment
      await api.post(
        "bookings/book/",
        {
          train: trainId,
          passengers: passengers,
        }
      );

      setPaymentSuccess(true);

      setTimeout(() => {
        navigate("/history");
      }, 2500);

    } catch (error) {
      console.log(error.response?.data);
      alert("Booking failed");
    }
  };

  return (
    <div className="payment-container">
      <h2>💳 Payment Methods</h2>

      <div className="cards-row">
        <div className="card visa-card">
          <div className="card-top">
            <span className="chip">💳</span>
            <span className="brand">VISA</span>
          </div>

          <div className="card-number">
            **** **** **** 4567
          </div>

          <div className="card-holder">
            HEMA KUMAR
          </div>
        </div>

        <div className="card master-card">
          <div className="card-top">
            <span className="chip">💳</span>
            <span className="brand">
              MasterCard
            </span>
          </div>

          <div className="card-number">
            **** **** **** 9876
          </div>

          <div className="card-holder">
            HEMA KUMAR
          </div>
        </div>
      </div>

      <button
        className="pay-btn"
        onClick={handlePayment}
      >
        💸 Pay Now
      </button>

      {paymentSuccess && (
        <div className="success-overlay">
          <div className="success-circle">
            ✓
          </div>

          <h3>
            🎉 Payment Successful
          </h3>

          <p>
            Redirecting to Booking
            History...
          </p>
        </div>
      )}
    </div>
  );
}

export default Payment;