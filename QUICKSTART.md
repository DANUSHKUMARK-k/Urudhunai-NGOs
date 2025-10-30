# Quick Start Guide - Urudhunai NGO Community Resource Matcher

## Installation Complete! ✓

Your application is ready to run. All dependencies have been installed.

## Start the Application

Run this command in your terminal:

```bash
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

## What You'll See

### 1. Map View (Default)
- Interactive map centered on Chennai
- Red markers: Community needs
- Green markers: Donors
- Blue markers: Volunteers
- Click any marker to see details
- Select a need to see its 5km radius and matches

### 2. Post Need Tab
- Organizations can post their needs
- Automatic address geocoding
- Instant matching with nearby donors/volunteers
- Urgency level selection (high/medium/low)

### 3. Register Tab
- Register as a Donor or Volunteer
- Donors: specify available resources and quantities
- Volunteers: add your skills
- Automatic location-based matching

### 4. Dashboard Tab
- View statistics (total needs, donors, volunteers, matches)
- Active needs list with status
- Available donors/volunteers directory
- Recent matches with timestamps

## Pre-loaded Sample Data

The app comes with:
- 7 community needs across Chennai
- 10 donors and volunteers
- Realistic Chennai locations
- Automatic matching already calculated

## Key Features

✓ **5km Radius Matching**: Automatically finds donors/volunteers within 5km
✓ **Haversine Distance Calculation**: Accurate distance measurements
✓ **Nominatim Geocoding**: Converts addresses to coordinates
✓ **Real-time Notifications**: Success/error messages for all actions
✓ **Responsive Design**: Works on mobile and desktop
✓ **No Database Required**: All data stored in React state

## Testing the Application

### Test Posting a Need:
1. Go to "Post Need" tab
2. Fill in: "Test Organization", select "food", quantity "50"
3. Location: "Guindy, Chennai, Tamil Nadu"
4. Contact: "test@example.com"
5. Select urgency level
6. Submit and watch it appear on the map with matches!

### Test Registering as Donor:
1. Go to "Register" tab
2. Select "Donor"
3. Name: "Test Donor"
4. Add resources (e.g., food: 100)
5. Location: "Adyar, Chennai, Tamil Nadu"
6. Contact: "9876543210"
7. Submit and see it added to the map!

## Technology Stack

- **Frontend**: React 18
- **Mapping**: Leaflet.js + OpenStreetMap
- **Geocoding**: Nominatim API
- **Styling**: Tailwind CSS (via CDN)
- **State Management**: React useState (no localStorage)

## Troubleshooting

**Map not loading?**
- Check your internet connection (needs OpenStreetMap tiles)
- Leaflet.js loads from CDN

**Geocoding not working?**
- Nominatim API has rate limits (1 request/second)
- Try more specific addresses (include city and state)

**Sample data not loading?**
- Check browser console for errors
- Nominatim might be rate-limiting (wait a few seconds)

## Build for Production

```bash
npm run build
```

Creates optimized production build in `build/` folder.

## Support

For issues or questions, check the main README.md file.

---

**Ready to help your community! 🤝**
