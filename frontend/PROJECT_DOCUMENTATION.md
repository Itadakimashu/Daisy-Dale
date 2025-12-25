# Daisy Dale - Travel Booking Platform

## Project Overview

Daisy Dale is a comprehensive web application designed to serve as a one-stop online tour operator for Bangladesh. The platform enables users to book tickets (bus, train, flight), reserve hotels, purchase tour packages, hire tour guides, and share travel experiences.

## Features Implemented

### 🏠 Homepage

- **Hero Section**: Eye-catching banner with search functionality for destinations
- **Services Overview**: Display of all available services with attractive cards
- **Featured Destinations**: Showcase of popular tourist spots in Bangladesh

### 🎫 Tickets Booking

- Multi-modal transportation booking (Bus, Train, Flight)
- Dynamic form based on transportation type
- Search and filter functionality
- Display of available tickets with pricing

### 🏨 Hotels

- Hotel listing with images and details
- Search by destination and dates
- Guest and room selection
- Rating and amenities display
- Pricing information

### 🗺️ Tour Packages

- Curated tour packages for different destinations
- Package details including duration, price, and inclusions
- Maximum capacity information
- Booking functionality

### 👨‍💼 Tour Guides

- Professional tour guide profiles
- Specialization and experience details
- Language skills display
- Rating system
- Hire guide functionality
- Filter by location and specialization

### 📝 Travel Blogs

- User-generated travel stories
- Photo sharing capability
- Like and comment system
- Create new blog post functionality
- Location tagging

### 🔐 Authentication

- User login page
- User registration page
- Password recovery option
- Form validation

### 🧭 Navigation

- Responsive navbar with all service links
- Mobile-friendly dropdown menu
- Active link highlighting
- Login/Register buttons

### 📄 Footer

- Company information
- Quick links to all pages
- Social media integration
- Contact information
- Newsletter subscription

## Technology Stack

- **Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **Routing**: React Router 7.9.6
- **Styling**: Tailwind CSS 4.1.17 + DaisyUI 5.5.5
- **Icons**: React Icons 5.5.0

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   └── FeaturedDestinations.jsx
│   ├── pages/
│   │   ├── Homepage.jsx
│   │   ├── TicketsPage.jsx
│   │   ├── HotelsPage.jsx
│   │   ├── TourPackagesPage.jsx
│   │   ├── TourGuidesPage.jsx
│   │   ├── BlogsPage.jsx
│   │   ├── LoginPage.jsx
│   │   └── RegisterPage.jsx
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── routes/
│   │   └── router.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## User Functionalities

### Regular Users Can:

- ✅ Buy, book, or cancel tickets (bus, train, flight)
- ✅ Reserve hotels at tourist destinations
- ✅ Browse and purchase tour packages
- ✅ Hire professional tour guides
- ✅ Add travel blogs and upload pictures
- ✅ View detailed information about tourist spots
- ✅ Create an account and login

### Admin Functionalities (To Be Implemented):

- Update database regularly
- Add, remove, or edit ticket information
- Manage hotel listings
- Control tour packages and guide services

## Color Scheme

- **Primary**: #09090b (Dark)
- **Secondary**: #d72050 (Rose/Pink)
- **Base-200**: #f3f3f3 (Light Gray)
- **Accent**: #706f6f (Gray)

## Next Steps

To make this a fully functional application, you'll need to:

1. **Backend Integration**:

   - Create REST API or GraphQL endpoints
   - Implement authentication system
   - Set up database (MySQL, PostgreSQL, or MongoDB)

2. **State Management**:

   - Add Context API or Redux for global state
   - Implement user session management

3. **Form Validation**:

   - Add proper form validation
   - Error handling and user feedback

4. **Payment Integration**:

   - Integrate payment gateway (SSLCommerz, bKash, etc.)
   - Booking confirmation system

5. **Admin Dashboard**:

   - Create admin panel for managing content
   - Add CRUD operations for all resources

6. **Advanced Features**:
   - Real-time booking updates
   - Email notifications
   - User reviews and ratings
   - Booking history
   - Advanced search and filters

## Contributing

This is a student project for CSE311. Contributions and suggestions are welcome!

## License

This project is created for educational purposes.

---

**Made with ❤️ for travelers in Bangladesh**
