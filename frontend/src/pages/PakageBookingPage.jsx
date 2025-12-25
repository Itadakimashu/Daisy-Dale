import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { FaCalendar, FaUsers, FaArrowLeft } from "react-icons/fa";
import { useEffect } from "react";
import { packagesAPI } from "../services/api";
import { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";

const PakageBookingPage = () => {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [packageData, setPackageData] = useState({});
  const [formData, setFormData] = useState({
    booking_date: "",
    number_of_people: 1,
  });

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    window.scrollTo(0, 0);
    packagesAPI
      .getById(id)
      .then((response) => {
        setPackageData(response.data);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        alert("Failed to load package data: " + err.message);
      });
  }, [id, user, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingData = {
      package_id: id,
      user_id: user.user_id,
      start_date: formData.booking_date,
      num_people: parseInt(formData.number_of_people, 10),
    };
    console.log("Booking Data:", bookingData);
    packagesAPI
      .bookPackage(bookingData)
      .then(() => {
        alert("Booking successful!");
        navigate("/packages");
      })
      .catch((err) => {
        console.error("Booking failed:", err);
        alert("Booking failed: " + err.error);
      });
  };

  const totalPrice =
    parseFloat(packageData.price_per_person) *
    parseFloat(formData.number_of_people);

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <button
          onClick={() => navigate("/packages")}
          className="btn btn-ghost mb-6"
        >
          <FaArrowLeft className="mr-2" />
          Back to Packages
        </button>

        <div className="bg-base-100 rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold mb-6">Book Tour Package</h1>

          {/* Package Details */}
          <div className="bg-base-200 p-6 rounded-lg mb-8">
            <h2 className="font-semibold text-2xl mb-3">{packageData.name}</h2>
            <p className="text-gray-600 mb-4">{packageData.description}</p>
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <span className="text-sm text-gray-500">Duration</span>
                <p className="font-semibold">
                  {packageData.duration_days} days {packageData.duration_nights}{" "}
                  nights
                </p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Price per person</span>
                <p className="text-2xl font-bold text-secondary">
                  ৳{packageData.price_per_person}
                </p>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    <FaCalendar className="inline mr-2" />
                    Booking Date
                  </span>
                </label>
                <input
                  type="date"
                  name="booking_date"
                  value={formData.booking_date}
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
                    Number of People
                  </span>
                </label>
                <input
                  type="number"
                  name="number_of_people"
                  value={formData.number_of_people}
                  onChange={handleInputChange}
                  className="input input-bordered"
                  min="1"
                  max={packageData.max_people || 50}
                  required
                />
                <label className="label">
                  <span className="label-text-alt">
                    Maximum: {packageData.max_people || 50} people
                  </span>
                </label>
              </div>
            </div>

            {/* Total Price Summary */}
            <div className="bg-secondary/10 p-6 rounded-lg mb-8">
              <h3 className="font-bold text-lg mb-4">Booking Summary</h3>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>
                    Package Price ({formData.number_of_people} × ৳
                    {packageData.price_per_person})
                  </span>
                  <span className="font-semibold">৳{totalPrice}</span>
                </div>

                <div className="divider my-2"></div>

                <div className="flex justify-between items-center text-xl">
                  <span className="font-bold">Total Amount</span>
                  <span className="font-bold text-secondary">
                    ৳{totalPrice}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-end">
              <button
                type="button"
                onClick={() => navigate("/packages")}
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

export default PakageBookingPage;
