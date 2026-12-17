import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CompiledTimeline, OverlaySpan, SEGMENTS_META, VisualSlice } from "./timeline";
import { StepOverlay } from "./Overlay";

export type LabAssemblyVideoProps = {
  timeline: CompiledTimeline;
};

const OverlayTracker: React.FC<{ span: OverlaySpan; slices: VisualSlice[] }> = ({
  span,
  slices,
}) => {
  const localFrame = useCurrentFrame();
  const meta = SEGMENTS_META[span.trackSegId];
  if (!meta || meta.perFrame.length === 0) {
    return null;
  }

  const maxIdx = meta.perFrame.length - 1;
  const compFrame = span.from + localFrame;
  const activeSlice = slices.find(
    (s) => compFrame >= s.from && compFrame < s.from + s.durationInFrames
  );

  let rawIdx = span.trackStartFrame;
  if (!span.isStaticTrack && activeSlice && activeSlice.segId === span.trackSegId) {
    const rate = activeSlice.playbackRate ?? 1;
    rawIdx =
      activeSlice.kind === "still"
        ? activeSlice.stillFrameIdx ?? 0
        : activeSlice.trimBefore + Math.floor((compFrame - activeSlice.from) * rate);
  }
  const srcIdx = Math.min(maxIdx, Math.max(0, rawIdx));

  const rec = meta.perFrame[srcIdx];
  return (
    <StepOverlay
      arrowStart={rec.arrowStart}
      arrowEnd={rec.arrowEnd}
      showArrow={span.showArrow}
      label={span.label}
      labelPt={rec.labelPt ?? rec.arrowEnd}
      calloutPt={rec.calloutPt ?? rec.labelPt ?? rec.arrowEnd}
      showLabel={span.showLabel}
      labelOffset={span.labelOffset}
      accentColor={span.accentColor}
    />
  );
};

const VisualRenderer: React.FC<{ slice: VisualSlice }> = ({ slice }) => {
  if (slice.kind === "still" && slice.stillFile) {
    return (
      <Img
        src={staticFile(`stills/${slice.stillFile}`)}
        style={{ width: 1920, height: 1080, objectFit: "cover" }}
      />
    );
  }
  return (
    <OffthreadVideo
      src={staticFile(`clips/${slice.segId}.mp4`)}
      trimBefore={slice.trimBefore}
      playbackRate={slice.playbackRate ?? 1}
      muted
      style={{ width: 1920, height: 1080, objectFit: "cover" }}
    />
  );
};

// Geometric 3D CubeSat -> left isometric cube of `cubeSAT PTIT System Stem` logo -> Fadeout
const IntroMorphLayer: React.FC<{
  stillFile: string;
  morphFrames: number;
  fadeStart: number;
}> = ({ stillFile, morphFrames, fadeStart }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo layout at 1080p: 1024x303 scaled 1.05 -> 1075 x 318 centered around (960, 540)
  // Left blue isometric cube in logo sits around center (567, 540) vs 3D render center (960, 540) -> dx = -393px
  const morphSpring = spring({
    frame: f,
    fps,
    config: { damping: 18, stiffness: 90, mass: 0.9 },
    durationInFrames: 26,
  });

  const dx = interpolate(morphSpring, [0, 1], [0, -393]);
  const sc = interpolate(morphSpring, [0, 1], [1.0, 0.52]);
  const cadOpacity = interpolate(f, [6, 22], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoOpacity = interpolate(f, [4, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textClipRight = interpolate(f, [18, 36], [76, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutWhite = interpolate(f, [fadeStart, morphFrames - 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      {/* Morphing 3D CubeSat gliding leftward into logo's isometric cube */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: cadOpacity,
          transform: `translateX(${dx}px) scale(${sc})`,
          transformOrigin: "center center",
        }}
      >
        <Img
          src={staticFile(`stills/${stillFile}`)}
          style={{ width: 1920, height: 1080, objectFit: "cover" }}
        />
      </div>

      {/* Product Logo revealing smoothly from morphed cube -> full brand wordmark */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: logoOpacity,
        }}
      >
        <Img
          src={staticFile("images/cubesat_ptit_stem_logo.png")}
          style={{
            width: 1075,
            height: 318,
            objectFit: "contain",
            clipPath: `inset(0 ${textClipRight}% 0 0)`,
          }}
        />
      </AbsoluteFill>

      {/* Fadeout to pure white right before main curriculum starts */}
      <AbsoluteFill
        style={{
          backgroundColor: "#FFFFFF",
          opacity: fadeOutWhite,
        }}
      />
    </AbsoluteFill>
  );
};

// Fade in Product Logo over default completed view -> Hold -> Fadeout to White
const OutroLogoLayer: React.FC<{ totalOutroFrames: number }> = ({ totalOutroFrames }) => {
  const f = useCurrentFrame();
  const veilIn = interpolate(f, [0, 22], [0, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoIn = interpolate(f, [12, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoScale = interpolate(f, [12, 36], [0.95, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(f, [totalOutroFrames - 28, totalOutroFrames - 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ backgroundColor: "#FFFFFF", opacity: veilIn }} />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: logoIn * (1 - fadeOut),
          transform: `scale(${logoScale})`,
        }}
      >
        <Img
          src={staticFile("images/cubesat_ptit_stem_logo.png")}
          style={{ width: 960, height: 284, objectFit: "contain" }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#FFFFFF", opacity: fadeOut }} />
    </AbsoluteFill>
  );
};

export const LabAssemblyVideo: React.FC<LabAssemblyVideoProps> = ({ timeline }) => {
  const morph = timeline.introMorph;
  const outro = timeline.outroLogo;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      <Html5Audio
        src={staticFile("audio/bgm_space_tech.wav")}
        loop
        loopVolumeCurveBehavior="extend"
        volume={(f) => {
          const envIn = interpolate(f, [0, 12], [0.18, 1], { extrapolateRight: "clamp" });
          const envOut = interpolate(
            f,
            [timeline.totalFrames - 45, timeline.totalFrames - 2],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          const hasImpact = timeline.audioCues.some(
            (c) =>
              c.src !== "sfx_label_chime.wav" &&
              f >= c.from &&
              f < c.from + Math.min(c.durationInFrames, 18)
          );
          return 0.36 * envIn * envOut * (hasImpact ? 0.72 : 1.0);
        }}
      />
      {timeline.audioCues.map((cue) => (
        <Sequence key={cue.id} from={cue.from} durationInFrames={cue.durationInFrames} layout="none">
          <Html5Audio src={staticFile(`audio/${cue.src}`)} volume={cue.volume} />
        </Sequence>
      ))}
      {timeline.slices.map((slice, idx) => (
        <Sequence
          key={`vis_${idx}_${slice.segId}`}
          from={slice.from}
          durationInFrames={slice.durationInFrames}
          premountFor={15}
        >
          <VisualRenderer slice={slice} />
        </Sequence>
      ))}
      {timeline.overlays.map((ov) => (
        <Sequence
          key={ov.id}
          from={ov.from}
          durationInFrames={ov.durationInFrames}
          premountFor={10}
        >
          <OverlayTracker span={ov} slices={timeline.slices} />
        </Sequence>
      ))}
      {morph && (
        <Sequence from={morph.from} durationInFrames={morph.durationInFrames}>
          <IntroMorphLayer
            stillFile={morph.stillFile}
            morphFrames={morph.durationInFrames}
            fadeStart={morph.fadeStartOffset}
          />
        </Sequence>
      )}
      {morph && (
        <Sequence from={morph.from + morph.durationInFrames} durationInFrames={10}>
          <MainFadeInLayer />
        </Sequence>
      )}
      {outro && (
        <Sequence from={outro.from} durationInFrames={outro.durationInFrames}>
          <OutroLogoLayer totalOutroFrames={outro.durationInFrames} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

const MainFadeInLayer: React.FC = () => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, 9], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{ backgroundColor: "#FFFFFF", opacity: op, pointerEvents: "none" }} />;
};
