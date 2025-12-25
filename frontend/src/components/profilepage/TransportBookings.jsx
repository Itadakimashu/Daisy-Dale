import { useState, useEffect } from "react";
import {
  FaBus,
  FaTrain,
  FaPlane,
  FaCalendar,
  FaUsers,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { usersAPI } from "../../services/api";

const TransportBookings = ({ userId }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      const response = await usersAPI.getTransportBookings(userId);
      setBookings(response.data);
      setLoading(false);
    };
    fetchBookings();
  }, [userId]);

  const getTransportIcon = (type) => {
    switch (type?.toLowerCase()) {
      case "bus":
        return <FaBus className="text-2xl text-primary" />;
      case "train":
        return <FaTrain className="text-2xl text-secondary" />;
      case "flight":
        return <FaPlane className="text-2xl text-accent" />;
      default:
        return <FaBus className="text-2xl text-gray-600" />;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="text-center py-20">
        <FaBus className="text-6xl text-gray-300 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-600 mb-2">
          No Transport Bookings Yet
        </h3>
        <p className="text-gray-500">
          Book your first trip to see your bookings here!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Transport Bookings</h2>
        <div className="badge badge-lg badge-primary">
          <p>
            {bookings.length} {bookings.length === 1 ? "Booking" : "Bookings"}
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        {bookings.map((booking) => (
          <div
            key={booking.booking_id}
            className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow"
          >
            <div className="card-body">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Transport Icon & Type */}
                <div className="flex items-center gap-4">
                  {getTransportIcon(booking.type)}
                  <div>
                    <h3 className="text-xl font-bold capitalize">
                      {booking.type}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {booking.operator_name}
                    </p>
                  </div>
                </div>

                {/* Route Information */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <FaMapMarkerAlt className="text-primary" />
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-lg">
                        {booking.from_location}
                      </span>
                      <span className="text-gray-400">→</span>
                      <span className="font-semibold text-lg">
                        {booking.to_location}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <FaCalendar className="text-gray-400" />
                      <div>
                        <p className="text-gray-500">Journey Date</p>
                        <p className="font-semibold">
                          {new Date(booking.journey_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <FaUsers className="text-gray-400" />
                      <div>
                        <p className="text-gray-500">Passengers</p>
                        <p className="font-semibold">
                          {booking.num_passengers}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div>
                        <p className="text-gray-500">Ticket Price</p>
                        <p className="font-semibold text-lg text-secondary">
                          ৳{booking.price}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div>
                        <p className="text-gray-500">Total Price</p>
                        <p className="font-semibold text-lg text-secondary">
                          ৳{booking.total_price}
                        </p>
                      </div>
                    </div>
                  </div>

                  {booking.departure_time && (
                    <div className="mt-3 text-sm text-gray-600">
                      <span className="font-medium">Departure:</span>{" "}
                      {booking.departure_time}
                      {booking.arrival_time && (
                        <>
                          {" "}
                          | <span className="font-medium">Arrival:</span>{" "}
                          {booking.arrival_time}
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransportBookings;
