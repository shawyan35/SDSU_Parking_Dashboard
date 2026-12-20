import PropTypes from 'prop-types';

const VIEWS = [
  { id: 'grid', label: 'Grid' },
  { id: 'map', label: 'Map' }
];

const Navbar = ({ viewMode, onViewChange }) => (
  <header className="navbar">
    <div className="navbar-content">
      <h1 className="navbar-brand">
        <span className="navbar-mark" aria-hidden="true">P</span>
        SDSU Parking
      </h1>
      <nav className="navbar-links" aria-label="Parking views">
        {VIEWS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={viewMode === id ? 'active' : ''}
            aria-pressed={viewMode === id}
            onClick={() => onViewChange(id)}
          >
            {label}
          </button>
        ))}
      </nav>
    </div>
  </header>
);

Navbar.propTypes = {
  viewMode: PropTypes.oneOf(['grid', 'map']).isRequired,
  onViewChange: PropTypes.func.isRequired,
};

export default Navbar;
