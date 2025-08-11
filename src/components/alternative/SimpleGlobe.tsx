"use client";

import maplibregl from "maplibre-gl";
import { Map } from "react-map-gl/maplibre";
import { useState, useCallback, useRef } from "react";

/**
 * Minimal Globe component that exactly replicates the working HTML example.
 */
export default function SimpleGlobe() {
  const mapRef = useRef<maplibregl.Map>();

  const initialViewState = {
    longitude: 137.9150899566626,
    latitude: 36.25956997955441,
    zoom: 0,
    pitch: 0,
    bearing: 0,
  };

  const [viewState, setViewState] = useState(initialViewState);

  // Handle movement
  const handleMove = useCallback((evt) => {
    setViewState(evt.viewState);
  }, []);

  // Handle map load - exactly like the HTML example
  const handleLoad = useCallback((evt) => {
    const map = evt.target;
    mapRef.current = map;

    // Set projection to globe when style loads
    map.on("style.load", () => {
      map.setProjection({
        type: "globe",
      });
    });
  }, []);

  // Navigation helpers
  const flyToWorld = () => {
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: [0, 20],
        zoom: 0,
        duration: 2000,
      });
    }
  };

  const flyToSanFrancisco = () => {
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: [-122.4194, 37.7749],
        zoom: 12,
        duration: 2000,
      });
    }
  };

  const flyToTokyo = () => {
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: [139.6917, 35.6895],
        zoom: 11,
        duration: 2000,
      });
    }
  };

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Map
        ref={mapRef}
        {...viewState}
        onMove={handleMove}
        onLoad={handleLoad}
        style={{ width: "100%", height: "100%" }}
        mapStyle="https://demotiles.maplibre.org/style.json"
        reuseMaps
        mapLib={maplibregl}
        maxZoom={20}
        minZoom={0}
        scrollZoom={true}
        dragRotate={true}
        dragPan={true}
        keyboard={true}
        doubleClickZoom={true}
        touchZoomRotate={true}
        touchPitch={true}
        antialias={true}
      />

      {/* Status overlay */}
      <div
        style={{
          position: "absolute",
          top: 16,
          left: 16,
          background: "rgba(0, 0, 0, 0.85)",
          color: "white",
          padding: "16px",
          borderRadius: 12,
          fontSize: 14,
          fontFamily: "system-ui, -apple-system, sans-serif",
          backdropFilter: "blur(8px)",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          zIndex: 1000,
          minWidth: 200,
        }}
      >
        <div style={{ fontWeight: 600, marginBottom: 12, fontSize: 16 }}>
          🌍 MapLibre Globe
        </div>

        <div style={{ opacity: 0.9, marginBottom: 4 }}>
          <strong>Zoom:</strong> {viewState.zoom.toFixed(2)}
        </div>
        <div style={{ opacity: 0.9, marginBottom: 4 }}>
          <strong>Pitch:</strong> {viewState.pitch.toFixed(0)}°
        </div>
        <div style={{ opacity: 0.9, marginBottom: 12 }}>
          <strong>Bearing:</strong> {viewState.bearing.toFixed(0)}°
        </div>

        <div
          style={{
            fontSize: 12,
            opacity: 0.7,
            paddingTop: 12,
            borderTop: "1px solid rgba(255, 255, 255, 0.2)",
          }}
        >
          <div>Globe projection: Active</div>
        </div>
      </div>

      {/* Navigation controls */}
      <div
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          zIndex: 1000,
        }}
      >
        <button
          onClick={flyToWorld}
          style={{
            background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
            color: "white",
            border: "none",
            padding: "14px 20px",
            borderRadius: 10,
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 600,
            fontFamily: "system-ui, -apple-system, sans-serif",
            backdropFilter: "blur(8px)",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            boxShadow: "0 8px 25px rgba(79, 70, 229, 0.3)",
          }}
        >
          🌍 Globe View
        </button>

        <button
          onClick={flyToSanFrancisco}
          style={{
            background: "rgba(0, 0, 0, 0.85)",
            color: "white",
            border: "none",
            padding: "14px 20px",
            borderRadius: 10,
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 500,
            fontFamily: "system-ui, -apple-system, sans-serif",
            backdropFilter: "blur(8px)",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(135deg, #ef4444, #f97316)";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 8px 25px rgba(239, 68, 68, 0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(0, 0, 0, 0.85)";
            e.currentTarget.style.transform = "none";
            e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)";
          }}
        >
          🌉 San Francisco
        </button>

        <button
          onClick={flyToTokyo}
          style={{
            background: "rgba(0, 0, 0, 0.85)",
            color: "white",
            border: "none",
            padding: "14px 20px",
            borderRadius: 10,
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 500,
            fontFamily: "system-ui, -apple-system, sans-serif",
            backdropFilter: "blur(8px)",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(135deg, #06b6d4, #3b82f6)";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 8px 25px rgba(6, 182, 212, 0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(0, 0, 0, 0.85)";
            e.currentTarget.style.transform = "none";
            e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)";
          }}
        >
          🗾 Tokyo
        </button>
      </div>

      {/* Controls help */}
      <div
        style={{
          position: "absolute",
          bottom: 24,
          right: 16,
          background: "rgba(0, 0, 0, 0.85)",
          color: "white",
          padding: "12px 16px",
          borderRadius: 10,
          fontSize: 12,
          opacity: 0.8,
          zIndex: 1000,
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ marginBottom: 4 }}>🖱️ Drag to rotate globe</div>
        <div style={{ marginBottom: 4 }}>🎯 Right+drag to pan</div>
        <div>🎢 Scroll to zoom</div>
      </div>
    </div>
  );
}
