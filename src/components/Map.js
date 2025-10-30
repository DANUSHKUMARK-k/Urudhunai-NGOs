import React, { useEffect, useRef } from 'react';

const Map = ({ needs, donors, selectedNeed, onSelectNeed }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const circleRef = useRef(null);
  const linesRef = useRef([]);

  useEffect(() => {
    if (!mapInstanceRef.current && window.L) {
      // Initialize map centered on Chennai
      mapInstanceRef.current = window.L.map(mapRef.current).setView([13.0827, 80.2707], 11);

      // Add OpenStreetMap tiles
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(mapInstanceRef.current);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current || !window.L) return;

    // Clear existing markers, circles, and lines
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];
    if (circleRef.current) {
      circleRef.current.remove();
      circleRef.current = null;
    }
    linesRef.current.forEach(line => line.remove());
    linesRef.current = [];

    // Create custom icons
    const needIcon = window.L.divIcon({
      html: '<div style="background-color: #ef4444; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
      className: '',
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });

    const donorIcon = window.L.divIcon({
      html: '<div style="background-color: #10b981; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
      className: '',
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });

    const volunteerIcon = window.L.divIcon({
      html: '<div style="background-color: #3b82f6; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
      className: '',
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });

    // Add need markers
    needs.forEach(need => {
      const urgencyColor = need.urgency === 'high' ? '#ef4444' : need.urgency === 'medium' ? '#f97316' : '#10b981';
      const marker = window.L.marker([need.coordinates.lat, need.coordinates.lng], { icon: needIcon })
        .addTo(mapInstanceRef.current);
      
      const popupContent = `
        <div style="min-width: 200px;">
          <h3 style="font-weight: bold; margin-bottom: 8px; color: #1f2937;">${need.orgName}</h3>
          <p style="margin: 4px 0;"><strong>Need:</strong> ${need.needType}</p>
          <p style="margin: 4px 0;"><strong>Quantity:</strong> ${need.quantity}</p>
          <p style="margin: 4px 0;"><strong>Urgency:</strong> <span style="color: ${urgencyColor}; font-weight: bold;">${need.urgency}</span></p>
          <p style="margin: 4px 0;"><strong>Status:</strong> ${need.status}</p>
          <p style="margin: 4px 0;"><strong>Matches:</strong> ${need.matches.length}</p>
          <p style="margin: 4px 0;"><strong>Contact:</strong> ${need.contact}</p>
        </div>
      `;
      
      marker.bindPopup(popupContent);
      marker.on('click', () => onSelectNeed(need));
      markersRef.current.push(marker);
    });

    // Add donor/volunteer markers
    donors.forEach(donor => {
      const icon = donor.type === 'volunteer' ? volunteerIcon : donorIcon;
      const marker = window.L.marker([donor.coordinates.lat, donor.coordinates.lng], { icon })
        .addTo(mapInstanceRef.current);
      
      const resourcesList = donor.resources.length > 0
        ? donor.resources.map(r => `${r.type} (${r.quantity})`).join(', ')
        : 'N/A';
      
      const skillsList = donor.skills.length > 0
        ? donor.skills.join(', ')
        : 'N/A';
      
      const popupContent = `
        <div style="min-width: 200px;">
          <h3 style="font-weight: bold; margin-bottom: 8px; color: #1f2937;">${donor.name}</h3>
          <p style="margin: 4px 0;"><strong>Type:</strong> ${donor.type}</p>
          ${donor.type === 'donor' ? `<p style="margin: 4px 0;"><strong>Resources:</strong> ${resourcesList}</p>` : ''}
          ${donor.type === 'volunteer' ? `<p style="margin: 4px 0;"><strong>Skills:</strong> ${skillsList}</p>` : ''}
          <p style="margin: 4px 0;"><strong>Contact:</strong> ${donor.contact}</p>
          <p style="margin: 4px 0;"><strong>Available:</strong> ${donor.available ? 'Yes' : 'No'}</p>
        </div>
      `;
      
      marker.bindPopup(popupContent);
      markersRef.current.push(marker);
    });

    // Draw 5km radius and connecting lines for selected need
    if (selectedNeed) {
      // Draw 5km radius circle
      circleRef.current = window.L.circle(
        [selectedNeed.coordinates.lat, selectedNeed.coordinates.lng],
        {
          radius: 5000,
          color: '#3b82f6',
          fillColor: '#3b82f6',
          fillOpacity: 0.1,
          weight: 2
        }
      ).addTo(mapInstanceRef.current);

      // Draw lines to matched donors
      selectedNeed.matches.forEach(match => {
        const line = window.L.polyline(
          [
            [selectedNeed.coordinates.lat, selectedNeed.coordinates.lng],
            [match.donor.coordinates.lat, match.donor.coordinates.lng]
          ],
          {
            color: '#10b981',
            weight: 2,
            opacity: 0.7,
            dashArray: '5, 10'
          }
        ).addTo(mapInstanceRef.current);
        linesRef.current.push(line);
      });

      // Center map on selected need
      mapInstanceRef.current.setView([selectedNeed.coordinates.lat, selectedNeed.coordinates.lng], 13);
    }
  }, [needs, donors, selectedNeed, onSelectNeed]);

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-4 bg-gray-50 border-b">
        <h2 className="text-xl font-bold text-gray-800">Interactive Map</h2>
        <div className="flex gap-4 mt-2 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500"></div>
            <span>Needs</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <span>Donors</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-500"></div>
            <span>Volunteers</span>
          </div>
        </div>
      </div>
      <div ref={mapRef} style={{ height: '600px', width: '100%' }}></div>
      
      {selectedNeed && (
        <div className="p-4 bg-blue-50 border-t">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-lg">{selectedNeed.orgName}</h3>
              <p className="text-sm text-gray-600 mt-1">
                Found {selectedNeed.matches.length} matches within 5km radius
              </p>
            </div>
            <button
              onClick={() => onSelectNeed(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          
          {selectedNeed.matches.length > 0 && (
            <div className="mt-3 space-y-2">
              {selectedNeed.matches.slice(0, 3).map((match, idx) => (
                <div key={idx} className="bg-white p-3 rounded border">
                  <div className="flex justify-between">
                    <span className="font-medium">{match.donor.name}</span>
                    <span className="text-sm text-gray-600">{match.distance} km</span>
                  </div>
                  <p className="text-sm text-gray-600">{match.donor.contact}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Map;
