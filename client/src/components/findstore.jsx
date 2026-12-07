import React, { useEffect, useState } from "react";
import axios from "axios";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import '../css/findstore.css';


const STORES = [
  {
    id: 1,
    name: "Corebyte Flagship Store",
    city: "Stockholm",
    address: "Sveavägen 44, 111 34 Stockholm",
    hours: "Mon–Sat: 10:00–20:00, Sun: 11:00–17:00",
    lat: 59.338,
    lng: 18.061,
  },
  {
    id: 2,
    name: "Corebyte Tech Hub",
    city: "Gothenburg",
    address: "Östra Hamngatan 28, 411 09 Göteborg",
    hours: "Mon–Sat: 10:00–19:00, Sun: Closed",
    lat: 57.707,
    lng: 11.967,
  },
  {
    id: 3,
    name: "Corebyte Express",
    city: "Malmö",
    address: "Södra Förstadsgatan 19, 211 43 Malmö",
    hours: "Mon–Sat: 10:00–19:00, Sun: 12:00–16:00",
    lat: 55.596,
    lng: 13.001,
  },
  {
    id: 4,
    name: "Corebyte Outlet & Service",
    city: "Uppsala",
    address: "Dragarbrunnsgatan 32, 753 20 Uppsala",
    hours: "Mon–Fri: 10:00–18:30, Sat: 10:00–16:00",
    lat: 59.859,
    lng: 17.639,
  },
];

// Haversine formula: vraća udaljenost u kilometrima između dvije tačke
function getDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371; // poluprečnik Zemlje u km

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

const FindStore = () => {
  const [userLocation, setUserLocation] = useState(null); // { city, lat, lng }
  const [selectedCity, setSelectedCity] = useState("ALL");
  const [loadingLocation, setLoadingLocation] = useState(true);
  const [locationNote, setLocationNote] = useState("");

  const detectByIp = async () => {
    try {
      setLoadingLocation(true);
      setLocationNote("");

      // Besplatni IP geolokacijski endpoint (može vratiti IP/ISP lokaciju)
      const res = await axios.get("https://ipapi.co/json/");
      const { city, latitude, longitude } = res.data || {};

      if (typeof latitude === "number" && typeof longitude === "number") {
        setUserLocation({
          city: city || "Your estimated area",
          lat: latitude,
          lng: longitude,
        });
      } else {
        setLocationNote("Could not detect exact coordinates from IP. You can filter by city manually.");
      }
    } catch (err) {
      console.error("IP lookup failed:", err);
      setLocationNote("IP location unavailable right now. Choose a city from the filter.");
    } finally {
      setLoadingLocation(false);
    }
  };

  useEffect(() => {
    detectByIp();
  }, []);

  const storesWithDistance = STORES.map((store) => {
    const distanceKm = userLocation
      ? getDistanceKm(userLocation.lat, userLocation.lng, store.lat, store.lng)
      : null;

    return { ...store, distanceKm };
  })
    .filter((store) => selectedCity === "ALL" || store.city === selectedCity)
    .sort((a, b) => {
      if (a.distanceKm === null || b.distanceKm === null) return 0;
      return a.distanceKm - b.distanceKm;
    });

  const nearestStore =
    userLocation && storesWithDistance.length > 0 && storesWithDistance[0].distanceKm !== null
      ? storesWithDistance[0]
      : null;

  return (
    <section className="py-4 text-white findstorePage">
      <Row className="mb-4 align-items-end g-3">
        <Col md={6}>
          <h2>Find a Corebyte Store</h2>
          {loadingLocation ? (
            <p className="text-secondary mb-0">Estimating your location via IP...</p>
          ) : userLocation ? (
            <p className="mb-0">
              Estimated location: <strong>{userLocation.city}</strong>
              {nearestStore && (
                <> — nearest store: <strong>{nearestStore.name}</strong> ({nearestStore.distanceKm.toFixed(1)} km)</>
              )}
            </p>
          ) : (
            <p className="text-secondary mb-0">{locationNote}</p>
          )}
        </Col>

        <Col md={4}>
          <Form.Group controlId="storeCityFilter">
            <Form.Label>Filter by city</Form.Label>
            <Form.Select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
            >
              <option value="ALL">All cities (sorted by distance)</option>
              {STORES.map((store) => (
                <option key={store.id} value={store.city}>
                  {store.city}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={2}>
          <button
            type="button"
            className="btn btn-outline-light w-100"
            onClick={detectByIp}
            disabled={loadingLocation}
          >
            Refresh IP
          </button>
        </Col>
      </Row>

      <Row className="g-3">
        {storesWithDistance.map((store) => (
          <Col key={store.id} md={6}>
            <div className="p-3 rounded border border-secondary bg-dark bg-opacity-75 h-100">
              <div className="d-flex justify-content-between align-items-start">
                <h5 className="mb-1">{store.name}</h5>
                {store.distanceKm !== null && (
                  <span className="badge bg-success">
                    {store.distanceKm.toFixed(1)} km
                  </span>
                )}
              </div>
              <p className="mb-1">
                <strong>{store.city}</strong> — {store.address}
              </p>
              <small className="text-secondary d-block">{store.hours}</small>
            </div>
          </Col>
        ))}
      </Row>
    </section>
  );
};

export default FindStore;