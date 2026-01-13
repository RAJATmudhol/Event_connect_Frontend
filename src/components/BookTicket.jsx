import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import "../style/Booking.css";  
import { useNavigate } from "react-router-dom";
export default function BookingPage() {
   const navigate = useNavigate();


  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const loggedInEmail = localStorage.getItem("email");

  useEffect(() => {
    api
      .get(`/events/${eventId}`)
      .then((res) => {
        setEvent(res.data);
      })
      .catch((err) => {
          navigate("/login");
        console.error(err);
        alert(err.response?.data || err.message);
        
      });
  }, [eventId,navigate]);

  const toggleSeat = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((id) => id !== seatId));
    } else {
      if (selectedSeats.length >= 5) {
        alert("You can select up to 5 seats");
        return;
      }
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleBook = async () => {
    if (selectedSeats.length === 0) {
      alert("Select at least 1 seat");
      return;
    }

    try {
      await api.post("/event/seat/booking", {
        eventId: event.id,
        seats: selectedSeats,
      });

      alert("Booking successful!");

      const refreshed = await api.get(`/events/${eventId}`);
      setEvent(refreshed.data);
      setSelectedSeats([]);
    } catch (err) {
      alert(err.response?.data || err.message);
     
    }
  };

  if (!event) return <p>Loading event...</p>;

  const sortedSeats = [...event.seats].sort((a, b) =>
    a.seatNumber.localeCompare(b.seatNumber)
  );

  return (
    <div className="container">
      <h2>Book Seats for {event.name}</h2>

      <p className="details">
        <strong>Location:</strong> {event.location} <br />
        <strong>Time:</strong> {event.time}
      </p>

      <div className="seat_list">
        {sortedSeats.map((seat) => {
          let seatClass = "seat free";

          if (seat.booked) {
            seatClass =
              seat.bookedUser === loggedInEmail
                ? "seat booked-by-user"
                : "seat booked";
          } else if (selectedSeats.includes(seat.id)) {
            seatClass = "seat selected";
          }

          return (
            <div
              key={seat.id}
              className={seatClass}
              onClick={() => !seat.booked && toggleSeat(seat.id)}
            >
              {seat.seatNumber.replace("Seat-", "")}
            </div>
          );
        })}
      </div>

      <button className="book-button" onClick={handleBook}>
        Book Selected Seats ({selectedSeats.length})
      </button>
    </div>
  );
}