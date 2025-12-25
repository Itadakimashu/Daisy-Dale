import { useState } from "react";
import { destinationsAPI } from "../services/api";
import { useEffect } from "react";

const PopularDestinations = () => {
  const [destinations, setDestinations] = useState([]);
  useEffect(() => {
    const fetchDestinations = async () => {
      const response = await destinationsAPI.getAll();
      setDestinations(response.data);
    };
    fetchDestinations();
  }, []);

  return (
    <div className="py-16 bg-base-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Popular Destinations</h2>
          <p className="text-lg text-gray-600">
            Discover the most beautiful places in Bangladesh
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination, index) => (
            <div
              key={index}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all"
            >
              <figure className="h-48">
                <img
                  src={destination.image_url}
                  alt={destination.name}
                  className="w-full h-full object-cover"
                />
              </figure>
              <div className="card-body">
                <h3 className="card-title">{destination.name}</h3>
                <p className="text-sm text-gray-600">
                  {destination.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularDestinations;
