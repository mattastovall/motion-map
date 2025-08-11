"use client";

import maplibregl from "maplibre-gl";

import { Map, MapRef } from "react-map-gl/maplibre";

import { useCallback, useRef, useState } from "react";

type ViewState = {
  longitude: number;
  latitude: number;
  zoom: number;
  pitch?: number;
  bearing?: number;
};

export default function MapComponent() {
  const mapRef = useRef<MapRef | null>(null);

  const [viewState, setViewState] = useState<ViewState>({
    longitude: 0,
    latitude: 20,
    zoom: 1.5,
    pitch: 0,
    bearing: 0,
  });

  const MAPTILER_KEY = process.env.NEXT_PUBLIC_MAPTILER_KEY;

  const [theme, setTheme] = useState<"streets" | "satellite">("streets");

  // Choose MapTiler style based on theme.
  // "satellite" uses high-resolution imagery. If you prefer labels over imagery, switch to "hybrid".
  const styleUrl = `https://api.maptiler.com/maps/${theme === "satellite" ? "satellite" : "streets"}/style.json?key=${MAPTILER_KEY || "get_your_own_OpIi9ZULNHzrESv6T2vL"}`;

  const handleMove = useCallback((evt: any) => {
    setViewState(evt.viewState);
  }, []);

  const handleLoad = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;

    // Set globe projection if supported by the current MapLibre version
    try {
      (map as any).setProjection?.({ type: "globe" });
    } catch {
      // Ignore if not supported
    }

    // Optional atmosphere/fog for nicer visuals
    try {
      (map as any).setFog?.({
        color: "rgb(186, 210, 235)",
        "high-color": "rgb(36, 92, 223)",
        "horizon-blend": 0.02,
        "space-color": "rgb(11, 11, 25)",
        "star-intensity": 0.0,
      });
    } catch {
      // Ignore if not supported
    }
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <div
        style={{
          position: "absolute",
          left: 12,
          top: 12,
          zIndex: 1,
          background: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(4px)",
          padding: 8,
          borderRadius: 8,
          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
          color: "#111",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span style={{ fontSize: 12, fontWeight: 600, marginRight: 6 }}>
          Theme:
        </span>
        <button
          onClick={() => setTheme("streets")}
          style={{
            padding: "6px 10px",
            borderRadius: 6,
            border: "1px solid #ccc",
            background: theme === "streets" ? "#e6f0ff" : "#fff",
            fontWeight: theme === "streets" ? 700 : 400,
            cursor: "pointer",
          }}
          aria-pressed={theme === "streets"}
        >
          Streets
        </button>
        <button
          onClick={() => setTheme("satellite")}
          style={{
            padding: "6px 10px",
            borderRadius: 6,
            border: "1px solid #ccc",
            background: theme === "satellite" ? "#e6f0ff" : "#fff",
            fontWeight: theme === "satellite" ? 700 : 400,
            cursor: "pointer",
          }}
          aria-pressed={theme === "satellite"}
        >
          Satellite
        </button>
      </div>
      <Map
        ref={mapRef}
        mapLib={maplibregl}
        {...viewState}
        onMove={handleMove}
        onLoad={handleLoad}
        mapStyle={styleUrl}
        projection="globe"
        style={{ width: "100%", height: "100%" }}
        reuseMaps
        scrollZoom
        boxZoom
        dragRotate
        dragPan
        keyboard
        doubleClickZoom
        touchZoomRotate
        touchPitch
        renderWorldCopies
      />
    </div>
  );
}
