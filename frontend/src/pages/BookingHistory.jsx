import { useEffect, useState } from "react";
import axios from "axios";
import "../css/BookingHistory.css";

function BookingHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const token = localStorage.getItem("access");

    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/bookings/history/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings(response.data);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const handleCancel = async (bookingId) => {
    const token = localStorage.getItem("access");

    try {
      await axios.patch(
        `http://127.0.0.1:8000/api/bookings/cancel/${bookingId}/`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking.id === bookingId
            ? { ...booking, status: "Cancelled" }
            : booking
        )
      );

      alert("Booking cancelled successfully");
    } catch (error) {
      console.log(error.response?.data);
      alert(
        error.response?.data?.error ||
          "Failed to cancel booking"
      );
    }
  };

  const handleDownload = async (bookingId) => {
    const token = localStorage.getItem("access");

    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/api/bookings/ticket/${bookingId}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          responseType: "blob",
        }
      );

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");

      link.href = url;

      link.setAttribute(
        "download",
        `ticket_${bookingId}.pdf`
      );

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.log(error.response?.data);

      alert(
        error.response?.data?.error ||
          "Failed to download ticket"
      );
    }
  };

  return (
    <div className="history-container">
      <h2>Booking History</h2>

      {bookings.length === 0 ? (
        <div className="no-bookings">
          <p>No bookings found.</p>
        </div>
      ) : (
        bookings.map((booking) => (
          <div
            className="booking-card"
            key={booking.id}
          >
            <h3>{booking.train_name}</h3>

            <p>
              <strong>Passengers:</strong>{" "}
              {booking.passengers}
            </p>

            <p>
              <strong>Amount:</strong> ₹
              {booking.total_amount}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {booking.status}
            </p>

            <div className="button-group">
              <button
                className="cancel-btn"
                onClick={() =>
                  handleCancel(booking.id)
                }
                disabled={
                  booking.status ===
                  "Cancelled"
                }
              >
                {booking.status ===
                "Cancelled"
                  ? "Cancelled"
                  : "Cancel Booking"}
              </button>

              <button
                className="download-btn"
                onClick={() =>
                  handleDownload(booking.id)
                }
                disabled={
                  booking.status ===
                  "Cancelled"
                }
              >
                Download Ticket
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default BookingHistory;