import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "../css/SearchTrain.css";

function SearchTrain() {
  const navigate = useNavigate();

  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchTrains = async () => {
    setLoading(true);

    try {
      const response = await api.get(
        `trains/search/?source=${source}&destination=${destination}`
      );

      setTrains(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch trains");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="search-container">
        <h2>Search Trains</h2>

        <div className="search-box">
          <input
            type="text"
            placeholder="Source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />

          <input
            type="text"
            placeholder="Destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />

          <input
            type="number"
            min="1"
            value={passengers}
            onChange={(e) =>
              setPassengers(e.target.value)
            }
          />

          <button onClick={searchTrains}>
            {loading
              ? "Searching..."
              : "Search"}
          </button>
        </div>

        <div className="train-list">
          {trains.length === 0 ? (
            <p className="no-trains">
              No trains found
            </p>
          ) : (
            trains.map((train) => (
              <div
                className="train-card"
                key={train.id}
              >
                <h3>{train.train_name}</h3>

                <p>
                  <strong>
                    Train No:
                  </strong>{" "}
                  {train.train_number}
                </p>

                <p>
                  <strong>
                    Route:
                  </strong>{" "}
                  {train.source}
                  {" → "}
                  {train.destination}
                </p>

                <p>
                  <strong>
                    Departure:
                  </strong>{" "}
                  {train.departure_time}
                </p>

                <p>
                  <strong>
                    Arrival:
                  </strong>{" "}
                  {train.arrival_time}
                </p>

                <p>
                  <strong>
                    Available Seats:
                  </strong>{" "}
                  {train.available_seats}
                </p>

                <p>
                  <strong>
                    Ticket Price:
                  </strong>{" "}
                  ₹{train.price}
                </p>

                <button
                  onClick={() =>
                    navigate("/payment", {
                      state: {
                        trainId: train.id,
                        passengers,
                        amount:
                          train.price *
                          passengers,
                        trainName:
                          train.train_name,
                      },
                    })
                  }
                >
                  Book Ticket
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default SearchTrain;