import {
  FaPlane,
  FaHotel,
  FaMapMarkedAlt,
  FaUserTie,
  FaBlog,
  FaTicketAlt,
} from "react-icons/fa";
import { Link } from "react-router";

const Services = () => {
  const services = [
    {
      icon: <FaTicketAlt className="text-5xl text-secondary" />,
      title: "Book Tickets",
      description:
        "Buy bus, train, and flight tickets online with ease. No more long queues!",
      link: "/tickets",
    },
    {
      icon: <FaHotel className="text-5xl text-secondary" />,
      title: "Hotel Reservations",
      description:
        "Reserve hotels at tourist destinations from the comfort of your home.",
      link: "/hotels",
    },
    {
      icon: <FaMapMarkedAlt className="text-5xl text-secondary" />,
      title: "Tour Packages",
      description:
        "Explore curated tour packages designed for the best travel experience.",
      link: "/packages",
    },
  ];

  return (
    <div className="py-16 bg-base-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-gray-600">
            Everything you need for a perfect journey in one place
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link to={service.link} key={index}>
              <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 cursor-pointer h-full">
                <div className="card-body items-center text-center">
                  <div className="mb-4">{service.icon}</div>
                  <h3 className="card-title text-2xl mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                  <div className="card-actions mt-4">
                    <button className="btn btn-secondary btn-sm text-white">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
