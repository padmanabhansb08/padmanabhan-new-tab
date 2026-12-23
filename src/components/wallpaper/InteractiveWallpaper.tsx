import React, { lazy, memo, Suspense, useMemo } from "react";
import useReducedMotion from "../../hooks/useReducedMotion";
const ParticlesInteractiveTheme = lazy(() => import("./interactive-themes/ParticlesInteractiveTheme"));
const HexagonGridTheme = lazy(() => import("./interactive-themes/HexagonGridTheme"));
const WavesInteractiveTheme = lazy(() => import("./interactive-themes/WavesInteractiveTheme"));
const FluidTheme = lazy(() => import("./interactive-themes/FluidTheme"));
const ConstellationTheme = lazy(() => import("./interactive-themes/ConstellationTheme"));
const GlobeTheme = lazy(() => import("./interactive-themes/GlobeTheme"));
const NetTheme = lazy(() => import("./interactive-themes/NetTheme"));
const SnowfallTheme = lazy(() => import("./interactive-themes/SnowfallTheme"));
const FireworksTheme = lazy(() => import("./interactive-themes/FireworksTheme"));
const RipplesTheme = lazy(() => import("./interactive-themes/RipplesTheme"));
const TunnelTheme = lazy(() => import("./interactive-themes/TunnelTheme"));
const SpaceGlobesTheme = lazy(() => import("./interactive-themes/SpaceGlobesTheme"));
const BreakoutTheme = lazy(() => import("./interactive-themes/BreakoutTheme"));

const themeComponents: Record<string, React.ComponentType> = {
  particles: ParticlesInteractiveTheme,
  hexagon: HexagonGridTheme,
  waves: WavesInteractiveTheme,
  fluid: FluidTheme,
  constellation: ConstellationTheme,
  globe: GlobeTheme,
  net: NetTheme,
  snowfall: SnowfallTheme,
  fireworks: FireworksTheme,
  ripples: RipplesTheme,
  tunnel: TunnelTheme,
  "space-globes": SpaceGlobesTheme,
  breakout: BreakoutTheme,
};

// Default fallback theme key
const DEFAULT_THEME = "particles";

interface InteractiveWallpaperProps {
  theme: string;
}

const InteractiveWallpaper: React.FC<InteractiveWallpaperProps> = memo(
  ({ theme }) => {
    const ThemeComponent = useMemo(
      () => themeComponents[theme] || themeComponents[DEFAULT_THEME],
      [theme],
    );
    const reducedMotion = useReducedMotion();

    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: -1,
          overflow: "hidden",
        }}
      >
        {!reducedMotion && (
          <Suspense fallback={null}>
            <ThemeComponent />
          </Suspense>
        )}
      </div>
    );
  },
);

export default InteractiveWallpaper;
