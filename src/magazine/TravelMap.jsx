import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./TravelMap.css";
import empirePhoto from "../assets/images/new-york/14.jpg";
import memorialPhoto from "../assets/images/new-york/17.jpg";
import brooklynPhoto from "../assets/images/new-york/13.jpg";
import momaPhoto from "../assets/images/MoMa/moma9.jpg";
import guggenheimPhoto from "../assets/images/solomon-moseum/gug3.jpg";
import historyPhoto from "../assets/images/museum-history/history4.jpg";
// import momaPhoto from "../assets/images/moma/moma9.jpg";
// import guggenheimPhoto from "../assets/images/solomon-moseum/gug3.jpg";
// import historyPhoto from "../assets/images/natural-history/history4.jpg";

const places = [
  {
    name: "Empire State Building",
    position: [40.7484, -73.9857],
    description: "One of New York's most iconic landmarks.",
    image: empirePhoto,
    website: "https://www.esbnyc.com/",
  },
  {
    name: "9/11 Memorial",
    position: [40.7115, -74.0134],
    description: "A place of remembrance and reflection.",
    image: memorialPhoto,
    website: "https://www.911memorial.org/",
  },
  {
    name: "Brooklyn Bridge",
    position: [40.7061, -73.9969],
    description: "An iconic bridge connecting Manhattan and Brooklyn.",
    image: brooklynPhoto,
  },
  {
    name: "Museum of Modern Art (MoMA)",
    position: [40.7614, -73.9776],
    description: "A world of modern and contemporary art.",
    image: momaPhoto,
    website: "https://www.moma.org/",
  },
  {
    name: "Guggenheim Museum",
    position: [40.783, -73.959],
    description: "An architectural landmark and art museum.",
    image: guggenheimPhoto,
    website: "https://www.guggenheim.org/",
  },
  {
    name: "American Museum of Natural History",
    position: [40.7813, -73.974],
    description: "Discover the wonders of nature and science.",
    image: historyPhoto,
    website: "https://www.amnh.org/",
  },
];

const minimalMarker = L.divIcon({
  className: "minimal-map-marker",
  html: '<div class="marker-dot"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

function TravelMap() {
  return (
    <div className="travel-map">
      <MapContainer
        center={[40.758, -73.9855]}
        zoom={12}
        scrollWheelZoom={false}
        zoomControl={false}
        className="map-container"
      >
        <ZoomControl position="bottomleft" />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {places.map((place) => (
          <Marker
            key={place.name}
            position={place.position}
            icon={minimalMarker}
          >
            <Popup>
              <div className="map-popup">
                {place.image && (
                  <img
                    src={place.image}
                    alt={place.name}
                    className="map-popup-image"
                  />
                )}
                <strong>{place.name}</strong>
                <p>{place.description}</p>

                <div className="map-popup-links">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${place.position[0]},${place.position[1]}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on Google Maps ↗
                  </a>

                  {place.website && (
                    <a href={place.website} target="_blank" rel="noreferrer">
                      Official website ↗
                    </a>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default TravelMap;
