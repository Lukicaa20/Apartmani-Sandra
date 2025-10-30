import React, { useRef, useEffect } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import "../style/Apartment.scss";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

// React Icons
import {
  FaBed,
  FaWifi,
  FaTv,
  FaSnowflake,
  FaBath,
  FaUtensils,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const Apartment = ({ title, description, pics, isMobile }) => {
  const sliderRef = useRef(null);

  const NextArrow = ({ onClick }) => (
    <div className="arrow next" onClick={onClick}>
      <FaChevronRight />
    </div>
  );

  const PrevArrow = ({ onClick }) => (
    <div className="arrow prev" onClick={onClick}>
      <FaChevronLeft />
    </div>
  );

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    lazyLoad: false,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  const finalSettings = isMobile
    ? { ...settings, arrows: false }
    : { ...settings, arrows: true };

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (sliderRef.current) {
        sliderRef.current.slickGoTo(0);
        window.dispatchEvent(new Event("resize"));
      }
    }, 200);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      <Nav isMobile={isMobile} />
      <section className="apartment">
        <h1 className="apartment__title">{title}</h1>
        <p className="apartment__desc">{description}</p>
        <div className="apartment__features">
          <div className="feature">
            <FaBed className="feature__icon" />
          </div>
          <div className="feature">
            <FaBath className="feature__icon" />
          </div>
          <div className="feature">
            <FaSnowflake className="feature__icon" />
          </div>
          <div className="feature">
            <FaWifi className="feature__icon" />
          </div>
          <div className="feature">
            <FaUtensils className="feature__icon" />
          </div>
          <div className="feature">
            <FaTv className="feature__icon" />
          </div>
        </div>

        {/* SLIDER */}
        <div className="apartment__slider">
          <Slider ref={sliderRef} {...finalSettings}>
            {pics.map((src, i) => (
              <div className="slide" key={i}>
                <img
                  src={src}
                  alt={`Slika ${i + 1}`}
                  className="slide-img"
                  loading="lazy"
                />
              </div>
            ))}
          </Slider>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Apartment;
