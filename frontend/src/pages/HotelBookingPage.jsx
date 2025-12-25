import { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router";
import { FaCalendar, FaBed, FaUsers, FaArrowLeft } from "react-icons/fa";
import { hotelsAPI } from "../services/api";
import { AuthContext } from "../provider/AuthProvider";

const HotelBookingPage = () => {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotelData, setHotelData] = useState({});
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    check_in_date: "",
    check_out_date: "",
    num_rooms: 1,
    num_guests: 1,
    special_requests: "",
  });

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    window.scrollTo(0, 0);
    const fetchHotel = async () => {
      try {
        const response = await hotelsAPI.getAll();
        const hotel = response.data.find((h) => h.hotel_id == id);
        setHotelData(hotel || {});
        setLoading(false);
      } catch (err) {
        console.error("Error fetching hotel:", err);
        alert("Failed to load hotel data: " + err.message);
        setLoading(false);
      }
    };

    fetchHotel();
  }, [id, user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const calculateNights = () => {
    if (formData.check_in_date && formData.check_out_date) {
      const checkIn = new Date(formData.check_in_date);
      const checkOut = new Date(formData.check_out_date);
      const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
      return nights > 0 ? nights : 0;
    }
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      navigate("/login");
      return;
    }

    const nights = calculateNights();
    if (nights <= 0) {
      alert("Check-out date must be after check-in date");
      return;
    }

    const bookingData = {
      user_id: user.user_id,
      hotel_id: parseInt(id),
      check_in_date: formData.check_in_date,
      check_out_date: formData.check_out_date,
      num_rooms: parseInt(formData.num_rooms),
      num_guests: parseInt(formData.num_guests),
      special_requests: formData.special_requests,
    };

    console.log("Hotel Booking Data:", bookingData);

    hotelsAPI
      .bookHotel(bookingData)
      .then(() => {
        alert("Hotel booking successful!");
        navigate("/hotels");
      })
      .catch((err) => {
        console.error("Booking failed:", err);
        alert("Booking failed: " + (err.message || err.error));
      });
  };

  const nights = calculateNights();
  const totalPrice =
    parseFloat(hotelData.price_per_night || 0) *
    parseInt(formData.num_rooms) *
    nights;

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <button
          onClick={() => navigate("/hotels")}
          className="btn btn-ghost mb-6"
        >
          <FaArrowLeft className="mr-2" />
          Back to Hotels
        </button>

        <div className="bg-base-100 rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold mb-6">Book Hotel Room</h1>

          {/* Hotel Details */}
          <div className="bg-base-200 p-6 rounded-lg mb-8">
            <h2 className="font-semibold text-2xl mb-3">{hotelData.name}</h2>
            <p className="text-gray-600 mb-4">{hotelData.destination_name}</p>
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <span className="text-sm text-gray-500">Rating</span>
                <p className="font-semibold">{hotelData.rating}/5</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Price per night</span>
                <p className="text-2xl font-bold text-secondary">
                  ৳{hotelData.price_per_night}
                </p>
              </div>
            </div>

            {/* Amenities */}
            {hotelData.amenities && (
              <div className="mt-4">
                <span className="text-sm text-gray-500 block mb-2">
                  Amenities
                </span>
                <div className="flex flex-wrap gap-2">
                  {JSON.parse(hotelData.amenities).map((amenity, i) => (
                    <span key={i} className="badge badge-outline">
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Booking Form */}
          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    <FaCalendar className="inline mr-2" />
                    Check-in Date
                  </span>
                </label>
                <input
                  type="date"
                  name="check_in_date"
                  value={formData.check_in_date}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    <FaCalendar className="inline mr-2" />
                    Check-out Date
                  </span>
                </label>
                <input
                  type="date"
                  name="check_out_date"
                  value={formData.check_out_date}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  min={
                    formData.check_in_date ||
                    new Date().toISOString().split("T")[0]
                  }
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    <FaBed className="inline mr-2" />
                    Number of Rooms
                  </span>
                </label>
                <input
                  type="number"
                  name="num_rooms"
                  value={formData.num_rooms}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    <FaUsers className="inline mr-2" />
                    Number of Guests
                  </span>
                </label>
                <input
                  type="number"
                  name="num_guests"
                  value={formData.num_guests}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  min="1"
                  max="20"
                  required
                />
              </div>
            </div>

            <div className="form-control mb-8">
              <label className="label">
                <span className="label-text font-semibold">
                  Special Requests (Optional)
                </span>
              </label>
              <textarea
                name="special_requests"
                value={formData.special_requests}
                onChange={handleInputChange}
                className="textarea textarea-bordered h-24"
                placeholder="Any special requests or preferences..."
              ></textarea>
            </div>

            {/* Total Price Summary */}
            <div className="bg-secondary/10 p-6 rounded-lg mb-8">
              <h3 className="font-bold text-lg mb-4">Booking Summary</h3>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>Price per night</span>
                  <span className="font-semibold">
                    ৳{hotelData.price_per_night}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span>Number of nights</span>
                  <span className="font-semibold">{nights}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span>Number of rooms</span>
                  <span className="font-semibold">{formData.num_rooms}</span>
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
                onClick={() => navigate("/hotels")}
                className="btn btn-ghost"
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-secondary text-white">
                Confirm Booking
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HotelBookingPage;
