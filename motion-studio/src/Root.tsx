import React from "react";
import { Composition, AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { ThreeCanvas } from "@remotion/three";

const Hello: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0d0d0d" }}>
      <ThreeCanvas width={1080} height={1920}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} />
        <mesh rotation={[f * 0.03, f * 0.05, 0]}>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial color="#ff5a1f" />
        </mesh>
      </ThreeCanvas>
      <div style={{ position: "absolute", bottom: 200, width: "100%", textAlign: "center", color: "#f5f5f2", fontSize: 90, opacity: interpolate(f, [0, 20], [0, 1], { extrapolateRight: "clamp" }) }}>
        motion-studio
      </div>
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <Composition id="Hello" component={Hello} durationInFrames={60} fps={30} width={1080} height={1920} />
);
