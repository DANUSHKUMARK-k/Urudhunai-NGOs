# Deployment Guide - Urudhunai Community Resource Matcher

## Local Development

### Start Development Server
```bash
npm start
```
- Opens at `http://localhost:3000`
- Hot reload enabled
- Development mode with debugging

### Build for Production
```bash
npm run build
```
- Creates optimized build in `build/` folder
- Minified and optimized for performance
- Ready for deployment

## Deployment Options

### 1. Netlify (Recommended - Free)

**Steps**:
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
6. Click "Deploy site"

**Custom Domain**: Available on free plan

### 2. Vercel (Free)

**Steps**:
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel auto-detects React settings
5. Click "Deploy"

**Features**: Automatic HTTPS, CDN, instant deployments

### 3. GitHub Pages (Free)

**Steps**:
1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/urudhunai-matcher",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

### 4. Firebase Hosting (Free)

**Steps**:
1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login and initialize:
```bash
firebase login
firebase init hosting
```

3. Build and deploy:
```bash
npm run build
firebase deploy
```

### 5. AWS S3 + CloudFront

**Steps**:
1. Build the app:
```bash
npm run build
```

2. Create S3 bucket (enable static website hosting)
3. Upload `build/` contents to S3
4. Configure CloudFront distribution
5. Update DNS settings

**Cost**: Pay-as-you-go (very low for small traffic)

### 6. Heroku (Free tier available)

**Steps**:
1. Create `static.json` in root:
```json
{
  "root": "build/",
  "routes": {
    "/**": "index.html"
  }
}
```

2. Add buildpack:
```bash
heroku create your-app-name
heroku buildpacks:set mars/create-react-app
git push heroku main
```

## Environment Configuration

### No Environment Variables Required
This app uses:
- Public APIs (OpenStreetMap, Nominatim)
- No API keys needed
- No backend server required
- Client-side only

### Optional: Custom Configuration

If you want to customize API endpoints, create `.env`:
```
REACT_APP_NOMINATIM_URL=https://nominatim.openstreetmap.org
REACT_APP_OSM_TILE_URL=https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png
```

Update `src/utils/geoUtils.js` to use:
```javascript
const NOMINATIM_URL = process.env.REACT_APP_NOMINATIM_URL || 'https://nominatim.openstreetmap.org';
```

## Production Checklist

- [ ] Test all features locally
- [ ] Build production version (`npm run build`)
- [ ] Test production build locally:
  ```bash
  npx serve -s build
  ```
- [ ] Check browser console for errors
- [ ] Test on mobile devices
- [ ] Verify map loads correctly
- [ ] Test geocoding with various addresses
- [ ] Check all forms work properly
- [ ] Verify notifications display
- [ ] Test matching algorithm
- [ ] Check responsive design

## Performance Optimization

### Already Implemented
✓ Tailwind CSS via CDN (no build step)
✓ Leaflet.js via CDN (cached by browsers)
✓ React production build (minified)
✓ Efficient state management
✓ Optimized re-renders

### Additional Optimizations (Optional)

1. **Add Service Worker** (PWA):
```bash
# Uncomment in src/index.js
serviceWorker.register();
```

2. **Code Splitting**:
```javascript
const Dashboard = React.lazy(() => import('./components/Dashboard'));
```

3. **Image Optimization**:
- Use WebP format for images
- Lazy load images

4. **Caching Strategy**:
- Add geocoding cache
- Cache map tiles

## Monitoring & Analytics

### Add Google Analytics (Optional)

1. Add to `public/index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Error Tracking (Optional)

Consider adding:
- Sentry for error tracking
- LogRocket for session replay
- Hotjar for user behavior

## Security Considerations

### Already Secure
✓ No sensitive data stored
✓ No authentication required
✓ Client-side only (no server vulnerabilities)
✓ HTTPS enforced by hosting platforms
✓ No SQL injection risk (no database)
✓ No XSS vulnerabilities (React escapes by default)

### Best Practices
- Always use HTTPS in production
- Keep dependencies updated: `npm audit fix`
- Validate user inputs (already implemented)
- Rate limit API calls (already implemented)

## Scaling Considerations

### Current Limitations
- Data stored in React state (lost on refresh)
- No user authentication
- No data persistence
- Single-user session

### For Production Scale

**Add Backend**:
- Node.js + Express
- MongoDB or PostgreSQL
- User authentication (JWT)
- Real-time updates (Socket.io)

**Add Features**:
- User accounts
- Data persistence
- Admin dashboard
- Email notifications
- SMS alerts
- Payment integration

**Infrastructure**:
- Load balancer
- CDN for static assets
- Database replication
- Backup strategy

## Maintenance

### Regular Updates
```bash
# Check for updates
npm outdated

# Update dependencies
npm update

# Security audit
npm audit
npm audit fix
```

### Monitoring
- Check uptime (UptimeRobot, Pingdom)
- Monitor API rate limits
- Track user feedback
- Review error logs

## Support & Documentation

- **README.md**: Overview and features
- **QUICKSTART.md**: Getting started guide
- **API_DOCUMENTATION.md**: Technical details
- **DEPLOYMENT.md**: This file

## Backup Strategy

Since data is in React state:
1. Add export functionality
2. Regular data exports to CSV
3. Consider adding localStorage backup
4. Implement data import feature

## Cost Estimate

**Free Tier Hosting**:
- Netlify: Free (100GB bandwidth/month)
- Vercel: Free (100GB bandwidth/month)
- GitHub Pages: Free (1GB storage)
- Firebase: Free (10GB bandwidth/month)

**Paid Hosting** (if needed):
- Netlify Pro: $19/month
- Vercel Pro: $20/month
- AWS: ~$5-50/month (depends on traffic)

**APIs Used**:
- OpenStreetMap: Free
- Nominatim: Free (with rate limits)

**Total Cost**: $0 for small to medium traffic

## Troubleshooting Deployment

**Build Fails**:
- Check Node.js version (v14+)
- Clear node_modules: `rm -rf node_modules && npm install`
- Check for syntax errors: `npm run build`

**Map Not Loading**:
- Check HTTPS (required for geolocation)
- Verify Leaflet CDN is accessible
- Check browser console for errors

**Geocoding Issues**:
- Nominatim rate limits (1 req/sec)
- Add delays between requests
- Consider self-hosting Nominatim

**Performance Issues**:
- Enable gzip compression
- Use CDN for static assets
- Optimize images
- Implement lazy loading

---

**Ready to deploy! 🚀**

For questions or issues, create an issue on GitHub or contact the development team.
