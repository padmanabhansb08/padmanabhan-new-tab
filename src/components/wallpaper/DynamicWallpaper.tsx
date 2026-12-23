import React, { lazy, memo, Suspense, useMemo } from "react";
import "./DynamicWallpaper.css";
import useReducedMotion from "../../hooks/useReducedMotion";
const SunsetTheme = lazy(() => import("./themes/SunsetTheme"));
const HyperTheme = lazy(() => import("./themes/HyperTheme"));
const GridTheme = lazy(() => import("./themes/GridTheme"));
const MatrixTheme = lazy(() => import("./themes/MatrixTheme"));
const ParticlesTheme = lazy(() => import("./themes/ParticlesTheme"));
const WavesTheme = lazy(() => import("./themes/WavesTheme"));
const CircuitTwoTheme = lazy(() => import("./themes/CircuitTwoTheme"));
const SnowTheme = lazy(() => import("./themes/SnowTheme"));
const CloudsTheme = lazy(() => import("./themes/CloudsTheme"));
const FirefliesTheme = lazy(() => import("./themes/FirefliesTheme"));
const StarZoomTheme = lazy(() => import("./themes/StarZoomTheme"));
const CircuitTheme = lazy(() => import("./themes/CircuitTheme"));
const DNATheme = lazy(() => import("./themes/DNATheme"));
const WormholeTheme = lazy(() => import("./themes/WormholeTheme"));
const PlasmaTheme = lazy(() => import("./themes/PlasmaTheme"));
const LavaTheme = lazy(() => import("./themes/LavaTheme"));
const FogTheme = lazy(() => import("./themes/FogTheme"));
const HexagonsTheme = lazy(() => import("./themes/HexagonsTheme"));
const CubesTheme = lazy(() => import("./themes/CubesTheme"));
const TunnelTheme = lazy(() => import("./themes/TunnelTheme"));
const NetTheme = lazy(() => import("./themes/NetTheme"));
const GlobeTheme = lazy(() => import("./themes/GlobeTheme"));

// Map them
const themeComponents: Record<string, React.ComponentType> = {
  // Existing
  sunset: SunsetTheme,
  hyper: HyperTheme,
  grid: GridTheme,
  matrix: MatrixTheme,
  particles: ParticlesTheme,
  waves: WavesTheme,

  // Nature
  "circuit-2": CircuitTwoTheme,
  snow: SnowTheme,
  clouds: CloudsTheme,
  fireflies: FirefliesTheme,
  "star-zoom": StarZoomTheme,

  // Sci-Fi
  circuit: CircuitTheme,
  dna: DNATheme,
  wormhole: WormholeTheme,

  // Abstract
  plasma: PlasmaTheme,
  lava: LavaTheme,
  fog: FogTheme,

  // Geometric
  hexagons: HexagonsTheme,
  cubes: CubesTheme,
  tunnel: TunnelTheme,
  net: NetTheme,
  globe: GlobeTheme,
};

// Default fallback theme key
const DEFAULT_THEME = "sunset";

interface DynamicWallpaperProps {
  theme: string;
}

const DynamicWallpaper: React.FC<DynamicWallpaperProps> = memo(({ theme }) => {
  const ThemeComponent = useMemo(
    () => themeComponents[theme] || themeComponents[DEFAULT_THEME],
    [theme],
  );
  const reducedMotion = useReducedMotion();

  return (
    <div className="dynamic-wallpaper-container">
      <div className={`dynamic-wallpaper ${theme}`}>
        {ThemeComponent && !reducedMotion && (
          <Suspense fallback={null}>
            <ThemeComponent />
          </Suspense>
        )}
      </div>
    </div>
  );
});

export default DynamicWallpaper;
