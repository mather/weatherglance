#!/bin/bash

# WeatherGlance Launcher Script
# This script checks for Deno and launches the application

echo "🌤️  WeatherGlance Launcher"
echo "=========================="
echo ""

# Check if Deno is installed
if ! command -v deno &> /dev/null; then
    echo "❌ Deno is not installed!"
    echo ""
    echo "Please install Deno first:"
    echo "  curl -fsSL https://deno.land/install.sh | sh"
    echo ""
    echo "Or visit: https://deno.land/#installation"
    echo ""
    echo "See INSTALL.md for detailed instructions."
    exit 1
fi

# Show Deno version
echo "✅ Deno found: $(deno --version | head -1)"
echo ""

# Check which mode to use
echo "Starting WeatherGlance in web server mode..."
echo ""
echo "📍 Opening at: http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start the application
deno run --allow-net --allow-read --unstable-webgpu main.ts
