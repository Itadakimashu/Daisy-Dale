import { use, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { FaCalendar, FaUsers, FaArrowLeft } from "react-icons/fa";
import { transportAPI } from "../services/api";
import TransportDetails from "../components/BookTicketsPage/TransportDetails";
import { AuthContext } from "../provider/AuthProvider";
import { useContext } from "react";

const BookTicketsPage = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [transport, setTransport] = useState({});
  const [availableSeats, setAvailableSeats] = useState(0);
  const [formData, setFormData] = useState({
    journey_date: "",
    num_passengers: 1,
    seat_numbers: "",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!user) {
      navigate("/login");
      return;
    }
    const fetchTransportById = async () => {
      const response = await transportAPI.getById(id);
      setTransport(response.data);
    };
    fetchTransportById();
  }, [id]);

  const handleInputChange = async (e) => {
    const { name, value } = e.target;
    if (name === "journey_date") {
      const response = await transportAPI.getAvailableSeats(
        transport.transport_id,
        value
      );
      console.log(response.data.available_seats);
      setAvailableSeats(response.data.available_seats);
    }
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingData = {
      transport_id: parseInt(id),
      user_id: user.user_id,
      journey_date: formData.journey_date,
      num_passengers: parseInt(formData.num_passengers),
      total_price: transport.price * parseInt(formData.num_passengers),
    };
    transportAPI.bookTicket(bookingData);
    alert("Ticket booking successful!");
    navigate("/tickets");
  };
  const totalPrice = transport.price * parseInt(formData.num_passengers);

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <button
          onClick={() => navigate("/tickets")}
          className="btn btn-ghost mb-6"
        >
          <FaArrowLeft className="mr-2" />
          Back to Tickets
        </button>

        <div className="bg-base-100 rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold mb-6">Book Ticket</h1>

          {/* Transport Details */}
          <TransportDetails transport={transport} />

          {/* Booking Form */}
          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    <FaCalendar className="inline mr-2" />
                    Journey Date
                  </span>
                </label>
                <input
                  type="date"
                  name="journey_date"
                  value={formData.journey_date}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    <FaUsers className="inline mr-2" />
                    Number of Passengers
                  </span>
                </label>
                <input
                  type="number"
                  name="num_passengers"
                  value={formData.num_passengers}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  min="1"
                  max="40"
                  required
                />
                <label className="label">
                  <span className="label-text-alt">
                    Available: {availableSeats} seats
                  </span>
                </label>
              </div>
            </div>

            {/* Total Price Summary */}
            <div className="bg-secondary/10 p-6 rounded-lg mb-8">
              <h3 className="font-bold text-lg mb-4">Booking Summary</h3>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>Price per seat</span>
                  <span className="font-semibold">৳{transport.price}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span>Number of passengers</span>
                  <span className="font-semibold">
                    {formData.num_passengers}
                  </span>
                </div>

                <div className="divider my-2"></div>

                <div className="flex justify-between items-center text-xl">
                  <span className="font-bold">Total Amount</span>
                  <span className="font-bold text-secondary">
                    ৳{totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-end">
              <button
                type="button"
                onClick={() => navigate("/tickets")}
                className="btn btn-ghost"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-secondary text-white"
                disabled={availableSeats === 0}
              >
                Confirm Booking
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookTicketsPage;
