import { Link, useNavigate } from "react-router";
import { FaEnvelope, FaLock, FaUser, FaPhone } from "react-icons/fa";
import { usersAPI } from "../services/api";

const RegisterPage = () => {
  const navigate = useNavigate();
  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const fullName = form.elements[0].value;
    const email = form.elements[1].value;
    const phone = form.elements[2].value;
    const password = form.elements[3].value;
    try {
      const result = await usersAPI.register({
        full_name: fullName,
        email,
        phone,
        password,
        role: "customer",
      });
      alert("Registration successful! Please login.");
      navigate("/login");
      form.reset();
    } catch (error) {
      alert("Registration failed: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center py-12">
      <div className="card bg-base-100 shadow-xl w-full max-w-md">
        <div className="card-body">
          <h2 className="card-title text-3xl font-bold text-center mb-6">
            Create Account
          </h2>

          <form onSubmit={handleRegister}>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text font-semibold">Full Name</span>
              </label>
              <div className="relative">
                <FaUser className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="input input-bordered w-full pl-10"
                  required
                />
              </div>
            </div>

            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text font-semibold">Email</span>
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="input input-bordered w-full pl-10"
                  required
                />
              </div>
            </div>

            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text font-semibold">Phone Number</span>
              </label>
              <div className="relative">
                <FaPhone className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="input input-bordered w-full pl-10"
                  required
                />
              </div>
            </div>

            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text font-semibold">Password</span>
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type="password"
                  placeholder="Create a password"
                  className="input input-bordered w-full pl-10"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-secondary w-full text-white mb-4"
            >
              Register
            </button>
          </form>

          <div className="divider">OR</div>

          <p className="text-center text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-secondary font-semibold hover:underline"
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
