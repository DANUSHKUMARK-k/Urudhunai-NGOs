// Geocode address using Nominatim API
export const geocodeAddress = async (address) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`,
      {
        headers: {
          'User-Agent': 'UrudhunaiNGO/1.0'
        }
      }
    );
    const data = await response.json();
    
    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon)
      };
    }
    return null;
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
};

// Calculate distance between two coordinates using Haversine formula
export const calculateDistance = (coord1, coord2) => {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(coord2.lat - coord1.lat);
  const dLon = toRad(coord2.lng - coord1.lng);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(coord1.lat)) *
    Math.cos(toRad(coord2.lat)) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return distance;
};

const toRad = (degrees) => {
  return degrees * (Math.PI / 180);
};

// Find matching donors/volunteers within 5km radius
export const findMatches = (need, donors) => {
  const matches = [];
  
  donors.forEach(donor => {
    if (!donor.available) return;
    
    const distance = calculateDistance(need.coordinates, donor.coordinates);
    
    if (distance <= 5) {
      // Check if donor has the required resource
      let hasResource = false;
      
      if (donor.type === 'volunteer' && need.needType.toLowerCase().includes('volunteer')) {
        hasResource = true;
      } else if (donor.type === 'donor') {
        hasResource = donor.resources.some(resource => 
          resource.type.toLowerCase() === need.needType.toLowerCase() &&
          resource.quantity >= need.quantity
        );
      }
      
      if (hasResource) {
        matches.push({
          donor,
          distance: distance.toFixed(2)
        });
      }
    }
  });
  
  // Sort by distance (closest first)
  matches.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
  
  return matches;
};
