import { useState, useMemo, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Trash2, MapPin } from 'lucide-react';
import { DORMS, STUDENT_UNION_COORDS} from './data/dorms';
import type {Dorm} from './data/dorms';
import { calculateDistance } from './utils/distance';
import 'leaflet/dist/leaflet.css';
import './App.css';

// Fix for default marker icons in React Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,  
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Custom icon for Student Union
const unionIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Custom icon for Dorms
const dormIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Component to recenter map when filters change
function ChangeView({ bounds }: { bounds: L.LatLngBoundsExpression | null }) {
  const map = useMap();
  useEffect(() => {
    if (bounds) {
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [bounds, map]);
  return null;
}

function App() {
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [maxDistance, setMaxDistance] = useState<number | null>(null);
  const [shortlist, setShortlist] = useState<Dorm[]>([]);
  const[dynamicDorms, setDynamicDorms]= useState<Dorm[]>([]);


  useEffect(() => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  
  // A list of real UNC dorms to look up
  const dormNames = ['Hinton James', 'Ehringhaus', 'Craige', 'Cobb', 'Avery'];
  
  const fetchDormData = async () => {
    const fetchedDorms: Dorm[] = [];

    for (const name of dormNames) {
      try {
        const response = await fetch(
          `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(name + ' UNC Chapel Hill')}&inputtype=textquery&fields=name,geometry&key=${apiKey}`
        );
        const data = await response.json();

        if (data.candidates && data.candidates[0]) {
          const candidate = data.candidates[0];
          fetchedDorms.push({
            id: name.toLowerCase().replace(' ', '-'),
            name: name,
            lat: candidate.geometry.location.lat,
            lng: candidate.geometry.location.lng,
            capacity: 0, // Google doesn't know dorm capacity!
            campusArea: 'South' // You can manually assign these based on what you know
          });
        }
      } catch (error) {
        console.error(`Error fetching data for ${name}:`, error);
      }
    }
    
     setDynamicDorms(fetchedDorms);
  };

  if (apiKey) {
    fetchDormData();
  }
}, []);
  const filteredDorms = useMemo(() => {
    return DORMS.filter(dorm => {
      const distance = calculateDistance(
        STUDENT_UNION_COORDS[0],
        STUDENT_UNION_COORDS[1],
        dorm.lat,
        dorm.lng
      );
      
      const areaMatch = !selectedArea || dorm.campusArea === selectedArea;
      const distanceMatch = !maxDistance || distance <= maxDistance;
      
      return areaMatch && distanceMatch;
    });
  }, [selectedArea, maxDistance]);

  const mapBounds = useMemo(() => {
    if (filteredDorms.length === 0) return null;
    const bounds = L.latLngBounds(filteredDorms.map(d => [d.lat, d.lng]));
    bounds.extend(STUDENT_UNION_COORDS);
    return bounds;
  }, [filteredDorms]);

  const toggleShortlist = (dorm: Dorm) => {
    if (shortlist.find(d => d.id === dorm.id)) {
      setShortlist(shortlist.filter(d => d.id !== dorm.id));
    } else {
      setShortlist([...shortlist, dorm]);
    }
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h1>UNC Housing Planner</h1>
        
        <div className="filter-section">
          <span className="filter-title">Campus Area</span>
          <div className="filter-group">
            {['North', 'Mid', 'South', 'Apartments'].map(area => (
              <div 
                key={area}
                className={`filter-chip ${selectedArea === area ? 'active' : ''}`}
                onClick={() => setSelectedArea(selectedArea === area ? null : area)}
              >
                {area}
              </div>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <span className="filter-title">Max Distance (miles)</span>
          <div className="filter-group">
            {[0.25, 0.5, 0.75, 1.0].map(dist => (
              <div 
                key={dist}
                className={`filter-chip ${maxDistance === dist ? 'active' : ''}`}
                onClick={() => setMaxDistance(maxDistance === dist ? null : dist)}
              >
                &lt; {dist}
              </div>
            ))}
          </div>
        </div>

        <div className="shortlist">
          <span className="filter-title">My Shortlist ({shortlist.length})</span>
          {shortlist.length === 0 ? (
            <p style={{fontSize: '0.85rem', color: '#888'}}>Click markers on the map to add dorms to your shortlist.</p>
          ) : (
            shortlist.map(dorm => (
              <div key={dorm.id} className="shortlist-item">
                <div>
                  <div style={{fontWeight: 600, fontSize: '0.9rem'}}>{dorm.name}</div>
                  <div style={{fontSize: '0.75rem', color: '#aaa'}}>{dorm.campusArea} Campus</div>
                </div>
                <button onClick={() => toggleShortlist(dorm)}>
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      </aside>

      <main className="map-container">
        <MapContainer 
          center={STUDENT_UNION_COORDS} 
          zoom={15} 
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          <Marker position={STUDENT_UNION_COORDS} icon={unionIcon}>
            <Popup>
              <strong>UNC Student Union</strong><br />
              Main Campus Reference
            </Popup>
          </Marker>

          {filteredDorms.map(dorm => {
            const distance = calculateDistance(
              STUDENT_UNION_COORDS[0],
              STUDENT_UNION_COORDS[1],
              dorm.lat,
              dorm.lng
            );
            const isShortlisted = shortlist.some(d => d.id === dorm.id);

            return (
              <Marker 
                key={dorm.id} 
                position={[dorm.lat, dorm.lng]}
                icon={dormIcon}
                eventHandlers={{
                  click: () => toggleShortlist(dorm),
                  mouseover: (e) => e.target.openPopup(),
                  // mouseout: (e) => e.target.closePopup() // Optional: auto-close on mouseout
                }}
              >
                <Popup className="dorm-popup">
                  <h3>{dorm.name}</h3>
                  <p><span className="stat">Area:</span> {dorm.campusArea}</p>
                  <p><span className="stat">Est. Rooms:</span> {Math.round(dorm.capacity / 2)}</p>
                  <p><span className="stat">Distance:</span> {distance.toFixed(2)} miles</p>
                  <div style={{marginTop: '10px', textAlign: 'center'}}>
                    <button 
                      className={`filter-chip ${isShortlisted ? 'active' : ''}`}
                      style={{width: '100%', cursor: 'pointer'}}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleShortlist(dorm);
                      }}
                    >
                      {isShortlisted ? 'Remove from Shortlist' : 'Add to Shortlist'}
                    </button>
                  </div>
                </Popup>
              </Marker>
            );
          })}
          
          <ChangeView bounds={mapBounds} />
        </MapContainer>
      </main>
    </div>
  );
}

export default App;
