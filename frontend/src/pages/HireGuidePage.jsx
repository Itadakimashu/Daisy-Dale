import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router";
import { FaCalendar, FaArrowLeft, FaUser, FaStar } from "react-icons/fa";
import { AuthContext } from "../provider/AuthProvider";
import { guidesAPI } from "../services/api";

const HireGuidePage = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [guide, setGuide] = useState({});
  const [availability, setAvailability] = useState(false);
  const [formData, setFormData] = useState({
    hire_date: "",
    special_requests: "",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchGuideById = async () => {
      try {
        setLoading(true);
        const response = await guidesAPI.getById(id);
        console.log(response.data);
        setGuide(response.data);
      } catch (error) {
        console.error("Error fetching guide:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGuideById();
  }, [id, user, navigate]);

  const handleInputChange = async (e) => {
    const { name, value } = e.target;
    if (name === "hire_date") {
      const response = await guidesAPI.isAvailable(id, value);
      console.log("Availability:", response.data);
      setAvailability(response.data.isAvailable);
    }
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const hireData = {
      user_id: user.user_id,
      guide_id: parseInt(id),
      hire_date: formData.hire_date,
      special_requests: formData.special_requests || null,
    };
    guidesAPI.hireGuide(hireData);
    console.log("Hire Data:", hireData);
    alert("Tour guide hired successfully!");
    navigate("/guides");
  };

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
          onClick={() => navigate("/guides")}
          className="btn btn-ghost mb-6"
        >
          <FaArrowLeft className="mr-2" />
          Back to Tour Guides
        </button>

        <div className="bg-base-100 rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold mb-6">Hire Tour Guide</h1>

          {/* Guide Details */}
          <div className="bg-base-200 p-6 rounded-lg mb-8">
            <div className="flex items-start gap-6">
              <div className="avatar placeholder">
                <div className="bg-secondary text-white rounded-full w-24 h-24">
                  <img src={guide.image_url} alt={guide.full_name} />
                </div>
              </div>

              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">{guide.full_name}</h2>
                <div className="flex items-center gap-2 mb-3">
                  <FaStar className="text-warning" />
                  <span className="font-semibold">{guide.rating} / 5.0</span>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Languages</p>
                    <p className="font-semibold">{guide.languages}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Experience</p>
                    <p className="font-semibold">
                      {guide.experience_years} years
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Specialization</p>
                    <p className="font-semibold">{guide.specialization}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Rate per Day</p>
                    <p className="font-semibold text-secondary">
                      ৳{guide.price_per_day}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hire Form */}
          <form onSubmit={handleSubmit}>
            <div className="space-y-6 mb-8">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    <FaCalendar className="inline mr-2" />
                    Hire Date
                  </span>
                </label>
                <input
                  type="date"
                  name="hire_date"
                  value={formData.hire_date}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
                {formData.hire_date && availability !== null && (
                  <label className="label ml-3">
                    {availability ? (
                      <span className="label-text-alt text-success">
                        ✓ Guide is available on this date
                      </span>
                    ) : (
                      <span className="label-text-alt text-error">
                        X Guide is not available on this date
                      </span>
                    )}
                  </label>
                )}
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    Special Requests (Optional)
                  </span>
                </label>
                <textarea
                  name="special_requests"
                  value={formData.special_requests}
                  onChange={handleInputChange}
                  className="textarea textarea-bordered h-32"
                  placeholder="Any special requirements or requests for your tour..."
                ></textarea>
              </div>
            </div>

            {/* Booking Summary */}
            <div className="bg-secondary/10 p-6 rounded-lg mb-8">
              <h3 className="font-bold text-lg mb-4">Hire Summary</h3>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>Guide Name</span>
                  <span className="font-semibold">{guide.full_name}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span>Hire Date</span>
                  <span className="font-semibold">{formData.hire_date}</span>
                </div>

                <div className="divider my-2"></div>

                <div className="flex justify-between items-center text-xl">
                  <span className="font-bold">Price Per Day</span>
                  <span className="font-bold text-secondary">
                    ৳{guide.price_per_day}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-end">
              <button
                type="button"
                onClick={() => navigate("/tour-guides")}
                className="btn btn-ghost"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-secondary text-white"
                disabled={!availability}
              >
                Confirm Hire
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HireGuidePage;
