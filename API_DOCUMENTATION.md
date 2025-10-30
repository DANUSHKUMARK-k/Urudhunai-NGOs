# API Documentation - Urudhunai Community Resource Matcher

## External APIs Used

### 1. OpenStreetMap Tiles
**Purpose**: Display interactive map  
**URL**: `https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`  
**Usage**: Loaded via Leaflet.js  
**Rate Limit**: Fair use policy  
**No API Key Required**

### 2. Nominatim Geocoding API
**Purpose**: Convert addresses to coordinates  
**URL**: `https://nominatim.openstreetmap.org/search`  
**Parameters**:
- `format=json`
- `q={address}` (URL encoded)
- `limit=1`

**Rate Limit**: 1 request per second  
**Headers**: `User-Agent: UrudhunaiNGO/1.0`  
**No API Key Required**

**Example Request**:
```javascript
fetch('https://nominatim.openstreetmap.org/search?format=json&q=T+Nagar,+Chennai,+Tamil+Nadu&limit=1', {
  headers: { 'User-Agent': 'UrudhunaiNGO/1.0' }
})
```

**Example Response**:
```json
[
  {
    "lat": "13.0418",
    "lon": "80.2341",
    "display_name": "T Nagar, Chennai, Tamil Nadu, India"
  }
]
```

## Data Structures

### Need Object
```javascript
{
  id: Number,                    // Unique identifier (timestamp)
  orgName: String,               // Organization name
  needType: String,              // Type of need (food, blankets, etc.)
  quantity: Number,              // Quantity needed
  location: String,              // Address string
  coordinates: {                 // Geocoded coordinates
    lat: Number,
    lng: Number
  },
  contact: String,               // Contact info (email/phone)
  urgency: String,               // 'high', 'medium', or 'low'
  status: String,                // 'matched' or 'unmatched'
  timestamp: String,             // ISO date string
  matches: [                     // Array of matched donors
    {
      donor: DonorObject,
      distance: String           // Distance in km (e.g., "2.45")
    }
  ]
}
```

### Donor/Volunteer Object
```javascript
{
  id: Number,                    // Unique identifier (timestamp)
  name: String,                  // Name or organization
  type: String,                  // 'donor' or 'volunteer'
  resources: [                   // For donors only
    {
      type: String,              // Resource type
      quantity: Number           // Available quantity
    }
  ],
  skills: [String],              // For volunteers only
  location: String,              // Address string
  coordinates: {                 // Geocoded coordinates
    lat: Number,
    lng: Number
  },
  contact: String,               // Contact info
  available: Boolean             // Availability status
}
```

## Utility Functions

### geocodeAddress(address)
**Purpose**: Convert address string to coordinates  
**Parameters**: 
- `address` (String): Full address to geocode

**Returns**: 
```javascript
{
  lat: Number,
  lng: Number
}
// or null if geocoding fails
```

**Usage**:
```javascript
const coords = await geocodeAddress('Anna Nagar, Chennai, Tamil Nadu');
// Returns: { lat: 13.0850, lng: 80.2101 }
```

### calculateDistance(coord1, coord2)
**Purpose**: Calculate distance between two coordinates using Haversine formula  
**Parameters**:
- `coord1` (Object): `{ lat: Number, lng: Number }`
- `coord2` (Object): `{ lat: Number, lng: Number }`

**Returns**: Number (distance in kilometers)

**Formula**: Haversine formula for great-circle distance

**Usage**:
```javascript
const distance = calculateDistance(
  { lat: 13.0827, lng: 80.2707 },
  { lat: 13.0418, lng: 80.2341 }
);
// Returns: 4.52 (km)
```

### findMatches(need, donors)
**Purpose**: Find donors/volunteers within 5km radius that match the need  
**Parameters**:
- `need` (Object): Need object with coordinates and needType
- `donors` (Array): Array of donor/volunteer objects

**Returns**: Array of match objects sorted by distance

**Matching Logic**:
1. Check if donor is within 5km radius
2. For volunteers: match if need type includes "volunteer"
3. For donors: match if resource type matches and quantity is sufficient
4. Sort matches by distance (closest first)

**Usage**:
```javascript
const matches = findMatches(needObject, donorsArray);
// Returns: [
//   { donor: {...}, distance: "1.23" },
//   { donor: {...}, distance: "3.45" }
// ]
```

## Component Props

### Map Component
```javascript
<Map 
  needs={Array}              // Array of need objects
  donors={Array}             // Array of donor objects
  selectedNeed={Object}      // Currently selected need (or null)
  onSelectNeed={Function}    // Callback when need is selected
/>
```

### NeedForm Component
```javascript
<NeedForm 
  onSubmit={Function}        // Callback with form data
  loading={Boolean}          // Loading state
/>
```

### DonorForm Component
```javascript
<DonorForm 
  onSubmit={Function}        // Callback with form data
  loading={Boolean}          // Loading state
/>
```

### Dashboard Component
```javascript
<Dashboard 
  needs={Array}              // Array of need objects
  donors={Array}             // Array of donor objects
/>
```

### Notification Component
```javascript
<Notification 
  message={String}           // Notification message
  type={String}              // 'success', 'error', or 'info'
  onClose={Function}         // Callback to close notification
/>
```

## State Management

All data is stored in React state using `useState`:

```javascript
const [needs, setNeeds] = useState([]);           // All needs
const [donors, setDonors] = useState([]);         // All donors/volunteers
const [activeTab, setActiveTab] = useState('map'); // Current tab
const [notification, setNotification] = useState(null); // Current notification
const [loading, setLoading] = useState(false);    // Loading state
const [selectedNeed, setSelectedNeed] = useState(null); // Selected need on map
```

**Note**: No localStorage or sessionStorage is used. Data persists only during the session.

## Error Handling

### Geocoding Errors
- Returns `null` if address cannot be geocoded
- Shows error notification to user
- Suggests trying a different location

### API Rate Limiting
- Nominatim: 1 request/second limit
- Sample data loading includes 200ms delays between requests
- Production use should implement proper rate limiting

### Network Errors
- Caught and displayed via notification system
- User-friendly error messages
- Graceful degradation

## Performance Considerations

### Geocoding
- Async operations with loading states
- Rate limiting to respect API limits
- Caching not implemented (could be added)

### Map Rendering
- Markers cleared and re-rendered on data changes
- Efficient marker management with refs
- Circles and lines cleaned up properly

### Distance Calculations
- Haversine formula is computationally efficient
- Runs client-side (no API calls)
- Suitable for hundreds of calculations

## Future Enhancements

Potential improvements:
1. Add localStorage for data persistence
2. Implement geocoding cache
3. Add batch geocoding with queue
4. Server-side API for production
5. Real-time updates with WebSockets
6. Advanced filtering and search
7. Export data to CSV/PDF
8. Email notifications for matches
9. Multi-language support
10. Analytics and reporting

---

**Built with ❤️ for Urudhunai NGO**
