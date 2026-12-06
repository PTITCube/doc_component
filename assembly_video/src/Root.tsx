import React from "react";
import { Composition } from "remotion";
import { AssemblyVideo, TOTAL_FRAMES } from "./AssemblyVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AssemblyGuide"
      component={AssemblyVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
