import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import '../style/Event.css'
export default function EventList({ userId }) {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/events")
      .then((res) => {
        const eventArray = Array.isArray(res.data) ? res.data : res.data.events || [];
        setEvents(eventArray);
      })
      .catch((err) => {
        console.error(err);
          alert(err.response?.data || err.message);
          navigate("/login");
      });
  });

  return (
    <div>
      <h2>Events</h2>

      {events.length === 0 && <p>No events available.</p>}
    <div className="Enents">
      {events.map((event) => {
        const availableTickets = Array.isArray(event.seats)
          ? event.seats.filter((seat) => !seat.booked).length
          : 0;

        return (
          <div className="onevent"
            key={event.id}
            onClick={() => navigate(`/book/${event.id}`)}
          >
            <h3>{event.name}</h3>
            <p>
              <strong>Location:</strong> {event.location} <br />
              <strong>Time:</strong> {event.time} <br />
              <strong>Available Tickets:</strong> {availableTickets}
            </p>
          </div>
        );
      })}
      </div>
    </div>
  );
}
