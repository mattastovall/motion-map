"use client";

import maplibregl from "maplibre-gl";
import { Map } from "react-map-gl/maplibre";
import { useState, useCallback, useEffect, useRef } from "react";

/**
 * Alternative Map component with safer globe projection implementation.
 * This version includes error handling and fallback mechanisms to prevent
 * crashes related to incomplete globe projection implementation in MapLibre GL.
 */
export default function MapWithGlobe() {
  const initialViewState = {
    longitude: -122.4,
    latitude: 37.8,
    zoom: 10,
  };

  // Start with mercator projection as default (safer)
  const [projection, setProjection] = useState("mercator");
  const [viewState, setViewState] = useState(initialViewState);
  const [projectionError, setProjectionError] = useState(false);
  const mapRef = useRef(null);

  // More conservative threshold for globe projection
  // Only use globe at very low zoom levels where it's more stable
  const GLOBE_THRESHOLD = 2;
  const SAFETY_MARGIN = 0.5;

  // Handle view state changes with error protection
  const handleMove = useCallback((evt) => {
    try {
      setViewState(evt.viewState);

      // Only attempt projection changes if no previous errors
      if (!projectionError) {
        const { zoom } = evt.viewState;

        // Switch to globe only at very low zoom levels
        if (zoom < GLOBE_THRESHOLD - SAFETY_MARGIN && projection === "mercator") {
          // Defer projection change to avoid interrupting ongoing transitions
          requestAnimationFrame(() => {
            try {
              setProjection("globe");
            } catch (error) {
              console.warn("Failed to switch to globe projection:", error);
              setProjectionError(true);
            }
          });
        }
        // Switch back to mercator at higher zoom levels
        else if (zoom > GLOBE_THRESHOLD + SAFETY_MARGIN && projection === "globe") {
          requestAnimationFrame(() => {
            setProjection("mercator");
          });
        }
      }
    } catch (error) {
      console.error("Error handling map movement:", error);
      // Fall back to mercator if any error occurs
      if (projection === "globe") {
        setProjection("mercator");
        setProjectionError(true);
      }
    }
  }, [projection, projectionError]);

  // Reset error state after a delay to allow retry
  useEffect(() => {
    if (projectionError) {
      const timer = setTimeout(() => {
        setProjectionError(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [projectionError]);

  // Map load handler with error boundary
  const handleLoad = useCallback(() => {
    try {
      const map = mapRef.current?.getMap();
      if (map) {
        // Add error handler for map errors
        map.on('error', (e) => {
          console.error('Map error:', e);
          if (e.error && e.error.message && e.error.message.includes('getRayDirectionFromPixel')) {
            // This is the specific error we're trying to avoid
            setProjection("mercator");
            setProjectionError(true);
          }
        });
      }
    } catch (error) {
      console.error("Error setting up map:", error);
    }
  }, []);

  // Render with error boundary approach
  try {
    return (
      <div style={{ width: "100%", height: "100%", position: "relative" }}>
        <Map
          ref={mapRef}
          {...viewState}
          onMove={handleMove}
          onLoad={handleLoad}
          style={{ width: "100%", height: "100%" }}
          mapStyle="https://demotiles.maplibre.org/style.json"
          projection={projection}
          // Disable projection transition if there were errors
          projectionTransition={projectionError ? undefined : { duration: 500 }}
          // Disable interactive rotation/pitch in globe mode to avoid errors
          pitchWithRotate={projection === "mercator"}
          dragRotate={projection === "mercator"}
          touchPitch={projection === "mercator"}
          reuseMaps
        />

        {/* Status indicator */}
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            background: "rgba(0, 0, 0, 0.7)",
            color: "white",
            padding: "5px 10px",
            borderRadius: 4,
            fontSize: 12,
            fontFamily: "monospace",
          }}
        >
          Projection: {projection}
          {projectionError && " (fallback mode)"}
        </div>

        {/* Error message */}
        {projectionError && (
          <div
            style={{
              position: "absolute",
              top: 40,
              right: 10,
              background: "rgba(255, 0, 0, 0.8)",
              color: "white",
              padding: "5px 10px",
              borderRadius: 4,
              fontSize: 12,
              maxWidth: 200,
            }}
          >
            Globe projection unavailable. Using mercator fallback.
          </div>
        )}
      </div>
    );
  } catch (error) {
    // Ultimate fallback - render basic mercator map if component fails
    console.error("Critical error rendering map:", error);
    return (
      <Map
        initialViewState={initialViewState}
        style={{ width: "100%", height: "100%" }}
        mapStyle="https://demotiles.maplibre.org/style.json"
        projection="mercator"
      />
    );
  }
}
