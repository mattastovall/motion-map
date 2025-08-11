# Globe Projection Error Fix

## Problem

The error `Not implemented` at `getRayDirectionFromPixel` occurs when using globe projection in MapLibre GL v5.6.1 with react-map-gl. This happens because:

1. MapLibre GL's globe projection implementation is incomplete
2. The `getRayDirectionFromPixel` method required for certain camera controls is not implemented for globe projection
3. The error triggers during projection transitions or when handling map controls in globe mode

## Error Stack Trace
```
Error: Not implemented.
    at Lt.getRayDirectionFromPixel
    at vi.handleMapControlsRollPitchBearingZoom
    at bi.handleMapControlsRollPitchBearingZoom
    at Ea._updateMapTransform
```

## Solutions Implemented

### Solution 1: Simple Mercator-Only Map (Recommended)
**File:** `src/components/Map.tsx`

This solution completely avoids globe projection and uses only mercator projection, which is fully stable and well-tested.

**Pros:**
- No errors or crashes
- Full feature support
- Stable and reliable
- Good performance

**Cons:**
- No globe view at low zoom levels
- Less visually impressive for world-scale views

### Solution 2: Safe Globe with Fallback
**File:** `src/components/alternative/MapWithGlobe.tsx`

This solution attempts to use globe projection with multiple safety mechanisms:

1. **Conservative thresholds** - Only enables globe at very low zoom levels (< 2)
2. **Error boundaries** - Catches and handles projection errors gracefully
3. **Automatic fallback** - Reverts to mercator if errors occur
4. **Disabled problematic features** - Turns off rotation/pitch controls in globe mode
5. **Status indicators** - Shows current projection and error states

**Pros:**
- Globe view when possible
- Graceful degradation
- User feedback on projection state
- Automatic recovery from errors

**Cons:**
- More complex implementation
- May still encounter edge cases
- Limited interactivity in globe mode

## Usage

### Using the stable mercator-only version:
```tsx
import MapComponent from '@/components/Map';

export default function Page() {
  return <MapComponent />;
}
```

### Using the globe-enabled version with fallback:
```tsx
import MapWithGlobe from '@/components/alternative/MapWithGlobe';

export default function Page() {
  return <MapWithGlobe />;
}
```

## Technical Details

The root cause is in MapLibre GL's globe projection implementation. The `getRayDirectionFromPixel` method is used for:
- Converting screen coordinates to geographic coordinates
- Handling camera controls (pitch, bearing, roll)
- Managing user interactions

This method is not implemented for globe projection, causing the error when:
- Transitioning between projections
- Handling certain map interactions
- Updating camera transforms

## Future Considerations

1. **Monitor MapLibre GL updates** - Future versions may fix this issue
2. **Consider alternative libraries** - Mapbox GL JS v3 has better globe support (but requires token)
3. **Custom projection implementation** - Could implement a custom projection handler
4. **Progressive enhancement** - Start with mercator, test for globe support, enable if available

## Related Issues

- MapLibre GL Issue: [#3434](https://github.com/maplibre/maplibre-gl-js/issues/3434) (example)
- react-map-gl compatibility with globe projection

## Recommendation

For production use, stick with the mercator-only implementation (`Map.tsx`) until MapLibre GL's globe projection is more mature. The alternative implementation with fallback can be used for testing or when globe visualization is important and occasional errors are acceptable.