# WeatherGlance - Project Summary

## What is WeatherGlance?

WeatherGlance is a beautiful, minimal weather desktop application built from scratch using Deno. It displays real-time weather information with a clean, modern interface inspired by the Weather.dc.html design.

## Technology Stack

- **Runtime**: Deno (TypeScript/JavaScript)
- **Frontend**: Pure HTML5, CSS3, Vanilla JavaScript
- **API**: OpenWeatherMap Current Weather API
- **Storage**: Browser localStorage
- **Fonts**: Google Fonts (Archivo family)

## Features Implemented

### Core Functionality
- ✅ Real-time weather data fetching
- ✅ Temperature display (current, high, low)
- ✅ Weather conditions with icons
- ✅ Humidity and wind speed
- ✅ Auto-refresh every 10 minutes

### User Interface
- ✅ Beautiful, responsive design
- ✅ Clean typography with Archivo fonts
- ✅ Warm color palette (#f4efe7 background, #d97757 accent)
- ✅ Grid layout for weather stats
- ✅ Modal dialog for settings
- ✅ Smooth transitions and hover effects

### Localization
- ✅ Bilingual support (English & Japanese)
- ✅ Language toggle in UI
- ✅ Localized weather descriptions from API

### Settings & Configuration
- ✅ API key management
- ✅ Location settings (manual or geolocation)
- ✅ Temperature unit toggle (°F/°C)
- ✅ Persistent settings with localStorage

### Application Modes
- ✅ Desktop app mode (with Deno WebGPU)
- ✅ Web server mode (fallback)
- ✅ Direct HTML opening in browser

## File Structure

```
weatherglance/
├── main.ts              # Deno entry point (desktop/server)
├── index.html           # Main UI (13KB)
├── app.js              # Application logic (13KB)
├── deno.json           # Deno configuration & tasks
├── README.md           # User documentation
├── INSTALL.md          # Installation guide
├── PROJECT_SUMMARY.md  # This file
├── start.sh           # Quick start script (Linux/macOS)
├── .gitignore         # Git ignore rules
└── Weather.dc.html    # Original design reference (not used)
```

## How It Works

### Application Flow

1. **Initialization** ([app.js:344-361](app.js#L344-L361))
   - Load saved settings from localStorage
   - Set default language (Japanese)
   - Initialize UI with translations
   - Auto-fetch weather if settings exist

2. **Settings Modal** ([app.js:247-274](app.js#L247-L274))
   - User enters OpenWeatherMap API key
   - Location via geolocation or manual lat/lon
   - Choose temperature units (imperial/metric)
   - Settings saved to localStorage

3. **Weather Fetching** ([app.js:155-189](app.js#L155-L189))
   - Construct API URL with parameters
   - Fetch from OpenWeatherMap API
   - Parse JSON response
   - Update UI with weather data

4. **UI Updates** ([app.js:192-244](app.js#L192-L244))
   - Display temperature, conditions, stats
   - Show weather icon from OpenWeatherMap
   - Format timestamps
   - Apply translations

### Desktop Mode (main.ts)

Uses Deno's experimental WebGPU window API:
```typescript
const window = createWindow({
  title: "WeatherGlance",
  width: 1120,
  height: 720,
  url: `data:text/html;...`
});
```

### Web Server Mode (main.ts fallback)

Simple HTTP server serving static files:
```typescript
Deno.serve({ port: 8000 }, handler)
```

## Design Highlights

### Color Palette
- Background: `#f4efe7` (warm cream)
- Primary text: `#1b1714` (dark brown)
- Accent: `#d97757` (terracotta orange)
- Secondary text: `#a89c8d` (muted brown)

### Typography
- Headings: Archivo Expanded (900 weight)
- Body: Archivo (400-800 weights)
- Numbers: Archivo Expanded for impact

### Responsive Design
- Fluid typography: `clamp(min, preferred, max)`
- Flexible grid: 4-column (desktop) → 2-column (mobile)
- Adaptive spacing with viewport units

## API Integration

### OpenWeatherMap API
- **Endpoint**: `https://api.openweathermap.org/data/2.5/weather`
- **Parameters**:
  - `lat`, `lon`: Location coordinates
  - `appid`: API key
  - `units`: 'imperial' or 'metric'
  - `lang`: 'en' or 'ja'
- **Rate Limit**: Free tier = 1000 calls/day

### Data Points Used
- `main.temp`: Current temperature
- `main.temp_max`: High temperature
- `main.temp_min`: Low temperature
- `main.humidity`: Humidity percentage
- `wind.speed`: Wind speed
- `weather[0].description`: Condition text
- `weather[0].icon`: Weather icon code
- `name`: City name

## Running the Application

### Quick Start
```bash
./start.sh
```

### Manual Start
```bash
# Web server mode (recommended)
deno run --allow-net --allow-read main.ts

# Desktop mode (experimental)
deno task dev
```

### Building
```bash
deno task build
# Creates: ./weatherglance executable
```

## Configuration

### First-time Setup
1. Get free API key: https://openweathermap.org/api
2. Open app and click "Settings"
3. Enter API key and location
4. Save and enjoy!

### Persisted Settings
Stored in browser localStorage:
- `weatherglance_settings`: API key, location, units
- `weatherglance_lang`: Language preference

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

Requires:
- ES6+ JavaScript support
- CSS Grid support
- Fetch API
- localStorage
- (Optional) Geolocation API

## Future Enhancements

Possible improvements:
- [ ] 5-day forecast
- [ ] Multiple location support
- [ ] Weather alerts
- [ ] Dark mode
- [ ] System tray integration
- [ ] Custom accent colors
- [ ] Air quality index
- [ ] Sunrise/sunset times

## Credits

- **Design inspiration**: Weather.dc.html
- **Weather data**: OpenWeatherMap
- **Fonts**: Archivo family by Google Fonts
- **Runtime**: Deno by the Deno team

## License

MIT License - See README.md for details

---

Built with ❤️ using Deno
