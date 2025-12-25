# Daisy Dale Travel Booking Platform - Backend

## 🎯 Project Overview

Full-stack travel booking platform for NSU CSE311 Database Management Systems Final Project. The backend is built with Express.js and MySQL, implementing comprehensive database management features including advanced SQL operations, views, subqueries, aggregates, and user privilege management.

## 📚 Technology Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js 4.18.2
- **Database**: MySQL
- **ORM/Query**: MySQL2 (Connection Pooling)
- **Authentication**: bcryptjs, jsonwebtoken
- **Environment**: dotenv
- **CORS**: cors middleware

## 📋 Database Features (CSE311 Requirements)

### ✅ Implemented SQL Features:

1. **12 Normalized Tables** with proper relationships
2. **5 Database Views** (vw_popular_destinations, vw_top_guides, vw_user_booking_summary, vw_available_hotels, vw_transport_schedule)
3. **JOIN Operations**: INNER JOIN, LEFT JOIN, RIGHT JOIN, 3+ table JOINs
4. **Subqueries**: Single-row, Multiple-row (IN, ANY, ALL)
5. **Aggregate Functions**: COUNT(), SUM(), AVG(), MIN(), MAX()
6. **GROUP BY & HAVING** clauses
7. **User Access Control**: 5 users with different privilege levels
8. **Constraints**: PRIMARY KEY, FOREIGN KEY, CHECK, UNIQUE, NOT NULL
9. **Indexes** for performance optimization

## 🗂️ Project Structure

```
backend/
├── config/
│   └── database.js          # MySQL connection pool & query helpers
├── controllers/
│   ├── userController.js    # User authentication & management
│   ├── destinationController.js  # Destination CRUD
│   ├── hotelController.js   # Hotel management with filters
│   ├── packageController.js # Tour package operations
│   ├── guideController.js   # Tour guide management
│   ├── transportController.js    # Transportation services
│   ├── bookingController.js # Complex booking logic (hotels/transport/packages)
│   ├── blogController.js    # Travel blogs & comments
│   ├── reviewController.js  # Reviews for hotels/guides/packages
│   └── statsController.js   # Analytics & aggregates
├── routes/
│   ├── userRoutes.js
│   ├── destinationRoutes.js
│   ├── hotelRoutes.js
│   ├── packageRoutes.js
│   ├── guideRoutes.js
│   ├── transportRoutes.js
│   ├── bookingRoutes.js
│   ├── blogRoutes.js
│   ├── reviewRoutes.js
│   └── statsRoutes.js
├── database/
│   ├── 01_schema.sql        # Database schema (12 tables)
│   ├── 02_sample_data.sql   # Sample data (100+ records)
│   ├── 03_views_and_queries.sql  # Views, complex queries
│   └── 04_user_privileges.sql    # User access control
├── .env.example             # Environment configuration template
├── server.js                # Express app entry point
└── package.json
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MySQL Server (v8.0 or higher)
- npm or yarn

### Step 1: Clone & Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Database Setup

1. **Create MySQL Database**:

```bash
mysql -u root -p
```

```sql
CREATE DATABASE daisy_dale_travel;
EXIT;
```

2. **Run SQL Scripts in Order**:

```bash
# Schema creation
mysql -u root -p daisy_dale_travel < database/01_schema.sql

# Sample data
mysql -u root -p daisy_dale_travel < database/02_sample_data.sql

# Views and complex queries
mysql -u root -p daisy_dale_travel < database/03_views_and_queries.sql

# User privileges (optional, for production)
mysql -u root -p daisy_dale_travel < database/04_user_privileges.sql
```

### Step 3: Environment Configuration

Create `.env` file in backend directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=daisy_dale_travel

# For production, use application user:
# DB_USER=daisy_app
# DB_PASSWORD=AppUser@2024

# CORS Configuration
CORS_ORIGIN=http://localhost:5173

# JWT Secret (for authentication)
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRES_IN=7d
```

### Step 4: Start Server

```bash
# Development mode
npm run dev

# Production mode
npm start
```

Server will start at `http://localhost:5000`

## 📡 API Endpoints

### 🔐 Users & Authentication

```
POST   /api/users/register          - Register new user
POST   /api/users/login             - User login
GET    /api/users/:id               - Get user by ID
PUT    /api/users/:id               - Update user profile
DELETE /api/users/:id               - Delete user
```

### 🌍 Destinations

```
GET    /api/destinations            - Get all destinations (filters: category, is_popular)
GET    /api/destinations/:id        - Get destination details with hotels & packages
POST   /api/destinations            - Create destination
PUT    /api/destinations/:id        - Update destination
DELETE /api/destinations/:id        - Delete destination
GET    /api/destinations/popular    - Get popular destinations (uses VIEW)
```

### 🏨 Hotels

```
GET    /api/hotels                  - Get all hotels (filters: destination, min_price, max_price, rating)
GET    /api/hotels/:id              - Get hotel with reviews
GET    /api/hotels/available        - Get available hotels (uses VIEW)
GET    /api/hotels/search?query=    - Search hotels by name
POST   /api/hotels                  - Create hotel
PUT    /api/hotels/:id              - Update hotel
DELETE /api/hotels/:id              - Delete hotel
```

### 📦 Tour Packages

```
GET    /api/packages                - Get all packages (filters: destination_id, min_price, max_price)
GET    /api/packages/:id            - Get package details
POST   /api/packages                - Create package
PUT    /api/packages/:id            - Update package
DELETE /api/packages/:id            - Delete package
```

### 👤 Tour Guides

```
GET    /api/guides                  - Get all guides (filters: specialization, language, min_rating)
GET    /api/guides/:id              - Get guide details
GET    /api/guides/top              - Get top guides (uses VIEW)
POST   /api/guides                  - Create guide
PUT    /api/guides/:id              - Update guide
DELETE /api/guides/:id              - Delete guide
```

### 🚗 Transportation

```
GET    /api/transport               - Get all transportation (filters: type, location)
GET    /api/transport/:id           - Get transport details
GET    /api/transport/schedule      - Get transport schedule (uses VIEW)
POST   /api/transport               - Create transport
PUT    /api/transport/:id           - Update transport
DELETE /api/transport/:id           - Delete transport
```

### 🎫 Bookings

```
POST   /api/bookings/hotel          - Create hotel booking
POST   /api/bookings/transport      - Create transport booking
POST   /api/bookings/package        - Create package booking
GET    /api/bookings/user/:userId   - Get user's all bookings (UNION query)
```

### ✍️ Blogs

```
GET    /api/blogs                   - Get all blogs (filters: user_id, destination_id)
GET    /api/blogs/:id               - Get blog with comments
POST   /api/blogs                   - Create blog
PUT    /api/blogs/:id               - Update blog
DELETE /api/blogs/:id               - Delete blog
POST   /api/blogs/comments          - Add comment to blog
POST   /api/blogs/:id/like          - Like a blog
```

### ⭐ Reviews

```
POST   /api/reviews                 - Create review (hotel/guide/package)
GET    /api/reviews?entity_type=&entity_id=  - Get reviews for entity
```

### 📊 Statistics & Analytics

```
GET    /api/stats/dashboard                - Dashboard summary (COUNT aggregates)
GET    /api/stats/revenue-by-destination   - Revenue grouped by destination (SUM, AVG, MIN, MAX)
GET    /api/stats/popular-packages         - Popular packages (GROUP BY, HAVING)
GET    /api/stats/monthly-trends           - Monthly booking trends (GROUP BY month)
GET    /api/stats/user-engagement          - User engagement metrics
GET    /api/stats/destination-popularity   - Destination analysis (subqueries)
GET    /api/stats/top-guides               - Top performing guides
```

## 🔍 SQL Features Mapping

### Views Used in API:

- `vw_popular_destinations` → `/api/destinations/popular`
- `vw_top_guides` → `/api/guides/top`
- `vw_user_booking_summary` → (available for queries)
- `vw_available_hotels` → `/api/hotels/available`
- `vw_transport_schedule` → `/api/transport/schedule`

### Complex Queries Examples:

**3+ Table JOIN** (in `bookingController.js`):

```sql
SELECT hb.*, h.name, h.rating, d.name as destination_name, u.full_name
FROM hotel_bookings hb
INNER JOIN hotels h ON hb.hotel_id = h.hotel_id
INNER JOIN destinations d ON h.destination_id = d.destination_id
INNER JOIN users u ON hb.user_id = u.user_id
```

**Subquery with Aggregates** (in `statsController.js`):

```sql
SELECT d.name,
  (SELECT COUNT(*) FROM hotels WHERE destination_id = d.destination_id) as hotel_count
FROM destinations d
```

**GROUP BY with HAVING** (in `statsController.js`):

```sql
SELECT destination, SUM(total_price) as revenue
FROM bookings
GROUP BY destination
HAVING revenue > 5000
ORDER BY revenue DESC
```

**UNION Query** (in `bookingController.js`):

```sql
SELECT * FROM hotel_bookings WHERE user_id = ?
UNION ALL
SELECT * FROM transport_bookings WHERE user_id = ?
UNION ALL
SELECT * FROM package_bookings WHERE user_id = ?
```

## 🗄️ Database Users & Privileges

For production deployment, 5 users are created with different access levels:

1. **daisy_admin** - Full administrative access
2. **daisy_app** - Application user (recommended for backend)
3. **daisy_readonly** - Read-only access
4. **daisy_customer** - Customer-level operations
5. **daisy_public** - Public access (limited)

To use application user, update `.env`:

```env
DB_USER=daisy_app
DB_PASSWORD=AppUser@2024
```

## 🧪 Testing the API

### Using curl:

```bash
# Test server
curl http://localhost:5000

# Get all destinations
curl http://localhost:5000/api/destinations

# Get hotels with filters
curl "http://localhost:5000/api/hotels?destination_id=1&min_price=50&max_price=200"

# Get statistics
curl http://localhost:5000/api/stats/dashboard
```

### Using Postman:

1. Import base URL: `http://localhost:5000`
2. Create requests for each endpoint
3. Add JSON body for POST/PUT requests

### Test Credentials (from sample data):

```
Email: sarah.wilson@email.com
Password: password123

Email: john.doe@email.com
Password: password123
```

## 📝 Database Normalization

All tables follow 3NF (Third Normal Form):

- **1NF**: All columns contain atomic values
- **2NF**: No partial dependencies
- **3NF**: No transitive dependencies

### Table Relationships:

```
users (1) ──< (M) travel_blogs
users (1) ──< (M) reviews
users (1) ──< (M) bookings

destinations (1) ──< (M) hotels
destinations (1) ──< (M) tour_packages

hotels (1) ──< (M) hotel_bookings
tour_packages (1) ──< (M) package_bookings
transportation (1) ──< (M) transport_bookings

tour_guides (1) ──< (M) package_bookings
```

## 🎓 Academic Requirements Checklist

- ✅ Minimum 5 interrelated tables (12 implemented)
- ✅ Proper normalization (3NF)
- ✅ Primary and foreign keys
- ✅ Various constraints (CHECK, UNIQUE, NOT NULL)
- ✅ CRUD operations via front-end
- ✅ JOIN operations (INNER, LEFT, RIGHT, 3+ tables)
- ✅ Subqueries (single-row, multiple-row)
- ✅ Aggregate functions (COUNT, SUM, AVG, MIN, MAX)
- ✅ GROUP BY and HAVING clauses
- ✅ Database views (5 views)
- ✅ User access control (5 users with privileges)
- ✅ Sample database with realistic data
- ✅ Complete API documentation

## 🚨 Common Issues & Solutions

**Issue**: Database connection failed

```bash
# Solution: Check MySQL is running
sudo systemctl status mysql  # Linux
# or check MySQL Workbench on Windows

# Verify credentials in .env match MySQL user
```

**Issue**: Port 5000 already in use

```bash
# Solution: Change PORT in .env or kill process
# Windows:
netstat -ano | findstr :5000
taskkill /PID <process_id> /F

# Linux:
lsof -ti:5000 | xargs kill -9
```

**Issue**: Sample data insert errors

```bash
# Solution: Ensure schema is created first
# Check foreign key constraints are satisfied
# Run scripts in order: 01 → 02 → 03 → 04
```

## 📄 License

Academic Project - NSU CSE311 Database Management Systems

## 👥 Contributors

NSU CSE311 Project Team

---

**Last Updated**: 2024
**Version**: 1.0.0
