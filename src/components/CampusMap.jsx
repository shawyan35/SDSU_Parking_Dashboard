import PropTypes from 'prop-types';
import { useState } from 'react';
import { openDirections } from '../utils/directions';

const CampusMap = ({ parkingData }) => {
  const [selectedStructure, setSelectedStructure] = useState(null);

  // Map coordinates for each parking structure (x, y positions on the SVG)
  const structurePositions = {
    1: { x: 180, y: 220, label: 'PS1' },
    2: { x: 320, y: 180, label: 'PS2' },
    3: { x: 450, y: 240, label: 'PS3' },
    4: { x: 380, y: 360, label: 'PS4' },
    5: { x: 520, y: 320, label: 'PS5' },
    6: { x: 650, y: 200, label: 'East' },
    7: { x: 120, y: 360, label: 'West' },
    8: { x: 580, y: 480, label: 'Stadium' }
  };

  const getStatusColor = (available, total) => {
    const percentage = (available / total) * 100;
    if (percentage > 20) return '#00A86B'; // Available
    if (percentage > 5) return '#FFA500'; // Limited
    return '#DC143C'; // Full
  };

  const handleStructureClick = (structure) => {
    setSelectedStructure(selectedStructure?.id === structure.id ? null : structure);
  };

  return (
    <div className="campus-map-container">
      <svg
        viewBox="0 0 800 600"
        className="campus-map-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Campus background */}
        <rect x="0" y="0" width="800" height="600" fill="#F3F4F6" />

        {/* Campus roads */}
        <path
          d="M 100 100 L 700 100 L 700 500 L 100 500 Z"
          fill="none"
          stroke="#D1D5DB"
          strokeWidth="3"
        />
        <line x1="400" y1="100" x2="400" y2="500" stroke="#D1D5DB" strokeWidth="3" />
        <line x1="100" y1="300" x2="700" y2="300" stroke="#D1D5DB" strokeWidth="3" />

        {/* Campus green spaces */}
        <ellipse cx="250" cy="300" rx="80" ry="60" fill="#E8F5E9" />
        <ellipse cx="550" cy="380" rx="70" ry="50" fill="#E8F5E9" />

        {/* Main campus buildings (simplified) */}
        <rect x="320" y="240" width="60" height="40" fill="#374151" />
        <rect x="420" y="280" width="50" height="35" fill="#374151" />
        <rect x="480" y="160" width="55" height="45" fill="#374151" />
        <rect x="240" y="160" width="45" height="40" fill="#374151" />

        {/* Campus labels */}
        <text x="400" y="50" textAnchor="middle" fill="#111827" fontSize="20" fontWeight="700">
          SDSU Campus Map
        </text>

        {/* Parking structures */}
        {parkingData.map((structure) => {
          const pos = structurePositions[structure.id];
          if (!pos) return null;

          const color = getStatusColor(structure.available, structure.total);
          const isSelected = selectedStructure?.id === structure.id;
          const size = isSelected ? 50 : 40;

          return (
            <g key={structure.id} onClick={() => handleStructureClick(structure)}>
              {/* Structure marker */}
              <rect
                x={pos.x - size / 2}
                y={pos.y - size / 2}
                width={size}
                height={size}
                fill={color}
                stroke="#000000"
                strokeWidth={isSelected ? 4 : 3}
                style={{ cursor: 'pointer' }}
                className="structure-marker"
              />
              {/* Label */}
              <text
                x={pos.x}
                y={pos.y + 5}
                textAnchor="middle"
                fill="white"
                fontSize="12"
                fontWeight="700"
                style={{ pointerEvents: 'none' }}
              >
                {pos.label}
              </text>
              {/* Available count */}
              <text
                x={pos.x}
                y={pos.y + size / 2 + 18}
                textAnchor="middle"
                fill="#111827"
                fontSize="13"
                fontWeight="700"
                style={{ pointerEvents: 'none' }}
              >
                {structure.available}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="map-legend">
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: '#00A86B' }}></div>
          <span>Available (20%+)</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: '#FFA500' }}></div>
          <span>Limited (5-20%)</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: '#DC143C' }}></div>
          <span>Full (&lt;5%)</span>
        </div>
      </div>

      {/* Selected structure info */}
      {selectedStructure && (
        <div className="map-info-card">
          <div className="map-info-header">
            <h3>{selectedStructure.name}</h3>
            <button
              onClick={() => setSelectedStructure(null)}
              className="close-button"
              aria-label="Close"
            >
              ×
            </button>
          </div>
          <p className="map-info-location">{selectedStructure.location}</p>
          <div className="map-info-stats">
            <div className="map-stat">
              <span className="map-stat-value">{selectedStructure.available}</span>
              <span className="map-stat-label">Available</span>
            </div>
            <div className="map-stat">
              <span className="map-stat-value">{selectedStructure.total}</span>
              <span className="map-stat-label">Total</span>
            </div>
            <div className="map-stat">
              <span className="map-stat-value">{selectedStructure.permitType}</span>
              <span className="map-stat-label">Permit Type</span>
            </div>
          </div>
          <button
            className="directions-button"
            onClick={() => openDirections(selectedStructure.coordinates, selectedStructure.name)}
          >
            <span className="directions-icon">📍</span>
            Get Directions
          </button>
        </div>
      )}
    </div>
  );
};

CampusMap.propTypes = {
  parkingData: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      location: PropTypes.string.isRequired,
      available: PropTypes.number.isRequired,
      total: PropTypes.number.isRequired,
      permitType: PropTypes.string.isRequired,
      coordinates: PropTypes.shape({
        lat: PropTypes.number.isRequired,
        lng: PropTypes.number.isRequired,
      }).isRequired,
    })
  ).isRequired,
};

export default CampusMap;
