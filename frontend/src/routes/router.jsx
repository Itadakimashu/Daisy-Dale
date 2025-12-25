import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/mainlayout";
import HomePage from "../pages/Homepage";
import TicketsPage from "../pages/TicketsPage";
import HotelsPage from "../pages/HotelsPage";
import TourPackagesPage from "../pages/TourPackagesPage";
import TourGuidesPage from "../pages/TourGuidesPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import PakageBookingPage from "../pages/PakageBookingPage";
import HotelBookingPage from "../pages/HotelBookingPage";
import BookTicketsPage from "../pages/BookTicketsPage";
import ProfilePage from "../pages/ProfilePage";
import HireGuidePage from "../pages/HireGuidePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "tickets",
        element: <TicketsPage />,
      },
      {
        path: "tickets/:id",
        element: <BookTicketsPage />,
      },
      {
        path: "hotels",
        element: <HotelsPage />,
      },
      {
        path: "hotels/:id/book",
        element: <HotelBookingPage />,
      },
      {
        path: "packages",
        element: <TourPackagesPage />,
      },
      {
        path: "packages/:id/book",
        element: <PakageBookingPage />,
      },
      {
        path: "guides",
        element: <TourGuidesPage />,
      },
      {
        path: "guides/:id/hire",
        element: <HireGuidePage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
      {
        path: "profile",
        element: <ProfilePage />,
      },
    ],
  },
]);

export default router;
