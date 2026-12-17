import React from "react";
import { Composition } from "remotion";
import { LabAssemblyVideo, LabAssemblyVideoProps } from "./LabAssemblyVideo";
import {
  FULL_ASSEMBLY_TIMELINE,
  LAB1_TIMELINE,
  LAB2_TIMELINE,
  LAB3_TIMELINE,
  LAB4_TIMELINE,
  LAB5_TIMELINE,
  LAB6_TIMELINE,
} from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FullAssembly"
        component={LabAssemblyVideo}
        durationInFrames={FULL_ASSEMBLY_TIMELINE.totalFrames}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ timeline: FULL_ASSEMBLY_TIMELINE } satisfies LabAssemblyVideoProps}
      />
      <Composition
        id="Lab1Assembly"
        component={LabAssemblyVideo}
        durationInFrames={LAB1_TIMELINE.totalFrames}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ timeline: LAB1_TIMELINE } satisfies LabAssemblyVideoProps}
      />
      <Composition
        id="Lab2Assembly"
        component={LabAssemblyVideo}
        durationInFrames={LAB2_TIMELINE.totalFrames}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ timeline: LAB2_TIMELINE } satisfies LabAssemblyVideoProps}
      />
      <Composition
        id="Lab3Assembly"
        component={LabAssemblyVideo}
        durationInFrames={LAB3_TIMELINE.totalFrames}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ timeline: LAB3_TIMELINE } satisfies LabAssemblyVideoProps}
      />
      <Composition
        id="Lab4Assembly"
        component={LabAssemblyVideo}
        durationInFrames={LAB4_TIMELINE.totalFrames}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ timeline: LAB4_TIMELINE } satisfies LabAssemblyVideoProps}
      />
      <Composition
        id="Lab5Assembly"
        component={LabAssemblyVideo}
        durationInFrames={LAB5_TIMELINE.totalFrames}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ timeline: LAB5_TIMELINE } satisfies LabAssemblyVideoProps}
      />
      <Composition
        id="Lab6Assembly"
        component={LabAssemblyVideo}
        durationInFrames={LAB6_TIMELINE.totalFrames}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ timeline: LAB6_TIMELINE } satisfies LabAssemblyVideoProps}
      />
    </>
  );
};
