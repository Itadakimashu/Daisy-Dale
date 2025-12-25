import { useState, useEffect } from "react";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";
import { guidesAPI } from "../services/api";
import { useNavigate } from "react-router";

const TourGuidesPage = () => {
  const navigate = useNavigate();
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGuides = async () => {
      try {
        setLoading(true);
        const response = await guidesAPI.getAll();
        setGuides(response.data || []);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching guides:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchGuides();
  }, []);

  console.log(guides[0]);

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
          <span>Error loading guides: {error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-4">
          Professional Tour Guides
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Hire experienced guides to make your journey safe and memorable
        </p>

        {/* Guides List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide, index) => (
            <div
              key={index}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all"
            >
              <figure className="pt-6 px-6">
                <div className="avatar">
                  <div className="w-32 rounded-full ring ring-secondary ring-offset-base-100 ring-offset-2">
                    <img src={guide.image_url} alt={guide.name} />
                  </div>
                </div>
              </figure>
              <div className="card-body items-center text-center">
                <h3 className="card-title">{guide.full_name}</h3>

                <div className="flex items-center gap-1">
                  <FaStar className="text-yellow-500" />
                  <span className="font-semibold">{guide.rating}</span>
                  <span className="text-sm text-gray-600">/5</span>
                </div>

                <p className="text-sm font-semibold text-secondary">
                  {guide.specialization}
                </p>

                <p className="text-sm text-gray-700">{guide.bio}</p>

                <div className="mt-2">
                  <p className="text-xs font-semibold mb-1">Languages:</p>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {guide.languages && typeof guide.languages === "string"
                      ? JSON.parse(guide.languages).map((lang, i) => (
                          <span
                            key={i}
                            className="badge badge-outline badge-sm"
                          >
                            {lang}
                          </span>
                        ))
                      : Array.isArray(guide.languages)
                      ? guide.languages.map((lang, i) => (
                          <span
                            key={i}
                            className="badge badge-outline badge-sm"
                          >
                            {lang}
                          </span>
                        ))
                      : null}
                  </div>
                </div>

                <p className="text-sm text-gray-600 mt-2">
                  Experience:{" "}
                  <span className="font-semibold">
                    {guide.experience_years} years
                  </span>
                </p>

                <div className="card-actions flex-col w-full mt-4">
                  <div className="w-full text-center">
                    <p className="text-2xl font-bold text-secondary">
                      ৳ {guide.price_per_day}
                    </p>
                    <p className="text-xs text-gray-600">per day</p>
                  </div>
                  <button
                    className="btn btn-secondary btn-sm text-white w-full"
                    onClick={() => navigate(`/guides/${guide.guide_id}/hire`)}
                  >
                    Hire Guide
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

export default TourGuidesPage;
