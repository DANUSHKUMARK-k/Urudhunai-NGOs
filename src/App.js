import React, { useState, useEffect } from 'react';
import Map from './components/Map';
import NeedForm from './components/NeedForm';
import DonorForm from './components/DonorForm';
import Dashboard from './components/Dashboard';
import Notification from './components/Notification';
import { geocodeAddress, calculateDistance, findMatches } from './utils/geoUtils';
import { getSampleNeeds, getSampleDonors } from './utils/sampleData';

function App() {
  const [needs, setNeeds] = useState([]);
  const [donors, setDonors] = useState([]);
  const [activeTab, setActiveTab] = useState('map');
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedNeed, setSelectedNeed] = useState(null);

  // Initialize with sample data
  useEffect(() => {
    const initData = async () => {
      setLoading(true);
      try {
        const sampleNeeds = await getSampleNeeds();
        const sampleDonors = await getSampleDonors();
        setNeeds(sampleNeeds);
        setDonors(sampleDonors);
        showNotification('Sample data loaded successfully', 'success');
      } catch (error) {
        showNotification('Error loading sample data', 'error');
      }
      setLoading(false);
    };
    initData();
  }, []);

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleAddNeed = async (needData) => {
    setLoading(true);
    try {
      const coords = await geocodeAddress(needData.location);
      if (!coords) {
        showNotification('Could not geocode address. Please try a different location.', 'error');
        setLoading(false);
        return;
      }

      const newNeed = {
        id: Date.now(),
        ...needData,
        coordinates: coords,
        status: 'unmatched',
        timestamp: new Date().toISOString(),
        matches: []
      };

      // Find matches within 5km
      const matches = findMatches(newNeed, donors);
      newNeed.matches = matches;
      newNeed.status = matches.length > 0 ? 'matched' : 'unmatched';

      setNeeds([...needs, newNeed]);
      showNotification(
        `Need posted successfully! Found ${matches.length} potential matches.`,
        'success'
      );
      setSelectedNeed(newNeed);
    } catch (error) {
      showNotification('Error posting need: ' + error.message, 'error');
    }
    setLoading(false);
  };

  const handleAddDonor = async (donorData) => {
    setLoading(true);
    try {
      const coords = await geocodeAddress(donorData.location);
      if (!coords) {
        showNotification('Could not geocode address. Please try a different location.', 'error');
        setLoading(false);
        return;
      }

      const newDonor = {
        id: Date.now(),
        ...donorData,
        coordinates: coords,
        available: true
      };

      setDonors([...donors, newDonor]);
      
      // Re-match existing needs with new donor
      const updatedNeeds = needs.map(need => {
        const matches = findMatches(need, [...donors, newDonor]);
        return {
          ...need,
          matches,
          status: matches.length > 0 ? 'matched' : 'unmatched'
        };
      });
      setNeeds(updatedNeeds);

      showNotification('Donor/Volunteer registered successfully!', 'success');
    } catch (error) {
      showNotification('Error registering: ' + error.message, 'error');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">Urudhunai NGO</h1>
          <p className="text-blue-100 mt-1">Community Resource Matcher</p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1">
            {['map', 'postNeed', 'register', 'dashboard'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === tab
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {tab === 'map' && '🗺️ Map View'}
                {tab === 'postNeed' && '📝 Post Need'}
                {tab === 'register' && '🤝 Register'}
                {tab === 'dashboard' && '📊 Dashboard'}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 flex items-center space-x-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="text-lg">Processing...</span>
            </div>
          </div>
        )}

        {activeTab === 'map' && (
          <Map 
            needs={needs} 
            donors={donors} 
            selectedNeed={selectedNeed}
            onSelectNeed={setSelectedNeed}
          />
        )}
        
        {activeTab === 'postNeed' && (
          <NeedForm onSubmit={handleAddNeed} loading={loading} />
        )}
        
        {activeTab === 'register' && (
          <DonorForm onSubmit={handleAddDonor} loading={loading} />
        )}
        
        {activeTab === 'dashboard' && (
          <Dashboard needs={needs} donors={donors} />
        )}
      </main>

      {/* Notification */}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
}

export default App;
