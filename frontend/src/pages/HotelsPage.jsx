import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";
import { hotelsAPI } from "../services/api";

const HotelsPage = () => {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoading(true);
        const response = await hotelsAPI.getAll();
        setHotels(response.data || []);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching hotels:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    const destination = e.target.elements.destination.value;
    const response = await hotelsAPI.getByDestination(destination);
    setHotels(response.data || []);
  };

  console.log(hotels[0]);

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="alert alert-error max-w-md">
          <span>Error loading hotels: {error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8">Book Your Hotel</h1>

        {/* Search Section */}
        <form
          className="card bg-base-100 shadow-xl max-w-4xl mx-auto mb-12"
          onSubmit={handleSearch}
        >
          <div className="card-body">
            <h2 className="card-title text-2xl mb-4">
              Find Your Perfect Hotel
            </h2>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Destination</span>
              </label>
              <input
                type="text"
                placeholder="Where are you going?"
                className="input input-bordered w-full"
                name="destination"
              />
            </div>

            <div className="card-actions justify-end mt-6">
              <button
                type="submit"
                className="btn btn-secondary text-white btn-wide"
              >
                Search Hotels
              </button>
            </div>
          </div>
        </form>

        {/* Hotels List */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Available Hotels</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hotels.map((hotel, index) => (
              <div
                key={index}
                className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all"
              >
                <figure className="h-48">
                  <img
                    src={hotel.image_url}
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                  />
                </figure>
                <div className="card-body">
                  <h3 className="card-title">{hotel.name}</h3>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FaMapMarkerAlt className="text-secondary" />
                    <span>{hotel.destination_name}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <FaStar className="text-yellow-500" />
                    <span className="font-semibold">{hotel.rating}</span>
                    <span className="text-sm text-gray-600">/5</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {JSON.parse(hotel.amenities).map((amenity, i) => (
                      <span key={i} className="badge badge-outline badge-sm">
                        {amenity}
                      </span>
                    ))}
                  </div>

                  <div className="card-actions justify-between items-center mt-4">
                    <div>
                      <p className="text-2xl font-bold text-secondary">
                        ৳ {hotel.price_per_night}
                      </p>
                      <p className="text-xs text-gray-600">per night</p>
                    </div>
                    <button
                      className="btn btn-secondary text-white"
                      onClick={() => navigate(`/hotels/${hotel.hotel_id}/book`)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelsPage;
