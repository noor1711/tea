// src/app/page.js
"use client";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";

// Use dynamic import with ssr: false to load the map only on the client
const MapWithNoSSR = dynamic(() => import("./components/Map"), {
  ssr: false,
});

export default function Home() {
  return (
    <main>
      <h1>My Map App</h1>
      {/* Render the dynamically imported component */}
      <MapWithNoSSR />
    </main>
  );
}
