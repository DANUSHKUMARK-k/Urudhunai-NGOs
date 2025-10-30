# Urudhunai NGO - Community Resource Matcher

A fully functional geo-enabled web application that matches community needs with available donors and volunteers within a 5km radius.

## Features

- **Need Posting System**: Organizations can post their needs with automatic geocoding
- **Donor/Volunteer Registration**: Register as a donor or volunteer with location-based matching
- **Smart Matching Algorithm**: Automatically finds donors/volunteers within 5km radius using Haversine formula
- **Interactive Map**: Leaflet.js with OpenStreetMap showing needs, donors, and volunteers
- **Dashboard**: Comprehensive statistics and management interface
- **Real-time Notifications**: Success/error notifications for user actions

## Technology Stack

- React 18
- Leaflet.js for mapping
- OpenStreetMap tiles
- Nominatim API for geocoding
- Tailwind CSS for styling
- React state management (no localStorage/sessionStorage)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Posting a Need

1. Navigate to "Post Need" tab
2. Fill in organization details, need type, quantity, location, and urgency
3. Submit the form - the system will automatically geocode the address and find matches

### Registering as Donor/Volunteer

1. Navigate to "Register" tab
2. Choose between Donor or Volunteer
3. For donors: specify available resources and quantities
4. For volunteers: add your skills
5. Provide location and contact information
6. Submit to be added to the matching pool

### Viewing Matches

1. Go to "Map View" to see all needs and donors on an interactive map
2. Click on markers to see details
3. Select a need to see its 5km radius and matched donors
4. View the "Dashboard" for comprehensive statistics and lists

## Map Legend

- 🔴 Red markers: Community needs
- 🟢 Green markers: Donors
- 🔵 Blue markers: Volunteers

## Sample Data

The application comes pre-populated with:
- 7 sample community needs across Chennai
- 10 sample donors and volunteers
- Realistic Chennai locations

## Matching Algorithm

The system automatically:
1. Geocodes addresses to coordinates using Nominatim API
2. Calculates distances using Haversine formula
3. Finds matches within 5km radius
4. Matches based on resource type and availability
5. Sorts matches by distance (closest first)

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## License

MIT License - feel free to use this for your NGO or community organization.

## Contact

For questions or support, please contact the Urudhunai NGO team.
