import React from "react";
import "../style/Footer.scss";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Lijeva strana */}
      <div className="footer-left">
        <div className="footer-contact">
          <p>
            <strong>Apartmani Sandra Vir</strong>
          </p>
          <p>Brdonja 13 III, Vir, Croatia</p>
          <p>Phone: +385 91 234 5678</p>
          <p>Email: info@sandra-vir.com</p>
          <p>Owner: Sandra Brkić</p>
        </div>

        <div className="footer-slogan">
          <p>"Your home away from home on the beautiful island of Vir"</p>
        </div>

        <div className="footer-social">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebook size={25} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram size={25} />
          </a>
        </div>

        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Apartmani Sandra Vir. All rights
          reserved.
        </p>
        <p className="footer-author">Website by Luka Kolak</p>
      </div>

      {/* Desna strana - mapa */}
      <div className="footer-map">
        <GoogleMap
          mapContainerClassName="map-container"
          center={{ lat: 44.308086458549326, lng: 15.07597001868524 }}
          zoom={15}
        >
          <Marker
            position={{ lat: 44.308086458549326, lng: 15.07597001868524 }}
          />
        </GoogleMap>
      </div>
    </footer>
  );
};

export default Footer;
