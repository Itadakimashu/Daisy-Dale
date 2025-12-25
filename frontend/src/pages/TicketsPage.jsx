import { useState, useEffect } from "react";
import { FaBus, FaTrain, FaPlane } from "react-icons/fa";
import { transportAPI } from "../services/api";
import { useNavigate } from "react-router";

const TicketsPage = () => {
  const [ticketType, setTicketType] = useState("Bus");
  const [transports, setTransports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTransports = async () => {
      try {
        setLoading(true);
        const response = await transportAPI.getByType(ticketType);
        setTransports(response.data || []);
      } catch (err) {
        console.error("Error fetching transport:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransports();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    const from = e.target.elements.from.value;
    const to = e.target.elements.to.value;
    const response = await transportAPI.getByDestination(ticketType, from, to);
    setTransports(response.data || []);
  };

  const handleTicketType = async (type) => {
    await setTicketType(type);
    const response = await transportAPI.getByType(type);
    setTransports(response.data || []);
  };

  return (
    <div className="min-h-screen bg-base-200 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8">
          Book Your Tickets
        </h1>

        {/* Ticket Type Selector */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => handleTicketType("Bus")}
            className={`btn ${
              ticketType === "Bus" ? "btn-secondary text-white" : "btn-outline"
            }`}
          >
            <FaBus /> Bus
          </button>
          <button
            onClick={() => handleTicketType("Train")}
            className={`btn ${
              ticketType === "Train"
                ? "btn-secondary text-white"
                : "btn-outline"
            }`}
          >
            <FaTrain /> Train
          </button>
          <button
            onClick={() => handleTicketType("Flight")}
            className={`btn ${
              ticketType === "Flight"
                ? "btn-secondary text-white"
                : "btn-outline"
            }`}
          >
            <FaPlane /> Flight
          </button>
        </div>

        {/* Booking Form */}
        <form
          onSubmit={handleSearch}
          className="card bg-base-100 shadow-xl max-w-4xl mx-auto"
        >
          <div className="card-body">
            <h2 className="card-title text-2xl mb-4">
              Book {ticketType.charAt(0).toUpperCase() + ticketType.slice(1)}{" "}
              Ticket
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">From</span>
                </label>
                <input
                  type="text"
                  placeholder="Departure city"
                  className="input input-bordered"
                  name="from"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">To</span>
                </label>
                <input
                  type="text"
                  placeholder="Destination city"
                  className="input input-bordered"
                  name="to"
                  required
                />
              </div>
            </div>

            <div className="card-actions justify-end mt-6">
              <button className="btn btn-secondary text-white" type="submit">
                Search{" "}
                {ticketType.charAt(0).toUpperCase() + ticketType.slice(1)}s
              </button>
            </div>
          </div>
        </form>

        {/* Available Tickets */}
        <div className="mt-12 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-6">Available {ticketType}'s</h3>

          {loading ? (
            <div className="text-center py-12">
              <span className="loading loading-spinner loading-lg"></span>
            </div>
          ) : transports.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">
                No {ticketType.toLowerCase()}s found for the selected route.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {transports.map((transport) => (
                <div
                  key={transport.transport_id}
                  className="card bg-base-100 shadow-lg"
                >
                  <div className="card-body">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-bold text-lg">
                          {transport.operator_name}
                        </h4>
                        <p className="text-gray-600">
                          {transport.from_location} → {transport.to_location}
                        </p>
                        <p className="text-sm">
                          Departure: {transport.departure_time} | Arrival:{" "}
                          {transport.arrival_time}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-secondary">
                          ৳ {transport.price}
                        </p>
                        <button
                          onClick={() =>
                            navigate(`/tickets/${transport.transport_id}`)
                          }
                          className="btn btn-secondary btn-sm mt-2 text-white"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketsPage;
