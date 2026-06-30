#!/usr/bin/env -S deno run --allow-all --unstable-webgpu

/**
 * WeatherGlance - A beautiful weather desktop app
 * Built with Deno and WebGPU
 */

import { join } from "jsr:@std/path";

// Check if webgpu module is available for desktop windows
let createWindow: any;
try {
  // Try to import webgpu for desktop window
  const webgpu = await import("jsr:@deno/webgpu-window");
  createWindow = webgpu.createWindow;
} catch {
  console.error("WebGPU window module not available.");
  console.error("This application requires Deno with --unstable-webgpu flag.");
  console.error("\nTo run: deno run --allow-all --unstable-webgpu main.ts");
  console.error("To build: deno compile --allow-all --unstable-webgpu --output weatherglance main.ts");
  Deno.exit(1);
}

async function main() {
  console.log("Starting WeatherGlance...");

  // Read HTML file
  const htmlPath = join(Deno.cwd(), "index.html");
  const html = await Deno.readTextFile(htmlPath);

  // Create the desktop window
  const window = createWindow({
    title: "WeatherGlance",
    width: 1120,
    height: 720,
    resizable: true,
    url: `data:text/html;charset=utf-8,${encodeURIComponent(html)}`,
  });

  console.log("WeatherGlance window created!");
  console.log("Window size: 1120x720");
  console.log("\nUsage:");
  console.log("1. Click 'Settings' to add your OpenWeatherMap API key");
  console.log("2. Get a free API key at: https://openweathermap.org/api");
  console.log("3. Enter your location (lat/lon) or use 'Use my current location'");
  console.log("4. Click 'Save & Refresh' to load weather data");
  console.log("\nLanguages: Toggle between 日本語 and EN in the top-right corner");

  // Keep the process running
  await new Promise(() => {});
}

// Alternative: HTTP server approach if WebGPU is not available
async function startServer() {
  console.log("Starting WeatherGlance as web server...");

  const handler = async (req: Request): Promise<Response> => {
    const url = new URL(req.url);

    // Serve index.html
    if (url.pathname === "/" || url.pathname === "/index.html") {
      const html = await Deno.readTextFile("./index.html");
      return new Response(html, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    // Serve app.js
    if (url.pathname === "/app.js") {
      const js = await Deno.readTextFile("./app.js");
      return new Response(js, {
        headers: { "content-type": "application/javascript; charset=utf-8" },
      });
    }

    return new Response("Not Found", { status: 404 });
  };

  const port = 8000;
  console.log(`\nWeatherGlance is running at http://localhost:${port}`);
  console.log("\nOpen your browser and visit the URL above.");
  console.log("\nUsage:");
  console.log("1. Click 'Settings' to add your OpenWeatherMap API key");
  console.log("2. Get a free API key at: https://openweathermap.org/api");
  console.log("3. Enter your location (lat/lon) or use 'Use my current location'");
  console.log("4. Click 'Save & Refresh' to load weather data");

  await Deno.serve({ port }, handler).finished;
}

// Run main function, fallback to server if WebGPU fails
if (createWindow) {
  main().catch((err) => {
    console.error("Error running desktop mode:", err);
    console.log("\nFalling back to web server mode...");
    startServer();
  });
} else {
  startServer();
}
