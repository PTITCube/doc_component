import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type Pt2D = [number, number];

export interface OverlayProps {
  arrowStart?: Pt2D;
  arrowEnd?: Pt2D;
  showArrow: boolean;
  label?: string;
  labelPt?: Pt2D;
  calloutPt?: Pt2D;
  showLabel: boolean;
  labelOffset?: Pt2D;
  accentColor?: string;
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

interface BoxChoice {
  x: number;
  y: number;
  score: number;
}

function pickDistantPopupPos(
  anchorX: number,
  anchorY: number,
  pillW: number,
  pillH: number,
  bias?: Pt2D
): { x: number; y: number } {
  const margin = 48;
  const cx = 960;
  const cy = 540;

  // Candidate peripheral positions strictly OUTSIDE the central 3D CAD staging zone!
  const leftX = margin;
  const rightX = 1920 - margin - pillW;
  const clampedBiasX = bias ? clamp(anchorX + bias[0] - (bias[0] < 0 ? pillW : 0), margin, 1920 - margin - pillW) : null;

  const candXs = [leftX, rightX];
  if (clampedBiasX !== null && Math.abs(clampedBiasX - anchorX) >= 165) {
    candXs.push(clampedBiasX);
  }
  const candYs = [96, 185, 315, 490, 680, 815, 925];

  const wantSignX = bias && Math.abs(bias[0]) > 10 ? Math.sign(bias[0]) : anchorX >= cx ? 1 : -1;
  const wantSignY = bias && Math.abs(bias[1]) > 10 ? Math.sign(bias[1]) : anchorY >= cy ? 1 : -1;

  let best: BoxChoice = { x: anchorX >= cx ? rightX : leftX, y: 80, score: -1e9 };

  for (const bx of candXs) {
    for (const by of candYs) {
      const boxCx = bx + pillW / 2;
      const boxCy = by + pillH / 2;

      // Distance from point of interest to nearest point on popup box
      const dxBox = anchorX < bx ? bx - anchorX : anchorX > bx + pillW ? anchorX - (bx + pillW) : 0;
      const dyBox = anchorY < by ? by - anchorY : anchorY > by + pillH ? anchorY - (by + pillH) : 0;
      const clearDist = Math.hypot(dxBox, dyBox);

      // Must keep popup at least 170px clear of anchor point so it NEVER crowds the part
      if (clearDist < 170) {
        continue;
      }

      // Strongly reward outer screen margins away from central CubeSat zone [460..1460]
      const distFromCenter = Math.hypot(boxCx - cx, (boxCy - cy) * 1.15);
      const prefX = Math.sign(boxCx - anchorX) === wantSignX ? 140 : 0;
      const prefY = Math.sign(boxCy - anchorY) === wantSignY ? 55 : 0;
      // Avoid excessive cross-screen leader lines > 680px when a closer peripheral side exists
      const tooFarPen = clearDist > 560 ? (clearDist - 560) * 0.65 : 0;
      // Keep top corner away from center-top where antenna sits
      const topCenterPen = by < 150 && boxCx > 640 && boxCx < 1280 ? 300 : 0;

      const score =
        Math.min(clearDist, 420) * 0.9 +
        distFromCenter * 0.75 +
        prefX +
        prefY -
        tooFarPen -
        topCenterPen;

      if (score > best.score) {
        best = { x: bx, y: by, score };
      }
    }
  }
  return { x: best.x, y: best.y };
}

export const StepOverlay: React.FC<OverlayProps> = ({
  arrowStart,
  arrowEnd,
  showArrow,
  label,
  labelPt,
  calloutPt,
  showLabel,
  labelOffset = [220, -140],
  accentColor = "#EA580C",
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enterProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 12,
  });

  const retractProgress =
    durationInFrames > 18
      ? interpolate(frame, [durationInFrames - 10, durationInFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Dynamic shrinking vector arrow: tail stays locked to moving component, tip aims at fixed socket,
  // shrinking cleanly along motion vector as distance closes!
  let renderArrow: React.ReactNode = null;
  if (showArrow && arrowStart && arrowEnd) {
    const rawDx = arrowEnd[0] - arrowStart[0];
    const rawDy = arrowEnd[1] - arrowStart[1];
    const rawLen = Math.hypot(rawDx, rawDy);
    if (rawLen > 3) {
      const ux = rawDx / rawLen;
      const uy = rawDy / rawLen;

      const curTailX = arrowStart[0] + ux * Math.max(0, rawLen - 10) * retractProgress;
      const curTailY = arrowStart[1] + uy * Math.max(0, rawLen - 10) * retractProgress;
      const curTipX = arrowStart[0] + ux * rawLen * enterProgress;
      const curTipY = arrowStart[1] + uy * rawLen * enterProgress;

      const distFade = clamp(rawLen / 24, 0, 1);
      const headScale =
        interpolate(enterProgress, [0.25, 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }) *
        (1 - retractProgress) *
        distFade;

      const angleDeg = (Math.atan2(uy, ux) * 180) / Math.PI;
      const shaftEndX = curTipX - ux * 14 * headScale;
      const shaftEndY = curTipY - uy * 14 * headScale;
      const remShaft = Math.hypot(shaftEndX - curTailX, shaftEndY - curTailY);

      if (remShaft > 3 || headScale > 0.08) {
        renderArrow = (
          <g>
            {remShaft > 4 && (
              <>
                <line
                  x1={curTailX}
                  y1={curTailY}
                  x2={shaftEndX}
                  y2={shaftEndY}
                  stroke="#FFFFFF"
                  strokeWidth={10.5}
                  strokeLinecap="round"
                />
                <line
                  x1={curTailX}
                  y1={curTailY}
                  x2={shaftEndX}
                  y2={shaftEndY}
                  stroke={accentColor}
                  strokeWidth={5.2}
                  strokeLinecap="round"
                  strokeDasharray="12 8"
                />
              </>
            )}
            <circle
              cx={curTailX}
              cy={curTailY}
              r={5.2 * headScale}
              fill="#FFFFFF"
              stroke={accentColor}
              strokeWidth={2.8}
            />
            <g transform={`translate(${curTipX}, ${curTipY}) rotate(${angleDeg}) scale(${headScale})`}>
              <polygon
                points="2,0 -22,-12 -17,0 -22,12"
                fill="#FFFFFF"
                stroke="#FFFFFF"
                strokeWidth={5}
                strokeLinejoin="round"
              />
              <polygon points="2,0 -20,-10 -15,0 -20,10" fill={accentColor} />
            </g>
          </g>
        );
      }
    }
  }

  let renderLabel: React.ReactNode = null;
  const anchorRaw = calloutPt ?? labelPt ?? arrowEnd;
  if (showLabel && label && anchorRaw) {
    const anchorX = clamp(anchorRaw[0], 70, 1850);
    const anchorY = clamp(anchorRaw[1], 60, 1020);

    const approxPillW = clamp(Math.round(label.length * 13.5 + 54), 170, 440);
    const approxPillH = 54;
    const { x: pillX, y: pillY } = pickDistantPopupPos(
      anchorX,
      anchorY,
      approxPillW,
      approxPillH,
      labelOffset
    );

    const enterClip = interpolate(enterProgress, [0, 1], [100, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const clipRight = clamp(Math.max(enterClip, retractProgress * 100), 0, 100);
    const slideY = interpolate(enterProgress, [0, 1], [10, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const leaderVis = enterProgress * (1 - retractProgress);

    // Connect target dot -> horizontal/angled elbow -> clean vertical side edge of distant popup
    const pillCenterY = pillY + approxPillH / 2;
    const attachRightSide = anchorX > pillX + approxPillW / 2;
    const endX = attachRightSide ? pillX + approxPillW : pillX;
    const endY = pillCenterY;
    const shoulder = attachRightSide ? 32 : -32;
    const elbowX = endX + shoulder;
    const elbowY = endY;

    const totalSeg = Math.hypot(elbowX - anchorX, elbowY - anchorY) + Math.abs(shoulder);
    const drawn = totalSeg * leaderVis;
    const d1 = Math.hypot(elbowX - anchorX, elbowY - anchorY);
    const u1 = d1 > 0.1 ? clamp(drawn / d1, 0, 1) : 1;
    const p1x = anchorX + (elbowX - anchorX) * u1;
    const p1y = anchorY + (elbowY - anchorY) * u1;
    const d2 = Math.max(0, drawn - d1);
    const u2 = Math.abs(shoulder) > 0.1 ? clamp(d2 / Math.abs(shoulder), 0, 1) : 1;
    const p2x = elbowX + (endX - elbowX) * u2;
    const p2y = elbowY;

    const polyPoints =
      u1 >= 1 ? `${anchorX},${anchorY} ${elbowX},${elbowY} ${p2x},${p2y}` : `${anchorX},${anchorY} ${p1x},${p1y}`;

    renderLabel = (
      <>
        <svg
          width={1920}
          height={1080}
          style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
        >
          {/* Crisp white halo behind dark callout line */}
          <polyline
            points={polyPoints}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.92}
          />
          <polyline
            points={polyPoints}
            fill="none"
            stroke="#0F172A"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx={anchorX}
            cy={anchorY}
            r={6 * leaderVis}
            fill={accentColor}
            stroke="#FFFFFF"
            strokeWidth={2.5}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            left: pillX,
            top: pillY,
            height: approxPillH,
            clipPath: `inset(0 ${clipRight}% 0 0)`,
            transform: `translateY(${slideY}px)`,
            backgroundColor: "rgba(255, 255, 255, 0.96)",
            border: "2.5px solid #0F172A",
            borderRadius: 10,
            padding: "0 18px",
            display: "flex",
            alignItems: "center",
            gap: 11,
            boxShadow: "0 8px 24px rgba(15, 23, 42, 0.14)",
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: 3,
              backgroundColor: accentColor,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
              fontSize: 25,
              fontWeight: 700,
              color: "#0F172A",
              letterSpacing: "-0.01em",
            }}
          >
            {label}
          </span>
        </div>
      </>
    );
  }

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <svg width={1920} height={1080} style={{ position: "absolute", top: 0, left: 0 }}>
        {renderArrow}
      </svg>
      {renderLabel}
    </div>
  );
};
