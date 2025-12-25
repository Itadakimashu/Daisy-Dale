import { useState, useEffect } from "react";
import {
  FaBox,
  FaCalendar,
  FaUsers,
  FaMapMarkerAlt,
  FaClock,
  FaMoon,
} from "react-icons/fa";

const PackageBookings = ({ userId }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, [userId]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      // TODO: Replace with actual API call
      const response = await fetch(
        `http://localhost:5000/api/users/${userId}/package-bookings`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch bookings");
      }

      const data = await response.json();
      setBookings(data.data || []);
    } catch (err) {
      setError(err.message);
      // Mock data for development
      setBookings([
        {
          booking_id: 1,
          package_name: "Cox's Bazar Beach Paradise",
          destination: "Cox's Bazar",
          start_date: "2025-12-20",
          end_date: "2025-12-23",
          duration_days: 3,
          duration_nights: 2,
          num_people: 4,
          price_per_person: 8500,
          total_price: 34000,
          status: "confirmed",
          payment_status: "paid",
          includes: [
            "Hotel Accommodation",
            "3 Meals Daily",
            "Sightseeing Tours",
            "Airport Transfer",
          ],
          description:
            "Experience the longest natural sea beach in the world with comfort and luxury.",
        },
        {
          booking_id: 2,
          package_name: "Sundarbans Adventure",
          destination: "Sundarbans",
          start_date: "2026-01-15",
          end_date: "2026-01-17",
          duration_days: 2,
          duration_nights: 1,
          num_people: 2,
          price_per_person: 12000,
          total_price: 24000,
          status: "pending",
          payment_status: "pending",
          includes: ["Boat Safari", "Wildlife Guide", "Meals", "Accommodation"],
          description:
            "Explore the world's largest mangrove forest and spot Bengal tigers.",
        },
      ]);
    } finally {
      setLoading(false);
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
        <FaBox className="text-6xl text-gray-300 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-600 mb-2">
          No Package Bookings Yet
        </h3>
        <p className="text-gray-500">
          Book your first tour package to see your trips here!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Package Bookings</h2>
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
                {/* Package Icon & Name */}
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-primary to-secondary p-4 rounded-lg">
                    <FaBox className="text-3xl text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">
                      {booking.package_name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                      <FaMapMarkerAlt />
                      <span>{booking.destination}</span>
                    </div>
                  </div>
                </div>

                {/* Package Details */}
                <div className="flex-1">
                  {booking.description && (
                    <p className="text-sm text-gray-600 mb-4">
                      {booking.description}
                    </p>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <FaCalendar className="text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">Booking Date</p>
                        <p className="font-semibold">
                          {new Date(booking.start_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <FaUsers className="text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">People</p>
                        <p className="font-semibold">{booking.num_people}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div>
                        <p className="text-xs text-gray-500">Per Person</p>
                        <p className="font-semibold">
                          ৳{booking.price_per_person}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="divider my-2"></div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">Total Amount:</span>
                    <span className="text-2xl font-bold text-secondary">
                      ৳{booking.total_price}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PackageBookings;
