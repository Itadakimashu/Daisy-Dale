import { Link, useNavigate } from "react-router";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { usersAPI } from "../services/api";
import { AuthContext } from "../provider/AuthProvider";
import { useContext, useEffect } from "react";

const LoginPage = () => {
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.elements.email.value;
    const password = e.target.elements.password.value;
    try {
      const response = await usersAPI.login({ email, password });
      login(response.data);
      alert("Login successful! Welcome " + response.data.full_name);
      console.log("Logged in user:", user);
      navigate("/");
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed: " + error.message);
    }
  };
  console.log("Logged in user:", user);

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center py-12">
      <div className="card bg-base-100 shadow-xl w-full max-w-md">
        <div className="card-body">
          <h2 className="card-title text-3xl font-bold text-center mb-6">
            Welcome Back!
          </h2>

          <form onSubmit={handleLogin}>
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
                  name="email"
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
                  placeholder="Enter your password"
                  className="input input-bordered w-full pl-10"
                  name="password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-secondary w-full text-white mb-4"
            >
              Login
            </button>
          </form>

          <div className="divider">OR</div>

          <p className="text-center text-sm">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-secondary font-semibold hover:underline"
            >
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
