// API Configuration and Helper Functions
const API_BASE_URL = "http://localhost:5000/api";

// Generic API request handler
const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "API request failed");
    }

    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

// Transportation API
export const transportAPI = {
  getByType: (type) => apiRequest(`/transport/type/${type}`),
  getByDestination: (type, from, to) =>
    apiRequest(`/transport/search/${type}/${from}/${to}`),

  getById: (id) => apiRequest(`/transport/${id}`),
  bookTicket: (data) =>
    apiRequest("/transport/book", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getAvailableSeats: (id, journey_date) =>
    apiRequest(`/transport/${id}/${journey_date}`),
};

// Destinations API
export const destinationsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/destinations${query ? `?${query}` : ""}`);
  },
  getById: (id) => apiRequest(`/destinations/${id}`),
  getPopular: () => apiRequest("/destinations/popular"),
  create: (data) =>
    apiRequest("/destinations", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    apiRequest(`/destinations/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id) => apiRequest(`/destinations/${id}`, { method: "DELETE" }),
};

// Hotels API
export const hotelsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/hotels${query ? `?${query}` : ""}`);
  },
  getByDestination: (destination) =>
    apiRequest(`/hotels/destination/${destination}`),
  bookHotel: (data) =>
    apiRequest("/hotels/book", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getTotalPrice: (data) =>
    apiRequest("/hotels/total-price", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// Tour Packages API
export const packagesAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/packages${query ? `?${query}` : ""}`);
  },
  getById: (id) => apiRequest(`/packages/${id}`),
  bookPackage: (data) =>
    apiRequest("/packages/book", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// Tour Guides API
export const guidesAPI = {
  getAll: () => apiRequest(`/guides/`),
  getById: (id) => apiRequest(`/guides/${id}`),
  hireGuide: (data) =>
    apiRequest("/guides/hire", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  isAvailable: (id, hire_date) => apiRequest(`/guides/${id}/${hire_date}`),
};

// Users API
export const usersAPI = {
  register: (data) =>
    apiRequest("/users/", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  login: (data) =>
    apiRequest("/users/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getById: (id) => apiRequest(`/users/${id}`),

  // Booking history endpoints
  getTransportBookings: (userId) =>
    apiRequest(`/users/${userId}/transport-bookings`),
  getHotelBookings: (userId) => apiRequest(`/users/${userId}/hotel-bookings`),
  getPackageBookings: (userId) =>
    apiRequest(`/users/${userId}/package-bookings`),
};

export default {
  destinations: destinationsAPI,
  hotels: hotelsAPI,
  packages: packagesAPI,
  guides: guidesAPI,
  transport: transportAPI,
  users: usersAPI,
};
