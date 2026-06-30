# WeatherGlance

A beautiful, minimal weather desktop application built with Deno.

## Features

- 🌤️ Real-time weather data from OpenWeatherMap
- 🌍 Bilingual support (English & Japanese)
- 🎨 Beautiful, modern UI with custom design
- 📍 Location-based weather (manual or automatic geolocation)
- 🌡️ Temperature units: Fahrenheit & Celsius
- 💾 Settings persistence with localStorage
- 🖥️ Desktop app or web server mode

## Weather Data

- Current temperature
- High/Low temperatures
- Humidity percentage
- Wind speed
- Weather conditions with icons

## Prerequisites

- [Deno](https://deno.land/) installed (version 1.40 or higher recommended)
- OpenWeatherMap API key (free tier available)

## Getting Started

### 1. Get an API Key

1. Visit [OpenWeatherMap API](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate an API key

### 2. Run the Application

#### As a Desktop App (Recommended)

```bash
deno task dev
```

Or directly:

```bash
deno run --allow-all --unstable-webgpu main.ts
```

#### As a Web Server

If desktop mode is not available, the app will automatically fall back to web server mode:

```bash
deno run --allow-net --allow-read main.ts
```

Then open your browser to `http://localhost:8000`

### 3. Configure Settings

1. Click the **Settings** button in the top-right corner
2. Paste your OpenWeatherMap API key
3. Enter your location:
   - **Option A**: Click "Use my current location" (requires browser permission)
   - **Option B**: Manually enter latitude and longitude
4. Choose your preferred temperature unit (°F or °C)
5. Click **Save & Refresh**

## Building

Compile the application into a standalone executable:

```bash
deno task build
```

Or manually:

```bash
deno compile --allow-all --unstable-webgpu --output weatherglance main.ts
```

This creates a `weatherglance` executable in the current directory.

## Project Structure

```
weatherglance/
├── main.ts           # Deno desktop app entry point
├── index.html        # Main UI template
├── app.js            # Application logic & weather API
├── deno.json         # Deno configuration
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## Usage

### Language Toggle

Click the language buttons in the top-right to switch between:
- **日本語** (Japanese)
- **EN** (English)

### Auto-Refresh

Weather data automatically refreshes every 10 minutes when the app is running.

## Design

The UI is based on a custom design featuring:
- Archivo & Archivo Expanded fonts
- Warm, earthy color palette (#f4efe7 background, #d97757 accent)
- Responsive grid layout for weather stats
- Modal dialog for settings
- Clean, modern typography

## API Reference

This app uses the [OpenWeatherMap Current Weather API](https://openweathermap.org/current):

```
GET https://api.openweathermap.org/data/2.5/weather
```

Parameters:
- `lat`: Latitude
- `lon`: Longitude
- `appid`: Your API key
- `units`: 'imperial' or 'metric'
- `lang`: 'en' or 'ja'

## License

MIT

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Fonts: [Archivo](https://fonts.google.com/specimen/Archivo) family by Google Fonts
