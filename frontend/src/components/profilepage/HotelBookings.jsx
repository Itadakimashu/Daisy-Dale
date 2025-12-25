import { useState, useEffect } from "react";
import {
  FaHotel,
  FaCalendar,
  FaBed,
  FaUsers,
  FaMapMarkerAlt,
  FaStar,
} from "react-icons/fa";
import { usersAPI } from "../../services/api";

const HotelBookings = ({ userId }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      const response = await usersAPI.getHotelBookings(userId);
      setBookings(response.data);
      setLoading(false);
    };
    fetchBookings();
  }, [userId]);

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
        <FaHotel className="text-6xl text-gray-300 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-600 mb-2">
          No Hotel Bookings Yet
        </h3>
        <p className="text-gray-500">
          Book your first hotel to see your reservations here!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Hotel Bookings</h2>
        <div className="badge badge-lg badge-primary">
          <p>
            {bookings.length} {bookings.length === 1 ? "Booking" : "Bookings"}
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        {bookings.map((booking) => {
          return (
            <div
              key={booking.booking_id}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow"
            >
              <div className="card-body">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Hotel Icon & Name */}
                  <div className="flex items-start gap-4">
                    <div className="bg-base-200 p-4 rounded-lg">
                      <FaHotel className="text-3xl text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">
                        {booking.hotel_name}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                        <FaMapMarkerAlt />
                        <span>{booking.address}</span>
                      </div>
                      {booking.rating && (
                        <div className="flex items-center gap-1 mt-2">
                          <FaStar className="text-yellow-500" />
                          <span className="font-semibold">
                            {booking.rating}
                          </span>
                          <span className="text-xs text-gray-500">/5</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Booking Details */}
                  <div className="flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <FaCalendar className="text-gray-400" />
                        <div>
                          <p className="text-xs text-gray-500">Check-in</p>
                          <p className="font-semibold">
                            {new Date(
                              booking.check_in_date
                            ).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <FaCalendar className="text-gray-400" />
                        <div>
                          <p className="text-xs text-gray-500">Check-out</p>
                          <p className="font-semibold">
                            {new Date(
                              booking.check_out_date
                            ).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <FaBed className="text-gray-400" />
                        <div>
                          <p className="text-xs text-gray-500">Rooms</p>
                          <p className="font-semibold">
                            {booking.num_rooms}{" "}
                            {booking.num_rooms === 1 ? "Room" : "Rooms"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <FaUsers className="text-gray-400" />
                        <div>
                          <p className="text-xs text-gray-500">Guests</p>
                          <p className="font-semibold">{booking.num_guests}</p>
                        </div>
                      </div>
                    </div>

                    <div className="divider my-2"></div>

                    <div className="flex justify-between items-center">
                      <div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-2xl font-bold text-secondary">
                            ৳{booking.total_price}
                          </span>
                        </div>
                      </div>

                      {booking.special_requests && (
                        <div
                          className="tooltip"
                          data-tip={booking.special_requests}
                        >
                          <div className="badge badge-info gap-2">
                            Special Request
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HotelBookings;
