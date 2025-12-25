import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { MdNightlightRound } from "react-icons/md";
import { FaMapMarkedAlt, FaClock, FaUsers } from "react-icons/fa";
import { packagesAPI } from "../services/api";

const TourPackagesPage = () => {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        const response = await packagesAPI.getAll();
        setPackages(response.data || []);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching packages:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  const handleBookNow = (pkgId) => {
    navigate(`/packages/${pkgId}/book`);
  };

  console.log(packages[0]);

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
          <span>Error loading packages: {error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-4">Tour Packages</h1>
        <p className="text-center text-gray-600 mb-8">
          Choose from our curated tour packages for an unforgettable experience
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg, index) => (
            <div
              key={pkg.package_id || index}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all"
            >
              <figure className="h-56">
                <img
                  src={
                    pkg.image_url ||
                    pkg.image ||
                    "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500"
                  }
                  alt={pkg.name}
                  className="w-full h-full object-cover"
                />
              </figure>
              <div className="card-body">
                <h3 className="card-title text-xl">{pkg.name}</h3>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaClock className="text-secondary" />
                  <span>{pkg.duration_days} days</span>
                  <MdNightlightRound className="text-primary" />
                  <span>{pkg.duration_nights} nights</span>
                </div>

                <p className="text-sm text-gray-700 mt-2">{pkg.description}</p>

                <div className="mt-3">
                  <p className="font-semibold text-sm mb-2">
                    Package Includes:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {JSON.parse(pkg.includes).map((item, i) => (
                      <span
                        key={i}
                        className="badge badge-secondary badge-sm text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="card-actions justify-between items-center mt-4">
                  <div>
                    <p className="text-2xl font-bold text-secondary">
                      ৳ {pkg.price_per_person}
                    </p>
                    <p className="text-xs text-gray-600">per person</p>
                  </div>
                  <button
                    className="btn btn-secondary text-white"
                    onClick={() => handleBookNow(pkg.package_id)}
                  >
                    Book Package
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TourPackagesPage;
