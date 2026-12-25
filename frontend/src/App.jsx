import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Reservation from "./pages/Reservation.jsx";
import Inspection from "./pages/Inspection.jsx";
import CarDetails from "./pages/CarDetails.jsx";

// Remonte en haut à chaque changement de page, ou va à l'ancre (#fleet...)
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();

  // Pages sans navbar ni footer
  const bare = pathname.startsWith("/voiture/");

  return (
    <>
      <ScrollManager />
      {!bare && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/voiture/:carId" element={<CarDetails />} />
          <Route path="/reservation/:carId" element={<Reservation />} />
          <Route path="/inspection/:type" element={<Inspection />} />
        </Routes>
      </main>
      {!bare && <Footer />}
    </>
  );
}