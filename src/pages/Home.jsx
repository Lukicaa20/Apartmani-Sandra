import React from "react";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import "../style/reset.scss";
import About from "../components/About";
import Footer from "../components/Footer";

const Home = ({ weather, isMobile }) => {
  return (
    <>
      <Nav isMobile={isMobile} />
      <Hero weather={weather} />
      <About />
      <Footer />
    </>
  );
};

export default Home;
