import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  HashRouter,
} from "react-router-dom";
import Home from "./pages/Home";
import Apartment from "./pages/Apartment";
import { LoadScript } from "@react-google-maps/api";
import { apartment1_pic } from "../public/apartment_1/apartment1.js";
import { apartment2_pic } from "../public/apartment_2/apartment2.js";
import { apartment3_pic } from "../public/apartment_3/apartment3.js";
import { apartment4_pic } from "../public/apartment_4/apartment4.js";

function App() {
  const [weather, setWeather] = useState(null);

  const isMobile = window.innerWidth <= 768;

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=44.3036&longitude=15.0856&current_weather=true"
    )
      .then((res) => res.json())
      .then(
        (data) => data?.current_weather && setWeather(data.current_weather)
      );
  }, []);

  return (
    <LoadScript googleMapsApiKey="AIzaSyAbjgfr4tadUmBMlQjC1jV_pP7n-MzOgnk">
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />

          <Route
            path="/home"
            element={<Home weather={weather} isMobile={isMobile} />}
          />

          <Route
            path="/apartman1"
            element={
              <Apartment
                title={"Apartment #1"}
                description={
                  "Spacious one-bedroom apartment with a private terrace, perfect for couples or small families.The apartment features a fully equipped kitchen, air conditioning, free Wi-Fi, and a cozy living area. Guests can enjoy their own separate terrace ideal for morning coffee or evening relaxation. The interior is bright and modern, designed for comfort and functionality. Located in a peaceful area of the house, ensuring privacy and a relaxing stay."
                }
                pics={apartment1_pic}
                isMobile={isMobile}
              />
            }
          />
          <Route
            path="/apartman2"
            element={
              <Apartment
                title={"Apartment #2"}
                description={
                  "Comfortable ground-floor apartment with a separate entrance and private terrace. Ideal for couples or small families seeking peace and privacy. The apartment includes a fully equipped kitchen, air conditioning, free Wi-Fi, and a spacious living room connected to the terrace. Its private entrance provides complete independence from other guests, making it a perfect choice for a quiet and relaxing stay."
                }
                pics={apartment2_pic}
                isMobile={isMobile}
              />
            }
          />
          <Route
            path="/apartman3"
            element={
              <Apartment
                title={"Apartment #3"}
                description={
                  "Bright first-floor apartment with a stunning view of the sea and Mount Velebit. Perfect for couples who enjoy relaxing mornings with a view. The apartment offers a shared terrace, fully equipped kitchen, air conditioning, and free Wi-Fi. The interior combines simplicity and comfort, while large windows fill the space with natural light and offer beautiful scenery throughout the day."
                }
                pics={apartment3_pic}
                isMobile={isMobile}
              />
            }
          />
          <Route
            path="/apartman4"
            element={
              <Apartment
                title={"Apartment #4"}
                description={
                  "Bright first-floor apartment with a stunning view of the sea and Mount Velebit. Perfect for couples who enjoy relaxing mornings with a view. The apartment offers a shared terrace, fully equipped kitchen, air conditioning, and free Wi-Fi. The interior combines simplicity and comfort, while large windows fill the space with natural light and offer beautiful scenery throughout the day."
                }
                pics={apartment4_pic}
                isMobile={isMobile}
              />
            }
          />
        </Routes>
      </HashRouter>
    </LoadScript>
  );
}

export default App;
