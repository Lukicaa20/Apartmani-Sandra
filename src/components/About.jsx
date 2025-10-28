import React from "react";
import "../style/About.scss";
import { FaTripadvisor, FaAirbnb } from "react-icons/fa";
import { TbBrandBooking } from "react-icons/tb";

const About = () => {
  return (
    <section className="about">
      <h2>About Us</h2>
      <p>
        We are the Brkić family, and for the past five years, we have been
        joyfully welcoming guests to our island of Vir. It all started with a
        simple wish – to share our home with others and create a place where
        everyone feels welcome.
      </p>
      <p>
        For us, renting apartments is not just a job; it’s an opportunity to
        meet new people, share the beauty of the island, and offer our guests a
        peaceful spot to relax. We make sure everything is clean, tidy, and
        comfortable – just the way we would like to be welcomed ourselves.
      </p>
      <p>
        The best part is when guests return, because it means we succeeded –
        that they felt at home with us.
      </p>
      <p className="highlight">
        Welcome to our home on Vir – we look forward to meeting you!
      </p>

      {/* Partners Section */}
      <div className="partners">
        <p>In collaboration with</p>
        <div className="partners-icons">
          <a
            href="https://www.booking.com/index.hr.html"
            target="_blank"
            rel="noopener noreferrer"
            className="booking-link"
          >
            <TbBrandBooking size={50} title="Booking.com" />
          </a>
          <a
            href="https://www.tripadvisor.com.hr"
            target="_blank"
            rel="noopener noreferrer"
            className="tripadvisor-link"
          >
            <FaTripadvisor size={50} title="TripAdvisor" />
          </a>
          <a
            href="https://www.airbnb.com.hr"
            target="_blank"
            rel="noopener noreferrer"
            className="airbnb-link"
          >
            <FaAirbnb size={50} title="Airbnb" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
