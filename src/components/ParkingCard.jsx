import PropTypes from 'prop-types';
import { openDirections } from '../utils/directions';

const ParkingCard = ({ structure }) => {
  const getStatusBadge = (available, total) => {
    const percentage = (available / total) * 100;
    if (percentage > 20) return { label: 'Available', class: 'available' };
    if (percentage > 5) return { label: 'Limited', class: 'limited' };
    return { label: 'Full', class: 'full' };
  };

  const status = getStatusBadge(structure.available, structure.total);
  const occupancyRate = ((structure.total - structure.available) / structure.total * 100).toFixed(0);

  return (
    <div className={`parking-card status-${status.class}`}>
      <div className="card-header">
        <div className="card-title">
          <h3>{structure.name}</h3>
          <p>{structure.location}</p>
        </div>
        <span className={`status-badge ${status.class}`}>
          {status.label}
        </span>
      </div>

      <div className="availability-display">
        <div className="spots-available">{structure.available}</div>
        <div className="spots-label">Spots Available</div>
      </div>

      <div className="card-details">
        <div className="detail-item">
          <span className="detail-label">Total Spots</span>
          <span className="detail-value">{structure.total}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Occupancy</span>
          <span className="detail-value">{occupancyRate}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Permit Type</span>
          <span className="detail-value">{structure.permitType}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Distance</span>
          <span className="detail-value">{structure.distance}</span>
        </div>
      </div>

      <button
        className="directions-button"
        onClick={() => openDirections(structure.coordinates, structure.name)}
      >
        <span className="directions-icon">📍</span>
        Get Directions
      </button>
    </div>
  );
};

ParkingCard.propTypes = {
  structure: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    available: PropTypes.number.isRequired,
    total: PropTypes.number.isRequired,
    permitType: PropTypes.string.isRequired,
    distance: PropTypes.string.isRequired,
    coordinates: PropTypes.shape({
      lat: PropTypes.number.isRequired,
      lng: PropTypes.number.isRequired,
    }).isRequired,
  }).isRequired,
};

export default ParkingCard;
