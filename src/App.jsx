import { lazy, Suspense, useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ParkingCard from './components/ParkingCard';
import './App.css';

// Loaded on demand so the grid view doesn't download the map library
const CampusMap = lazy(() => import('./components/CampusMap'));

// Sample parking data. locationVerified: coordinates match the structure in OpenStreetMap.
const initialParkingData = [
  {
    id: 1,
    name: 'Parking Structure 1',
    mapLabel: 'PS1',
    location: 'College Avenue',
    available: 142,
    total: 850,
    permitType: 'Student',
    distance: '0.2 mi',
    coordinates: { lat: 32.7756, lng: -117.06727 },
    locationVerified: true
  },
  {
    id: 2,
    name: 'Parking Structure 2',
    mapLabel: 'PS2',
    location: 'Campus Drive',
    available: 89,
    total: 650,
    permitType: 'Student',
    distance: '0.3 mi',
    coordinates: { lat: 32.77209, lng: -117.074 },
    locationVerified: true
  },
  {
    id: 3,
    name: 'Parking Structure 3',
    mapLabel: 'PS3',
    location: '55th Street',
    available: 234,
    total: 900,
    permitType: 'Student',
    distance: '0.4 mi',
    coordinates: { lat: 32.77237, lng: -117.06637 },
    locationVerified: true
  },
  {
    id: 4,
    name: 'Parking Structure 4',
    mapLabel: 'PS4',
    location: 'Aztec Circle',
    available: 15,
    total: 780,
    permitType: 'Student',
    distance: '0.5 mi',
    coordinates: { lat: 32.77134, lng: -117.06638 },
    locationVerified: true
  },
  {
    id: 5,
    name: 'Parking Structure 5',
    mapLabel: 'PS5',
    location: 'Canyon Crest Drive',
    available: 198,
    total: 720,
    permitType: 'Student',
    distance: '0.6 mi',
    coordinates: { lat: 32.7717, lng: -117.0649 },
    locationVerified: false
  },
  {
    id: 6,
    name: 'East Campus Parking',
    mapLabel: 'East',
    location: 'Campanile Drive',
    available: 67,
    total: 450,
    permitType: 'Faculty/Staff',
    distance: '0.7 mi',
    coordinates: { lat: 32.7777, lng: -117.0629 },
    locationVerified: false
  },
  {
    id: 7,
    name: 'West Commons Parking',
    mapLabel: 'West',
    location: 'Alvarado Road',
    available: 312,
    total: 580,
    permitType: 'Student',
    distance: '0.8 mi',
    coordinates: { lat: 32.7707, lng: -117.0749 },
    locationVerified: false
  },
  {
    id: 8,
    name: 'Stadium Parking',
    mapLabel: 'Stadium',
    location: 'Aztec Bowl Drive',
    available: 421,
    total: 1200,
    permitType: 'Event/Student',
    distance: '1.0 mi',
    coordinates: { lat: 32.7687, lng: -117.0639 },
    locationVerified: false
  }
];

function App() {
  const [parkingData, setParkingData] = useState(initialParkingData);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [sortBy, setSortBy] = useState('availability'); // 'availability', 'distance', 'occupancy'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'map'

  // Simulate real-time updates (in production, this would be an API call)
  useEffect(() => {
    const interval = setInterval(() => {
      setParkingData(prevData =>
        prevData.map(structure => ({
          ...structure,
          // Randomly adjust available spots by -3 to +3
          available: Math.max(
            0,
            Math.min(
              structure.total,
              structure.available + Math.floor(Math.random() * 7) - 3
            )
          )
        }))
      );
      setLastUpdated(new Date());
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  // Calculate totals
  const totalAvailable = parkingData.reduce((sum, s) => sum + s.available, 0);
  const totalSpots = parkingData.reduce((sum, s) => sum + s.total, 0);
  const structuresWithSpots = parkingData.filter(s => s.available > 0).length;

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  // Sort parking data
  const sortedParkingData = [...parkingData].sort((a, b) => {
    switch (sortBy) {
      case 'availability':
        return b.available - a.available; // Most available first
      case 'distance':
        return parseFloat(a.distance) - parseFloat(b.distance); // Closest first
      case 'occupancy': {
        const occupancyA = ((a.total - a.available) / a.total) * 100;
        const occupancyB = ((b.total - b.available) / b.total) * 100;
        return occupancyA - occupancyB; // Least occupied first
      }
      default:
        return 0;
    }
  });

  return (
    <div className="app">
      <Navbar viewMode={viewMode} onViewChange={setViewMode} />

      <div className="stats-bar">
        <div className="stats-content">
          <div className="stat-item">
            <span className="stat-value">{totalAvailable.toLocaleString('en-US')}</span>
            <span className="stat-label">Available Now</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{totalSpots.toLocaleString('en-US')}</span>
            <span className="stat-label">Total Spots</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{structuresWithSpots}/{parkingData.length}</span>
            <span className="stat-label">Open Structures</span>
          </div>
          <div className="last-updated">
            Updated <span className="last-updated-time">{formatTime(lastUpdated)}</span>
          </div>
        </div>
      </div>

      <main className="main-content">
        <div className="section-header">
          <h2>All Parking Structures</h2>
          <div className="controls">
            {viewMode === 'grid' && (
              <div className="sort-controls">
                <label htmlFor="sort-select">Sort by:</label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="availability">Most Available</option>
                  <option value="distance">Closest</option>
                  <option value="occupancy">Least Occupied</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="parking-grid">
            {sortedParkingData.map(structure => (
              <ParkingCard key={structure.id} structure={structure} />
            ))}
          </div>
        ) : (
          <Suspense fallback={<p className="loading">Loading map…</p>}>
            <CampusMap parkingData={parkingData} />
          </Suspense>
        )}
      </main>
    </div>
  );
}

export default App;
