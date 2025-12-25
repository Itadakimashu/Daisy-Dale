-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:5736
-- Generation Time: Dec 25, 2025 at 02:29 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `daisy_dale_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `destinations`
--

CREATE TABLE `destinations` (
  `destination_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `location` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `category` enum('beach','hill','forest','historical','cultural','urban') NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `is_popular` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `destinations`
--

INSERT INTO `destinations` (`destination_id`, `name`, `location`, `description`, `category`, `image_url`, `is_popular`, `created_at`) VALUES
(1, 'Cox\'s Bazar', 'Chittagong Division', 'World\'s longest natural sea beach stretching 120 km', 'beach', 'https://images.unsplash.com/photo-1619177383949-f03975e50b19?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Q294J3MlMjBCYXphcnxlbnwwfHwwfHx8MA%3D%3D', 1, '2025-12-01 15:09:38'),
(2, 'Sundarbans', 'Khulna Division', 'Largest mangrove forest and home to Royal Bengal Tigers', 'forest', 'https://images.unsplash.com/photo-1607441078533-77ba814b1e5d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8U3VuZGFyYmFuc3xlbnwwfHwwfHx8MA%3D%3D', 1, '2025-12-01 15:09:38'),
(3, 'Sylhet', 'Sylhet Division', 'Known for tea gardens and natural beauty', 'hill', 'https://images.unsplash.com/photo-1643001607577-0a0332e79aab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U3lsaGV0fGVufDB8fDB8fHww', 1, '2025-12-01 15:09:38'),
(4, 'Bandarban', 'Chittagong Division', 'Hill district with waterfalls and tribal culture', 'hill', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4', 1, '2025-12-01 15:09:38'),
(5, 'Rangamati', 'Chittagong Division', 'Lake city with Kaptai Lake and tribal villages', 'hill', 'https://images.unsplash.com/photo-1645985926275-d2184d7c2d5c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8UmFuZ2FtYXRpfGVufDB8fDB8fHww', 0, '2025-12-01 15:09:38'),
(6, 'Dhaka', 'Dhaka Division', 'Capital city with rich Mughal heritage', 'historical', 'https://images.unsplash.com/photo-1567456145956-47f91e4ca3dd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZGhha2F8ZW58MHx8MHx8fDA%3D', 0, '2025-12-01 15:09:38'),
(7, 'Saint Martin', 'Chittagong Division', 'Only coral island in Bangladesh', 'beach', 'https://images.unsplash.com/photo-1585075996695-95b3501e11f2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFNhaW50JTIwTWFydGlufGVufDB8fDB8fHww', 0, '2025-12-01 15:09:38'),
(8, 'Paharpur', 'Rajshahi Division', 'UNESCO World Heritage Site with ancient Buddhist monastery', 'historical', 'https://images.unsplash.com/photo-1548013146-72479768bada', 0, '2025-12-01 15:09:38');

-- --------------------------------------------------------

--
-- Table structure for table `hire_tour_guide`
--

CREATE TABLE `hire_tour_guide` (
  `hire_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `guide_id` int(11) NOT NULL,
  `hire_date` date NOT NULL,
  `special_requests` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `hire_tour_guide`
--

INSERT INTO `hire_tour_guide` (`hire_id`, `user_id`, `guide_id`, `hire_date`, `special_requests`) VALUES
(1, 1, 2, '2025-01-15', 'Need a guide fluent in English and French.'),
(2, 2, 4, '2025-01-18', 'Interested in wildlife photography spots.'),
(3, 3, 1, '2025-01-20', 'Focus on historical landmarks and museums.'),
(4, 4, 5, '2025-01-22', 'Luxury private tour with flexible schedule.'),
(5, 5, 3, '2025-01-25', 'Local food tour and cultural experience preferred.'),
(6, 27, 2, '2025-12-20', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `hotels`
--

CREATE TABLE `hotels` (
  `hotel_id` int(11) NOT NULL,
  `destination_id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `address` text NOT NULL,
  `rating` decimal(2,1) DEFAULT 0.0 CHECK (`rating` >= 0 and `rating` <= 5),
  `price_per_night` decimal(10,2) NOT NULL CHECK (`price_per_night` > 0),
  `total_rooms` int(11) NOT NULL CHECK (`total_rooms` > 0),
  `available_rooms` int(11) NOT NULL DEFAULT 0,
  `amenities` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`amenities`)),
  `image_url` varchar(255) DEFAULT NULL
) ;

--
-- Dumping data for table `hotels`
--

INSERT INTO `hotels` (`hotel_id`, `destination_id`, `name`, `address`, `rating`, `price_per_night`, `total_rooms`, `available_rooms`, `amenities`, `image_url`) VALUES
(1, 1, 'Sea Pearl Beach Resort & Spa', 'Inani Beach, Cox\'s Bazar', 4.5, 8000.00, 150, 45, '[\"WiFi\", \"Pool\", \"Spa\", \"Beach Access\", \"Restaurant\", \"Parking\"]', 'https://images.unsplash.com/photo-1571814415741-30afc32b08f3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fFBhbiUyMFBhY2lmaWMlMjBSZXNvcnR8ZW58MHx8MHx8fDA%3D'),
(2, 1, 'Ocean Paradise Hotel', 'Kolatoli Road, Cox\'s Bazar', 4.2, 5500.00, 100, 30, '[\"WiFi\", \"Restaurant\", \"Beach View\", \"Parking\"]', 'https://plus.unsplash.com/premium_photo-1746327707391-d095ac370b9c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fFBhbiUyMFBhY2lmaWMlMjBSZXNvcnR8ZW58MHx8MHx8fDA%3D'),
(3, 2, 'Sundarban Tiger Camp', 'Mongla, Khulna', 4.0, 4000.00, 40, 15, '[\"WiFi\", \"Nature Tours\", \"Restaurant\", \"Boat Service\"]', 'https://images.unsplash.com/photo-1571896349842-33c89424de2d'),
(4, 3, 'Grand Sultan Tea Resort', 'Sreemangal, Sylhet', 4.3, 4500.00, 60, 20, '[\"WiFi\", \"Tea Garden View\", \"Restaurant\", \"Conference Hall\"]', 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb'),
(5, 4, 'Hill View Resort Bandarban', 'Nilgiri Road, Bandarban', 4.7, 5000.00, 50, 18, '[\"WiFi\", \"Mountain View\", \"Restaurant\", \"Trekking Guide\"]', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4'),
(6, 5, 'Parjatan Motel Rangamati', 'Deer Park, Rangamati', 3.8, 3500.00, 35, 12, '[\"WiFi\", \"Lake View\", \"Restaurant\"]', 'https://images.unsplash.com/photo-1612868038841-baff4f349c9b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8UmFuZ2FtYXRpJTIwcmVzb3J0fGVufDB8fDB8fHww'),
(7, 6, 'Pan Pacific Sonargaon Dhaka', 'Karwan Bazar, Dhaka', 4.6, 12000.00, 200, 60, '[\"WiFi\", \"Pool\", \"Gym\", \"Spa\", \"Business Center\", \"Multiple Restaurants\"]', 'https://images.unsplash.com/photo-1734489325458-2322c069e33e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8UGFuJTIwUGFjaWZpYyUyMFJlc29ydHxlbnwwfHwwfHx8MA%3D%3D');

-- --------------------------------------------------------

--
-- Table structure for table `hotel_bookings`
--

CREATE TABLE `hotel_bookings` (
  `booking_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `hotel_id` int(11) NOT NULL,
  `check_in_date` date NOT NULL,
  `check_out_date` date NOT NULL,
  `num_rooms` int(11) NOT NULL CHECK (`num_rooms` > 0),
  `num_guests` int(11) NOT NULL CHECK (`num_guests` > 0),
  `special_requests` text DEFAULT NULL
) ;

--
-- Dumping data for table `hotel_bookings`
--

INSERT INTO `hotel_bookings` (`booking_id`, `user_id`, `hotel_id`, `check_in_date`, `check_out_date`, `num_rooms`, `num_guests`, `special_requests`) VALUES
(1, 8, 1, '2025-12-15', '2025-12-17', 2, 4, NULL),
(2, 9, 3, '2025-12-20', '2025-12-23', 1, 2, NULL),
(3, 10, 4, '2025-12-10', '2025-12-11', 1, 2, NULL),
(4, 11, 5, '2025-12-25', '2025-12-27', 2, 3, NULL),
(5, 27, 5, '2025-12-15', '2025-12-19', 2, 4, NULL),
(6, 27, 5, '2025-12-20', '2025-12-21', 3, 12, 'sqad'),
(7, 27, 1, '2025-12-27', '2025-12-30', 1, 1, 'Please clean the rooms before we arrive');

-- --------------------------------------------------------

--
-- Table structure for table `package_bookings`
--

CREATE TABLE `package_bookings` (
  `booking_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `package_id` int(11) NOT NULL,
  `start_date` date NOT NULL,
  `num_people` int(11) NOT NULL CHECK (`num_people` > 0),
  `special_requests` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `package_bookings`
--

INSERT INTO `package_bookings` (`booking_id`, `user_id`, `package_id`, `start_date`, `num_people`, `special_requests`) VALUES
(1, 8, 1, '2025-12-15', 2, NULL),
(2, 9, 2, '2025-12-20', 4, NULL),
(3, 10, 4, '2025-12-10', 3, NULL),
(4, 11, 5, '2025-12-28', 5, NULL),
(6, 27, 6, '2025-12-12', 1, NULL),
(7, 27, 5, '2025-12-11', 1, NULL),
(8, 27, 6, '2025-12-18', 1, NULL),
(9, 27, 5, '2025-12-26', 3, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `tour_guides`
--

CREATE TABLE `tour_guides` (
  `guide_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `specialization` varchar(100) NOT NULL,
  `experience_years` int(11) DEFAULT 0 CHECK (`experience_years` >= 0),
  `languages` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`languages`)),
  `price_per_day` decimal(10,2) NOT NULL CHECK (`price_per_day` > 0),
  `rating` decimal(2,1) DEFAULT 0.0 CHECK (`rating` >= 0 and `rating` <= 5),
  `bio` text DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tour_guides`
--

INSERT INTO `tour_guides` (`guide_id`, `user_id`, `specialization`, `experience_years`, `languages`, `price_per_day`, `rating`, `bio`, `image_url`) VALUES
(1, 2, 'Historical & Cultural Tours', 8, '[\"Bengali\", \"English\", \"Hindi\"]', 1500.00, 4.8, 'Expert in Dhaka heritage sites and Mughal history', 'https://randomuser.me/api/portraits/men/1.jpg'),
(2, 3, 'Beach & Coastal Tours', 6, '[\"Bengali\", \"English\"]', 1800.00, 4.9, 'Specialist in Cox\'s Bazar and coastal tourism', 'https://randomuser.me/api/portraits/women/1.jpg'),
(3, 4, 'Hill & Adventure Tours', 10, '[\"Bengali\", \"English\", \"Marma\"]', 2000.00, 4.7, 'Experienced trekking guide with tribal culture knowledge', 'https://randomuser.me/api/portraits/men/2.jpg'),
(4, 5, 'Tea Garden Tours', 5, '[\"Bengali\", \"English\"]', 1600.00, 4.6, 'Passionate about tea culture and natural beauty', 'https://randomuser.me/api/portraits/women/2.jpg'),
(5, 6, 'Wildlife & Mangrove Tours', 12, '[\"Bengali\", \"English\"]', 2200.00, 4.9, 'Wildlife expert with extensive Sundarban knowledge', 'https://randomuser.me/api/portraits/men/3.jpg'),
(6, 7, 'Cultural & Village Tours', 4, '[\"Bengali\", \"English\", \"Chakma\"]', 1400.00, 4.5, 'Expert in tribal culture and lake tourism', 'https://randomuser.me/api/portraits/women/3.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `tour_packages`
--

CREATE TABLE `tour_packages` (
  `package_id` int(11) NOT NULL,
  `destination_id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `duration_days` int(11) NOT NULL CHECK (`duration_days` > 0),
  `duration_nights` int(11) NOT NULL CHECK (`duration_nights` >= 0),
  `price_per_person` decimal(10,2) NOT NULL CHECK (`price_per_person` > 0),
  `max_people` int(11) NOT NULL CHECK (`max_people` > 0),
  `includes` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`includes`)),
  `image_url` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ;

--
-- Dumping data for table `tour_packages`
--

INSERT INTO `tour_packages` (`package_id`, `destination_id`, `name`, `description`, `duration_days`, `duration_nights`, `price_per_person`, `max_people`, `includes`, `image_url`, `is_active`, `created_at`) VALUES
(1, 1, 'Cox\'s Bazar Beach Paradise', 'Enjoy world\'s longest sea beach with hotel stay, meals, and sightseeing', 3, 2, 8500.00, 20, '[\"Hotel Accommodation\", \"All Meals\", \"Transport\", \"Guide\", \"Inani Beach Visit\"]', 'https://images.unsplash.com/photo-1665651147145-664ebda525e7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y294JTIwYmF6YXIlMjBzZWElMjBiZWFjaHxlbnwwfHwwfHx8MA%3D%3D', 1, '2025-12-01 15:09:38'),
(2, 2, 'Sundarban Mangrove Adventure', 'Explore largest mangrove forest and spot Royal Bengal Tigers', 4, 3, 12000.00, 15, '[\"Boat Accommodation\", \"All Meals\", \"Wildlife Safari\", \"Guide\", \"Forest Entry Fee\"]', 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44', 1, '2025-12-01 15:09:38'),
(3, 3, 'Sylhet Tea Garden Retreat', 'Visit beautiful tea gardens, waterfalls and experience local culture', 2, 1, 6000.00, 25, '[\"Resort Stay\", \"Breakfast\", \"Transport\", \"Tea Garden Tour\", \"Jaflong Visit\"]', 'https://plus.unsplash.com/premium_photo-1726579708314-f805155839e5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8dGVhZ2FyZGVuJTIwc3lsaGV0fGVufDB8fDB8fHww', 1, '2025-12-01 15:09:38'),
(4, 4, 'Bandarban Hill Trek', 'Trek through hills, visit tribal villages and enjoy waterfalls', 3, 2, 7500.00, 12, '[\"Cottage Stay\", \"All Meals\", \"Trekking Guide\", \"Transport\", \"Boga Lake Trek\"]', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4', 1, '2025-12-01 15:09:38'),
(5, 6, 'Dhaka Heritage Tour', 'Discover historical landmarks and cultural heritage of Dhaka', 1, 0, 2500.00, 30, '[\"Lunch\", \"Transport\", \"Museum Entry\", \"Guide\", \"Lalbagh Fort Visit\"]', 'https://images.unsplash.com/photo-1548013146-72479768bada', 1, '2025-12-01 15:09:38'),
(6, 5, 'Rangamati Lake Adventure', 'Boat rides on Kaptai Lake and visit to tribal villages', 2, 1, 5500.00, 18, '[\"Hotel Stay\", \"Boat Ride\", \"All Meals\", \"Guide\", \"Hanging Bridge Visit\"]', 'https://images.unsplash.com/photo-1668415871150-49c3a37d3fa7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGFrZSUyMGFkdmVudHVyZXxlbnwwfHwwfHx8MA%3D%3D', 1, '2025-12-01 15:09:38');

-- --------------------------------------------------------

--
-- Table structure for table `transportation`
--

CREATE TABLE `transportation` (
  `transport_id` int(11) NOT NULL,
  `type` enum('bus','train','flight') NOT NULL,
  `operator_name` varchar(100) NOT NULL,
  `departure_time` time NOT NULL,
  `arrival_time` time NOT NULL,
  `price` decimal(10,2) NOT NULL CHECK (`price` > 0),
  `total_seats` int(11) NOT NULL CHECK (`total_seats` > 0),
  `from` int(11) NOT NULL,
  `to` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `transportation`
--

INSERT INTO `transportation` (`transport_id`, `type`, `operator_name`, `departure_time`, `arrival_time`, `price`, `total_seats`, `from`, `to`) VALUES
(1, 'bus', 'Green Line Paribahan', '08:00:00', '14:00:00', 800.00, 40, 6, 1),
(2, 'bus', 'Shyamoli Paribahan', '22:00:00', '08:00:00', 1200.00, 36, 6, 1),
(3, 'bus', 'Ena Transport', '07:30:00', '13:30:00', 700.00, 40, 6, 3),
(4, 'bus', 'Hanif Enterprise', '23:00:00', '06:00:00', 900.00, 38, 6, 2),
(5, 'train', 'Suborno Express', '15:00:00', '21:30:00', 650.00, 200, 6, 1),
(6, 'train', 'Parabat Express', '06:30:00', '13:00:00', 550.00, 180, 6, 3),
(7, 'train', 'Sundarban Express', '07:20:00', '14:45:00', 600.00, 200, 6, 2),
(8, 'flight', 'Biman Bangladesh Airlines', '09:00:00', '10:00:00', 4500.00, 150, 6, 1),
(9, 'flight', 'US-Bangla Airlines', '10:30:00', '11:30:00', 5000.00, 120, 6, 1),
(10, 'flight', 'Novoair', '14:00:00', '14:50:00', 3800.00, 100, 6, 3);

-- --------------------------------------------------------

--
-- Table structure for table `transport_bookings`
--

CREATE TABLE `transport_bookings` (
  `booking_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `transport_id` int(11) NOT NULL,
  `journey_date` date NOT NULL,
  `num_passengers` int(11) NOT NULL CHECK (`num_passengers` > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `transport_bookings`
--

INSERT INTO `transport_bookings` (`booking_id`, `user_id`, `transport_id`, `journey_date`, `num_passengers`) VALUES
(1, 8, 1, '2025-12-12', 2),
(2, 9, 5, '2025-12-18', 1),
(3, 10, 8, '2025-12-08', 2),
(4, 12, 2, '2025-12-22', 3),
(5, 27, 3, '2025-12-17', 1),
(6, 27, 1, '2025-12-19', 1),
(7, 27, 4, '2025-12-20', 4),
(8, 27, 4, '2025-12-20', 1),
(9, 27, 2, '2025-12-20', 3),
(10, 27, 1, '2025-12-26', 3),
(11, 27, 1, '2025-12-26', 5),
(12, 27, 5, '2026-01-01', 2),
(13, 27, 1, '2025-12-20', 4),
(14, 27, 1, '2025-12-20', 3),
(15, 27, 1, '2025-12-27', 3);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('customer','admin','guide') NOT NULL DEFAULT 'customer',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `is_active` tinyint(1) DEFAULT 1
) ;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `full_name`, `email`, `phone`, `password_hash`, `role`, `created_at`, `updated_at`, `is_active`) VALUES
(1, 'Admin User', 'admin@daisydale.com', '01712345678', '$2a$10$rYvL9Z7hOqNqJ5qN5qN5qOqN5qN5qN5qN5qN5qN5qN5qN5qN5qN5q', 'admin', '2025-12-01 15:09:38', '2025-12-01 15:09:38', 1),
(2, 'Ahmed Hassan', 'ahmed.hassan@email.com', '01812345679', '$2a$10$rYvL9Z7hOqNqJ5qN5qN5qOqN5qN5qN5qN5qN5qN5qN5qN5qN5qN5q', 'guide', '2025-12-01 15:09:38', '2025-12-01 15:09:38', 1),
(3, 'Fatima Rahman', 'fatima.rahman@email.com', '01912345680', '$2a$10$rYvL9Z7hOqNqJ5qN5qN5qOqN5qN5qN5qN5qN5qN5qN5qN5qN5qN5q', 'guide', '2025-12-01 15:09:38', '2025-12-01 15:09:38', 1),
(4, 'Kamal Uddin', 'kamal.uddin@email.com', '01612345681', '$2a$10$rYvL9Z7hOqNqJ5qN5qN5qOqN5qN5qN5qN5qN5qN5qN5qN5qN5qN5q', 'guide', '2025-12-01 15:09:38', '2025-12-01 15:09:38', 1),
(5, 'Nusrat Jahan', 'nusrat.jahan@email.com', '01512345682', '$2a$10$rYvL9Z7hOqNqJ5qN5qN5qOqN5qN5qN5qN5qN5qN5qN5qN5qN5qN5q', 'guide', '2025-12-01 15:09:38', '2025-12-01 15:09:38', 1),
(6, 'Rafiqul Islam', 'rafiqul.islam@email.com', '01412345683', '$2a$10$rYvL9Z7hOqNqJ5qN5qN5qOqN5qN5qN5qN5qN5qN5qN5qN5qN5qN5q', 'guide', '2025-12-01 15:09:38', '2025-12-01 15:09:38', 1),
(7, 'Sumaiya Akter', 'sumaiya.akter@email.com', '01312345684', '$2a$10$rYvL9Z7hOqNqJ5qN5qN5qOqN5qN5qN5qN5qN5qN5qN5qN5qN5qN5q', 'guide', '2025-12-01 15:09:38', '2025-12-01 15:09:38', 1),
(8, 'Tasnim Ahmed', 'tasnim.ahmed@email.com', '01712345685', '$2a$10$rYvL9Z7hOqNqJ5qN5qN5qOqN5qN5qN5qN5qN5qN5qN5qN5qN5qN5q', 'customer', '2025-12-01 15:09:38', '2025-12-01 15:09:38', 1),
(9, 'Rahim Khan', 'rahim.khan@email.com', '01812345686', '$2a$10$rYvL9Z7hOqNqJ5qN5qN5qOqN5qN5qN5qN5qN5qN5qN5qN5qN5qN5q', 'customer', '2025-12-01 15:09:38', '2025-12-01 15:09:38', 1),
(10, 'Sabrina Islam', 'sabrina.islam@email.com', '01912345687', '$2a$10$rYvL9Z7hOqNqJ5qN5qN5qOqN5qN5qN5qN5qN5qN5qN5qN5qN5qN5q', 'customer', '2025-12-01 15:09:38', '2025-12-01 15:09:38', 1),
(11, 'John Doe', 'john.doe@email.com', '01612345688', '$2a$10$rYvL9Z7hOqNqJ5qN5qN5qOqN5qN5qN5qN5qN5qN5qN5qN5qN5qN5q', 'customer', '2025-12-01 15:09:38', '2025-12-01 15:09:38', 1),
(12, 'Sarah Wilson', 'sarah.wilson@email.com', '01512345689', '$2a$10$rYvL9Z7hOqNqJ5qN5qN5qOqN5qN5qN5qN5qN5qN5qN5qN5qN5qN5q', 'customer', '2025-12-01 15:09:38', '2025-12-01 15:09:38', 1),
(14, 'taskin', 'taskin@gmail.com', '01823333484', '1234admin', 'customer', '2025-12-02 06:03:06', '2025-12-02 06:03:06', 1),
(27, 'Fazly Fardin Chowdhury', 'fardin@gmail.com', '01823333484', '1234admin', 'customer', '2025-12-02 06:12:03', '2025-12-02 06:12:03', 1),
(28, 'rakib', 'rakib@gmail.com', '01823333484', '1234admin', 'customer', '2025-12-10 06:26:19', '2025-12-10 06:26:19', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `destinations`
--
ALTER TABLE `destinations`
  ADD PRIMARY KEY (`destination_id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `hire_tour_guide`
--
ALTER TABLE `hire_tour_guide`
  ADD PRIMARY KEY (`hire_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `hotels`
--
ALTER TABLE `hotels`
  ADD PRIMARY KEY (`hotel_id`),
  ADD KEY `idx_hotel_destination` (`destination_id`);

--
-- Indexes for table `hotel_bookings`
--
ALTER TABLE `hotel_bookings`
  ADD PRIMARY KEY (`booking_id`),
  ADD KEY `hotel_id` (`hotel_id`),
  ADD KEY `idx_booking_user` (`user_id`);

--
-- Indexes for table `package_bookings`
--
ALTER TABLE `package_bookings`
  ADD PRIMARY KEY (`booking_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `package_id` (`package_id`);

--
-- Indexes for table `tour_guides`
--
ALTER TABLE `tour_guides`
  ADD PRIMARY KEY (`guide_id`),
  ADD UNIQUE KEY `user_id` (`user_id`);

--
-- Indexes for table `tour_packages`
--
ALTER TABLE `tour_packages`
  ADD PRIMARY KEY (`package_id`),
  ADD KEY `idx_package_destination` (`destination_id`);

--
-- Indexes for table `transportation`
--
ALTER TABLE `transportation`
  ADD PRIMARY KEY (`transport_id`),
  ADD KEY `fk_transport_from` (`from`),
  ADD KEY `fk_transport_to` (`to`);

--
-- Indexes for table `transport_bookings`
--
ALTER TABLE `transport_bookings`
  ADD PRIMARY KEY (`booking_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `transport_id` (`transport_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `idx_user_email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `destinations`
--
ALTER TABLE `destinations`
  MODIFY `destination_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `hire_tour_guide`
--
ALTER TABLE `hire_tour_guide`
  MODIFY `hire_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `hotels`
--
ALTER TABLE `hotels`
  MODIFY `hotel_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `hotel_bookings`
--
ALTER TABLE `hotel_bookings`
  MODIFY `booking_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `package_bookings`
--
ALTER TABLE `package_bookings`
  MODIFY `booking_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `tour_guides`
--
ALTER TABLE `tour_guides`
  MODIFY `guide_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `tour_packages`
--
ALTER TABLE `tour_packages`
  MODIFY `package_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `transportation`
--
ALTER TABLE `transportation`
  MODIFY `transport_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `transport_bookings`
--
ALTER TABLE `transport_bookings`
  MODIFY `booking_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `hire_tour_guide`
--
ALTER TABLE `hire_tour_guide`
  ADD CONSTRAINT `hire_tour_guide_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE;

--
-- Constraints for table `hotels`
--
ALTER TABLE `hotels`
  ADD CONSTRAINT `hotels_ibfk_1` FOREIGN KEY (`destination_id`) REFERENCES `destinations` (`destination_id`) ON DELETE CASCADE;

--
-- Constraints for table `hotel_bookings`
--
ALTER TABLE `hotel_bookings`
  ADD CONSTRAINT `hotel_bookings_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `hotel_bookings_ibfk_2` FOREIGN KEY (`hotel_id`) REFERENCES `hotels` (`hotel_id`) ON DELETE CASCADE;

--
-- Constraints for table `package_bookings`
--
ALTER TABLE `package_bookings`
  ADD CONSTRAINT `package_bookings_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `package_bookings_ibfk_2` FOREIGN KEY (`package_id`) REFERENCES `tour_packages` (`package_id`) ON DELETE CASCADE;

--
-- Constraints for table `tour_guides`
--
ALTER TABLE `tour_guides`
  ADD CONSTRAINT `tour_guides_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE;

--
-- Constraints for table `tour_packages`
--
ALTER TABLE `tour_packages`
  ADD CONSTRAINT `tour_packages_ibfk_1` FOREIGN KEY (`destination_id`) REFERENCES `destinations` (`destination_id`) ON DELETE CASCADE;

--
-- Constraints for table `transportation`
--
ALTER TABLE `transportation`
  ADD CONSTRAINT `fk_transport_from` FOREIGN KEY (`from`) REFERENCES `destinations` (`destination_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_transport_to` FOREIGN KEY (`to`) REFERENCES `destinations` (`destination_id`) ON UPDATE CASCADE;

--
-- Constraints for table `transport_bookings`
--
ALTER TABLE `transport_bookings`
  ADD CONSTRAINT `transport_bookings_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `transport_bookings_ibfk_2` FOREIGN KEY (`transport_id`) REFERENCES `transportation` (`transport_id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
