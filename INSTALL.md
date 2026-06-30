# Installation Guide

## Installing Deno

WeatherGlance requires Deno to run. Here's how to install it:

### Linux / macOS

```bash
curl -fsSL https://deno.land/install.sh | sh
```

Or using Homebrew (macOS):

```bash
brew install deno
```

### Windows

Using PowerShell:

```powershell
irm https://deno.land/install.ps1 | iex
```

Or using Chocolatey:

```powershell
choco install deno
```

Or using Scoop:

```powershell
scoop install deno
```

### Verify Installation

After installation, verify Deno is working:

```bash
deno --version
```

You should see output like:
```
deno 1.40.0 (release, x86_64-unknown-linux-gnu)
v8 12.0.267.8
typescript 5.3.3
```

## Running WeatherGlance

Once Deno is installed:

### Option 1: Web Server Mode (Works on all systems)

```bash
cd weatherglance
deno run --allow-net --allow-read main.ts
```

Then open your browser to: `http://localhost:8000`

### Option 2: Desktop Mode (Experimental)

Requires Deno with WebGPU support:

```bash
deno task dev
```

Or:

```bash
deno run --allow-all --unstable-webgpu main.ts
```

## First Time Setup

1. **Get an API Key**
   - Visit https://openweathermap.org/api
   - Sign up for a free account
   - Generate an API key (free tier: 1000 calls/day)

2. **Configure the App**
   - Click "Settings" button
   - Paste your API key
   - Enter location or click "Use my current location"
   - Choose temperature unit (°F or °C)
   - Click "Save & Refresh"

3. **Enjoy!**
   - Weather data updates every 10 minutes
   - Switch between English and Japanese using the language toggle

## Building a Standalone Executable

Create a single executable file:

```bash
deno task build
```

This creates a `weatherglance` executable you can run without Deno installed.

## Troubleshooting

### "Deno command not found"

Make sure Deno's bin directory is in your PATH:

**Linux/macOS:**
Add to `~/.bashrc` or `~/.zshrc`:
```bash
export PATH="$HOME/.deno/bin:$PATH"
```

**Windows:**
Deno installer usually adds it automatically. If not, add `%USERPROFILE%\.deno\bin` to your PATH.

### "Permission denied"

Make sure you're using the correct permissions:
- Web server mode: `--allow-net --allow-read`
- Desktop mode: `--allow-all --unstable-webgpu`

### Weather not loading

1. Check your API key is correct
2. Verify your internet connection
3. Ensure latitude/longitude are valid
4. Check OpenWeatherMap API status

### Desktop mode not working

Desktop mode requires experimental WebGPU support. If it doesn't work:
1. Use web server mode instead (recommended)
2. Check Deno version (1.40+ recommended)
3. Ensure `--unstable-webgpu` flag is used

## Alternative: Open HTML Directly

You can also open `index.html` directly in a modern web browser:

```bash
open index.html  # macOS
xdg-open index.html  # Linux
start index.html  # Windows
```

The app will work, but you'll need to set up your API key each time since localStorage may be restricted for file:// URLs.

## Support

For issues or questions:
- Check the main README.md
- Visit Deno documentation: https://deno.land/
- OpenWeatherMap API docs: https://openweathermap.org/api
