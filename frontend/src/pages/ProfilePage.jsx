import { useState, useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { FaUser, FaTicketAlt, FaHotel, FaBox } from "react-icons/fa";
import TransportBookings from "../components/profilepage/TransportBookings";
import HotelBookings from "../components/profilepage/HotelBookings";
import PackageBookings from "../components/profilepage/PackageBookings";

const ProfilePage = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("transport");

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please Login</h2>
          <p className="text-gray-600">
            You need to be logged in to view your profile and bookings.
          </p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "transport", label: "Transport Bookings", icon: FaTicketAlt },
    { id: "hotel", label: "Hotel Bookings", icon: FaHotel },
    { id: "package", label: "Package Bookings", icon: FaBox },
  ];

  return (
    <div className="min-h-screen bg-base-200">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-primary to-accent text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-6">
            <div className="avatar placeholder"></div>
            <div>
              <h1 className="text-4xl font-bold mb-2">{user.full_name}</h1>
              <p className="text-lg opacity-90">{user.email}</p>
              <p className="text-sm opacity-80 mt-1">
                Phone: {user.phone || "Not provided"}
              </p>
              <div className="badge badge-lg mt-3 badge-secondary text-white">
                {user.role || "Customer"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="container mx-auto px-4 -mt-6">
        <div className="bg-base-100 rounded-lg shadow-xl p-2">
          <div className="tabs tabs-boxed w-full flex justify-center gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`tab tab-lg gap-2 flex-1 ${
                    activeTab === tab.id ? "tab-active" : ""
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon className="text-lg" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.label.split(" ")[0]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="container mx-auto px-4 py-8">
        {activeTab === "transport" && (
          <TransportBookings userId={user.user_id} />
        )}
        {activeTab === "hotel" && <HotelBookings userId={user.user_id} />}
        {activeTab === "package" && <PackageBookings userId={user.user_id} />}
      </div>
    </div>
  );
};

export default ProfilePage;
