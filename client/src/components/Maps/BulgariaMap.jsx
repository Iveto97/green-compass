import { useEffect, useRef, useState } from "react";

import L from "leaflet";

import { useData } from "../../context/DataContext";
import { createMarker } from "../../utils/createMarker.js";

import "leaflet/dist/leaflet.css";
import "./Maps.css";

import waterfallPin from "../../assets/markers/waterfallPin.svg";
import archPin from "../../assets/markers/archPin.svg";
import monumentPin from "../../assets/markers/monumentPin.svg";
import churchPin from "../../assets/markers/churchPin.svg";
import fossil from "../../assets/markers/fossil.svg";
import cave from "../../assets/markers/cave.svg";
import palace from "../../assets/markers/palace.svg";
import { LuWaves, LuSun, LuMountain, LuTrees } from "react-icons/lu";
import { PiChurchLight } from "react-icons/pi";
import { LuCastle } from "react-icons/lu";
import { CiBank } from "react-icons/ci";
import filterData from "../../utils/filterData.js";

export default function BulgariaMap() {
  const markerIcon = {
    водопад: createMarker(waterfallPin),
    арка: createMarker(archPin),
    паметник: createMarker(monumentPin),
    манастир: createMarker(churchPin),
    археология: createMarker(fossil),
    нос: createMarker(monumentPin),
    история: createMarker(monumentPin),
    пещера: createMarker(cave),
    култура: createMarker(palace),
    природа: createMarker(palace),
  };

  const legendIcon = {
    Природа: <LuTrees />,
    История: <LuCastle />,
    "Манастири и храмове": <PiChurchLight />,
    "Култура и архитектура": <CiBank />,
  };
  const { mapPlaces, fetchPlacesForMap } = useData();

  useEffect(() => {
    fetchPlacesForMap();
  }, []);

  const [filters, setFilters] = useState({
    searchTerm: "",
    category: ["Всички"],
    region: "Всички",
    mainCategory: "Всички",
  });

  const filteredMapPlaces = filterData(mapPlaces, filters);

  const filteredCategory = [];
  mapPlaces.map((p) => {
    if (!filteredCategory.includes(p["main_category"])) {
      filteredCategory.push(p["main_category"]);
    }
  });

  const mapContainer = useRef(null);
  const map = useRef(null);
  const markersLayer = useRef(null);

  useEffect(() => {
    map.current = L.map(mapContainer.current, {
      center: [42.766, 25.238],
      zoom: 7,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map.current);

    markersLayer.current = L.layerGroup().addTo(map.current);

    return () => {
      map.current.remove();
      map.current = null;
      markersLayer.current = null;
    };
  }, []);

  useEffect(() => {
    if (!markersLayer.current) return;

    markersLayer.current.clearLayers();

    filteredMapPlaces.forEach((place) => {
      const category = place.category.toLowerCase();
      const leafletMarker = L.marker(place.coordinates, {
        icon: markerIcon[category],
      });

      leafletMarker.bindPopup(place.name).addTo(markersLayer.current);
    });
  }, [filteredMapPlaces]);

  return (
    <section id="bg-map" className="bg-map-section">
      <h1>KАРТА НА БЪЛГАРИЯ</h1>
      <p>
        Открий най-красивите природни и исторически забележителности из цяла
        България.
      </p>
      <div className="map-container">
        <div className="info-map">
          <div className="info-header-map">
            <h2>
              Легенда <hr className="gold-line" />
            </h2>
            <span className="eyebrow">
              ИЗБЕРИ МЯСТО И ТРЪГНИ НА ПРИКЛЮЧЕНИЕ
            </span>
          </div>
          <div className="legend">
            {filteredCategory.map((place) => (
              <div className="legend-item" key={place}>
                <button
                  type="button"
                  className="legend-btn"
                  onClick={() =>
                    setFilters({
                      ...filters,
                      mainCategory: place,
                    })
                  }
                >
                  <span className="legend-icon">{legendIcon[place]}</span>
                  <span className="legend-title">{place}</span>
                  <span className="legend-count">
                    {
                      mapPlaces.filter((el) => el["main_category"] === place)
                        .length
                    }{" "}
                    места
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-map-wrap">
          <div ref={mapContainer} className="bg-map" />
        </div>
      </div>
    </section>
  );
}
