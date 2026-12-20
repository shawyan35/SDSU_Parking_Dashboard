import PropTypes from 'prop-types';
import { divIcon } from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { openDirections } from '../utils/directions';

const getStatus = (available, total) => {
  const percentage = (available / total) * 100;
  if (percentage > 20) return 'available';
  if (percentage > 5) return 'limited';
  return 'full';
};

const createPin = ({ mapLabel, available, total, locationVerified }) =>
  divIcon({
    className: `map-pin ${getStatus(available, total)}${locationVerified ? '' : ' unverified'}`,
    html: `<span class="map-pin-label">${mapLabel}</span><span class="map-pin-count">${available}</span>`,
    iconSize: [54, 40],
    iconAnchor: [27, 48],
    popupAnchor: [0, -46]
  });

const CampusMap = ({ parkingData }) => (
  <div className="campus-map-container">
    <MapContainer
      className="campus-map"
      bounds={parkingData.map(({ coordinates }) => [coordinates.lat, coordinates.lng])}
      boundsOptions={{ paddingTopLeft: [32, 56], paddingBottomRight: [32, 24] }}
      zoomSnap={0.25}
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      {parkingData.map((structure) => (
        <Marker
          key={structure.id}
          position={[structure.coordinates.lat, structure.coordinates.lng]}
          icon={createPin(structure)}
          title={structure.name}
          riseOnHover
        >
          <Popup minWidth={220}>
            <h3>{structure.name}</h3>
            <p>{structure.location}</p>
            <p className="map-popup-spots">
              <strong>{structure.available}</strong> of {structure.total} spots available
            </p>
            <p>Permit: {structure.permitType}</p>
            {!structure.locationVerified && (
              <p className="map-popup-note">Pin location is unverified</p>
            )}
            <button
              className="directions-button"
              onClick={() => openDirections(structure.coordinates, structure.name)}
            >
              Get Directions
            </button>
          </Popup>
        </Marker>
      ))}
    </MapContainer>

    <div className="map-legend">
      <div className="legend-item">
        <span className="legend-color available" />
        Available (over 20%)
      </div>
      <div className="legend-item">
        <span className="legend-color limited" />
        Limited (5–20%)
      </div>
      <div className="legend-item">
        <span className="legend-color full" />
        Full (5% or less)
      </div>
      {parkingData.some((structure) => !structure.locationVerified) && (
        <div className="legend-item">
          <span className="legend-color unverified" />
          Unverified location
        </div>
      )}
    </div>
  </div>
);

CampusMap.propTypes = {
  parkingData: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      mapLabel: PropTypes.string.isRequired,
      location: PropTypes.string.isRequired,
      available: PropTypes.number.isRequired,
      total: PropTypes.number.isRequired,
      permitType: PropTypes.string.isRequired,
      locationVerified: PropTypes.bool.isRequired,
      coordinates: PropTypes.shape({
        lat: PropTypes.number.isRequired,
        lng: PropTypes.number.isRequired,
      }).isRequired,
    })
  ).isRequired,
};

export default CampusMap;
