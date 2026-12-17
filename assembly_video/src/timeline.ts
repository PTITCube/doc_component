import rawMeta from "./segmentsMeta.json";

export type Pt2D = [number, number];

export interface FrameTrackRec {
  arrowStart?: Pt2D;
  arrowEnd?: Pt2D;
  labelPt?: Pt2D;
  calloutPt?: Pt2D;
  active?: boolean;
}

export interface SegmentMeta {
  segId: string;
  frames: number;
  fps: number;
  width: number;
  height: number;
  perFrame: FrameTrackRec[];
}

export const SEGMENTS_META = rawMeta as unknown as Record<string, SegmentMeta>;

export interface VisualSlice {
  kind: "video" | "still";
  segId: string;
  stillFile?: string;
  stillFrameIdx?: number;
  trimBefore: number;
  durationInFrames: number;
  playbackRate?: number;
  from: number;
}

export interface OverlaySpan {
  id: string;
  compKey?: string;
  label?: string;
  showLabel: boolean;
  showArrow: boolean;
  from: number;
  durationInFrames: number;
  trackSegId: string;
  trackStartFrame: number;
  isStaticTrack: boolean;
  labelOffset?: Pt2D;
  accentColor?: string;
}

export type AudioFileName =
  | "bgm_space_tech.wav"
  | "sfx_whoosh_glide.wav"
  | "sfx_pin_snap.wav"
  | "sfx_jst_plug.wav"
  | "sfx_metal_lock.wav"
  | "sfx_screw_ratchet.wav"
  | "sfx_label_chime.wav"
  | "sfx_complete_chord.wav"
  | "sfx_explode_whoosh.wav"
  | "sfx_morph_logo.wav"
  | "sfx_switch_click.wav";

export interface AudioCue {
  id: string;
  src: AudioFileName;
  from: number;
  durationInFrames: number;
  volume: number;
}

export interface CompiledTimeline {
  slices: VisualSlice[];
  overlays: OverlaySpan[];
  audioCues: AudioCue[];
  introMorph?: {
    from: number;
    durationInFrames: number;
    stillFile: string;
    fadeStartOffset: number;
  };
  outroLogo?: {
    from: number;
    durationInFrames: number;
  };
  totalFrames: number;
}

type SfxTuple = [number, AudioFileName, number, number];

interface SegDef {
  spans: {
    a: number;
    b: number;
    key?: string;
    label?: string;
    showArrow?: boolean;
    labelOffset?: Pt2D;
    accentColor?: string;
  }[];
  sfx: SfxTuple[];
}

const WH = (p: number): SfxTuple => [p, "sfx_whoosh_glide.wav", 18, 0.34];
const SNAP = (p: number): SfxTuple => [p, "sfx_pin_snap.wav", 12, 0.56];
const JST = (p: number): SfxTuple => [p, "sfx_jst_plug.wav", 12, 0.60];
const LOCK = (p: number): SfxTuple => [p, "sfx_metal_lock.wav", 15, 0.52];
const RATCH = (p: number): SfxTuple => [p, "sfx_screw_ratchet.wav", 20, 0.50];
const EXPLODE = (p: number): SfxTuple => [p, "sfx_explode_whoosh.wav", 25, 0.65];
const SW = (p: number): SfxTuple => [p, "sfx_switch_click.wav", 8, 0.68];

const SEG_DEFS: Record<string, SegDef> = {
  v4_00_intro_seq: {
    spans: [],
    sfx: [WH(0.02), EXPLODE(0.22), WH(0.55), LOCK(0.75), WH(0.78)],
  },
  // LAB 1: Bo mach EPS v1.2 + USB-C + Bus J4 + ESP32-DevKit-M1
  v4_10_eps_intro: {
    spans: [{ a: 0.14, b: 0.88, key: "eps_pcb", label: "Bo nền EPS v1.2", showArrow: false, labelOffset: [-260, -140] }],
    sfx: [WH(0.04)],
  },
  v4_11_eps_ports_tour: {
    spans: [
      { a: 0.08, b: 0.48, key: "usbc_port", label: "Cổng nạp USB-C", showArrow: false, labelOffset: [240, -160], accentColor: "#0284C7" },
      { a: 0.52, b: 0.94, key: "bus_j4", label: "Jump cái Bus J4", showArrow: false, labelOffset: [-260, -120], accentColor: "#0284C7" },
    ],
    sfx: [WH(0.08), WH(0.50)],
  },
  v4_12_esp32_install: {
    spans: [
      { a: 0.10, b: 0.90, key: "esp32", label: "Vi điều khiển ESP32-DevKit-M1", showArrow: true, labelOffset: [-260, -140] },
    ],
    sfx: [WH(0.20), SNAP(0.70)],
  },
  v4_13_lab1_outro_pose: {
    spans: [],
    sfx: [WH(0.08)],
  },

  // LAB 2: Phan he Nguon EPS
  v4_20_lab2_intro: {
    spans: [{ a: 0.16, b: 0.86, key: "eps_l2", label: "Cụm chân nguồn trên EPS", showArrow: false, labelOffset: [-260, -130] }],
    sfx: [WH(0.05)],
  },
  v4_21_tp4056: {
    spans: [{ a: 0.12, b: 0.90, key: "tp4056", label: "Mạch sạc TP4056", showArrow: true, labelOffset: [250, -150] }],
    sfx: [WH(0.22), SNAP(0.72)],
  },
  v4_22_ckcs: {
    spans: [{ a: 0.12, b: 0.90, key: "ckcs", label: "Mạch tăng áp CKCS BS01", showArrow: true, labelOffset: [-260, 150] }],
    sfx: [WH(0.22), SNAP(0.72)],
  },
  v4_23_mini360: {
    spans: [{ a: 0.12, b: 0.90, key: "mini360", label: "Mạch hạ áp Mini360", showArrow: true, labelOffset: [250, -140] }],
    sfx: [WH(0.22), SNAP(0.72)],
  },
  v4_24_max17048: {
    spans: [{ a: 0.12, b: 0.90, key: "max17048", label: "Module đo pin MAX17048", showArrow: true, labelOffset: [250, 150] }],
    sfx: [WH(0.22), SNAP(0.72)],
  },
  v4_25_rds_jst_3d: {
    spans: [
      { a: 0.08, b: 0.90, key: "rds_jst", label: "Công tắc giới hạn RDS", showArrow: true, labelOffset: [-260, 150], accentColor: "#DC2626" },
    ],
    sfx: [WH(0.16), JST(0.72)],
  },
  v4_26_solar_jst_3d: {
    spans: [
      { a: 0.08, b: 0.90, key: "solar_jst", label: "Tấm pin Solar Cell", showArrow: true, labelOffset: [-260, -150], accentColor: "#0284C7" },
    ],
    sfx: [WH(0.16), JST(0.72)],
  },
  v4_27_lipo_plug_bat_3d: {
    spans: [
      { a: 0.08, b: 0.90, key: "lipo_bat", label: "Pin Li-Po cắm giắc BAT", showArrow: true, labelOffset: [250, -140], accentColor: "#D97706" },
    ],
    sfx: [WH(0.16), JST(0.72)],
  },
  v4_28_pcb1_dual_spacers: {
    spans: [
      { a: 0.05, b: 0.47, key: "sp_190", label: "Spacer đực-cái 19.0mm trên PCB 1", showArrow: true, labelOffset: [250, -140] },
      { a: 0.49, b: 0.96, key: "sp_2045", label: "Spacer cái-cái 20.45mm dưới PCB 1", showArrow: true, labelOffset: [-260, -140] },
    ],
    sfx: [WH(0.06), LOCK(0.41), WH(0.50), LOCK(0.89)],
  },
  v4_29a_khay_pin_seat_lipo: {
    spans: [
      { a: 0.04, b: 0.34, key: "khay_pin", label: "Khay pin", showArrow: true, labelOffset: [-260, 160] },
      { a: 0.36, b: 0.94, key: "lipo_seat", label: "Đặt pin vào khay pin", showArrow: true, labelOffset: [250, -140], accentColor: "#D97706" },
    ],
    sfx: [WH(0.05), LOCK(0.28), WH(0.36), SNAP(0.92)],
  },
  v4_29b_bot_spacers_and_switch: {
    spans: [
      { a: 0.04, b: 0.46, key: "sp_2845", label: "Spacer đực-cái 28.45mm cố định khay", showArrow: true, labelOffset: [250, 150] },
      { a: 0.50, b: 0.96, key: "sw_u4_u8", label: "Gạt công tắc U4 và U8", showArrow: false, labelOffset: [-260, -150], accentColor: "#16A34A" },
    ],
    sfx: [WH(0.06), LOCK(0.41), WH(0.49), SW(0.75), SW(0.88)],
  },
  v4_2a_lab2_outro_pose: { spans: [], sfx: [WH(0.08)] },

  // LAB 3: Luu tru MicroSD va Xep chong Bo Sensor 1 len Spacer 19.0mm co san
  v4_30_lab3_intro: {
    spans: [{ a: 0.16, b: 0.86, key: "p1_slot", label: "Khe thẻ nhớ MicroSD P1", showArrow: false, labelOffset: [250, 150] }],
    sfx: [WH(0.05)],
  },
  v4_31_microsd_insert: {
    spans: [{ a: 0.08, b: 0.90, key: "microsd", label: "Thẻ nhớ MicroSD", showArrow: true, labelOffset: [250, 150] }],
    sfx: [WH(0.18), SNAP(0.75)],
  },
  v4_33_sen_stack_bus: {
    spans: [
      { a: 0.06, b: 0.28, key: "sen_pcb", label: "Bo mạch Sensor 1", showArrow: false, labelOffset: [-260, -140] },
      { a: 0.28, b: 0.88, key: "sen_bus", label: "Ghép bo Sensor qua Bus 2x16", showArrow: true, labelOffset: [-260, -140] },
    ],
    sfx: [WH(0.26), SNAP(0.78)],
  },
  v4_34_lab3_outro_pose: { spans: [], sfx: [WH(0.08)] },

  // LAB 4: Cam bien, IC ghep kenh, GPS va Camera
  v4_40_lab4_intro: {
    spans: [{ a: 0.16, b: 0.86, key: "sen_l4", label: "Cụm chân cảm biến Sensor 1", showArrow: false, labelOffset: [-260, -140] }],
    sfx: [WH(0.05)],
  },
  v4_41_bmp280: {
    spans: [{ a: 0.12, b: 0.90, key: "bmp280", label: "Cảm biến áp suất GY-BMP280", showArrow: true, labelOffset: [-260, 150] }],
    sfx: [WH(0.22), SNAP(0.72)],
  },
  v4_42_mpu6500: {
    spans: [{ a: 0.12, b: 0.90, key: "mpu6500", label: "Cảm biến IMU MPU6500", showArrow: true, labelOffset: [250, -150] }],
    sfx: [WH(0.22), SNAP(0.72)],
  },
  v4_43_gy271: {
    spans: [{ a: 0.12, b: 0.90, key: "gy271", label: "La bàn từ trường GY-271", showArrow: true, labelOffset: [-260, -150] }],
    sfx: [WH(0.22), SNAP(0.72)],
  },
  v4_44_mux4066: {
    spans: [{ a: 0.12, b: 0.90, key: "mux4066", label: "IC ghép kênh 74HC4066", showArrow: true, labelOffset: [-260, 140] }],
    sfx: [WH(0.22), SNAP(0.72)],
  },
  v4_45_gps_jst_3d: {
    spans: [{ a: 0.08, b: 0.90, key: "gps_l76x", label: "Module định vị GPS L76X", showArrow: true, labelOffset: [-260, 150], accentColor: "#0284C7" }],
    sfx: [WH(0.16), JST(0.72)],
  },
  v4_46_cam_jst_3d: {
    spans: [{ a: 0.08, b: 0.90, key: "esp32_cam", label: "Module Camera ESP32-CAM", showArrow: true, labelOffset: [250, 150], accentColor: "#0284C7" }],
    sfx: [WH(0.16), JST(0.72)],
  },
  v4_47_lab4_outro_pose: { spans: [], sfx: [WH(0.08)] },

  // LAB 5: LoRa E32, Anten SMA va Bo mo rong Extra
  v4_50_lab5_intro: {
    spans: [{ a: 0.16, b: 0.86, key: "lora_hdr", label: "Chân cắm Module LoRa", showArrow: false, labelOffset: [250, -140] }],
    sfx: [WH(0.05)],
  },
  v4_51_lora_e32: {
    spans: [{ a: 0.12, b: 0.90, key: "lora_e32", label: "Module thu phát LoRa E32", showArrow: true, labelOffset: [250, -140] }],
    sfx: [WH(0.22), SNAP(0.72)],
  },
  v4_52_antenna_sma_3d: {
    spans: [{ a: 0.10, b: 0.90, key: "anten_sma", label: "Anten đầu SMA đực", showArrow: true, labelOffset: [250, -150], accentColor: "#D97706" }],
    sfx: [WH(0.20), RATCH(0.72)],
  },
  v4_53_sen_top_spacers: {
    spans: [{ a: 0.10, b: 0.88, key: "sp_170", label: "Spacer đực-cái 17.0mm", showArrow: true, labelOffset: [250, -140] }],
    sfx: [WH(0.20), LOCK(0.74)],
  },
  v4_54_ext_stack_bus: {
    spans: [
      { a: 0.06, b: 0.24, key: "ext_pcb", label: "Bo mở rộng Extra v1.1", showArrow: false, labelOffset: [-260, -140] },
      { a: 0.24, b: 0.62, key: "ext_stack", label: "Xếp chồng bo Extra qua Bus", showArrow: true, labelOffset: [-260, -140] },
      { a: 0.66, b: 0.96, key: "ext_grid", label: "Vùng lưới thử nghiệm và chân tín hiệu", showArrow: false, labelOffset: [250, -140], accentColor: "#0284C7" },
    ],
    sfx: [WH(0.24), SNAP(0.60), WH(0.66)],
  },
  v4_55_ext_top_spacers: {
    spans: [{ a: 0.10, b: 0.88, key: "sp_3157", label: "Spacer đực-cái 31.57mm", showArrow: true, labelOffset: [250, -140] }],
    sfx: [WH(0.20), LOCK(0.74)],
  },
  v4_56_lab5_outro_pose: { spans: [], sfx: [WH(0.08)] },

  // LAB 6: Tich hop Khung 1.2U (Bottom -> Top -> Front -> Rear -> Left -> Right -> RBF)
  v4_60_lab6_intro: {
    spans: [{ a: 0.16, b: 0.86, key: "bus_ready", label: "Cụm mạch điện tử hoàn chỉnh", showArrow: false, labelOffset: [-260, -140] }],
    sfx: [WH(0.05)],
  },
  v4_61_bottom_and_screws: {
    spans: [
      { a: 0.04, b: 0.16, key: "wall_bot_intro", label: "Mặt đáy Bottom", showArrow: false, labelOffset: [-260, 150] },
      { a: 0.16, b: 0.56, key: "wall_bot", label: "Lắp Mặt đáy vào khối mạch", showArrow: true, labelOffset: [-260, 150] },
      { a: 0.58, b: 0.94, key: "scr_bot", label: "Vít M3 cố định mặt đáy", showArrow: true, labelOffset: [250, 150] },
    ],
    sfx: [WH(0.16), LOCK(0.54), WH(0.60), RATCH(0.88)],
  },
  v4_62_rds_and_top_screws: {
    spans: [
      { a: 0.04, b: 0.14, key: "wall_top_intro", label: "Mặt đỉnh Top", showArrow: false, labelOffset: [-260, -150] },
      { a: 0.14, b: 0.44, key: "rds_pull_top", label: "Đưa công tắc RDS lên mặt đỉnh", showArrow: true, labelOffset: [-260, -120], accentColor: "#DC2626" },
      { a: 0.44, b: 0.56, key: "scr_rds", label: "2 vít cố định công tắc RDS", showArrow: true, labelOffset: [250, -150] },
      { a: 0.56, b: 0.76, key: "wall_top", label: "Hạ Mặt đỉnh xuống khung", showArrow: true, labelOffset: [-260, -150] },
      { a: 0.77, b: 0.96, key: "scr_top", label: "4 vít M3 cố định mặt đỉnh", showArrow: true, labelOffset: [250, -150] },
    ],
    sfx: [WH(0.12), LOCK(0.42), RATCH(0.52), WH(0.58), LOCK(0.74), RATCH(0.92)],
  },
  v4_63_front_brackets_cam_gps_screws: {
    spans: [
      { a: 0.03, b: 0.14, key: "wall_front_intro", label: "Mặt trước Front", showArrow: false, labelOffset: [250, 140] },
      { a: 0.14, b: 0.35, key: "cam_gps_pull", label: "Gắn Camera và GPS mặt trong", showArrow: true, labelOffset: [-260, -140], accentColor: "#0284C7" },
      { a: 0.35, b: 0.54, key: "front_brackets", label: "Gá giữ Camera và GPS", showArrow: true, labelOffset: [-260, 140], accentColor: "#D97706" },
      { a: 0.54, b: 0.70, key: "scr_front_pay", label: "Siết vít mặt ngoài CAM và GPS", showArrow: true, labelOffset: [250, -140] },
      { a: 0.70, b: 0.84, key: "wall_front", label: "Đóng Mặt trước vào khung", showArrow: true, labelOffset: [-260, 140] },
      { a: 0.84, b: 0.98, key: "scr_front_frame", label: "Vít M3 cố định mặt trước", showArrow: true, labelOffset: [250, -140] },
    ],
    sfx: [WH(0.15), LOCK(0.34), SNAP(0.50), WH(0.55), RATCH(0.67), WH(0.72), LOCK(0.83), RATCH(0.95)],
  },
  v4_64_rear_and_antenna: {
    spans: [
      { a: 0.04, b: 0.24, key: "ant_remove", label: "Tháo Anten khỏi đầu SMA", showArrow: true, labelOffset: [250, -150], accentColor: "#D97706" },
      { a: 0.24, b: 0.34, key: "wall_rear_intro", label: "Mặt sau Rear", showArrow: false, labelOffset: [-260, 140] },
      { a: 0.34, b: 0.62, key: "wall_rear", label: "Đóng Mặt sau vào khung", showArrow: true, labelOffset: [-260, 140] },
      { a: 0.62, b: 0.78, key: "scr_rear", label: "Vít M3 cố định mặt sau", showArrow: true, labelOffset: [250, 140] },
      { a: 0.78, b: 0.96, key: "ant_reattach", label: "Vặn lại Anten qua lỗ Ø15mm", showArrow: true, labelOffset: [250, -150], accentColor: "#D97706" },
    ],
    sfx: [RATCH(0.18), WH(0.35), LOCK(0.58), RATCH(0.74), WH(0.79), RATCH(0.93)],
  },
  v4_65_left_and_screws: {
    spans: [
      { a: 0.04, b: 0.16, key: "wall_left_intro", label: "Mặt trái Left nhìn xuyên", showArrow: false, labelOffset: [250, 140] },
      { a: 0.16, b: 0.56, key: "wall_left", label: "Đóng Mặt trái vào khung", showArrow: true, labelOffset: [250, 140] },
      { a: 0.57, b: 0.94, key: "scr_left", label: "6 vít M3 cố định mặt trái", showArrow: true, labelOffset: [-260, -140] },
    ],
    sfx: [WH(0.18), LOCK(0.54), WH(0.58), RATCH(0.90)],
  },
  v4_66_right_solar_thread_and_screws: {
    spans: [
      { a: 0.02, b: 0.18, key: "solar_unplug_66", label: "Tháo đầu JST Solar", showArrow: false, labelOffset: [-260, 140] },
      { a: 0.22, b: 0.52, key: "solar_thread_replug", label: "Luồn dây qua lỗ Ø30mm và cắm JST", showArrow: true, labelOffset: [-260, 150], accentColor: "#0284C7" },
      { a: 0.52, b: 0.64, key: "wall_right", label: "Đóng Mặt phải vào khung", showArrow: true, labelOffset: [250, 140] },
      { a: 0.64, b: 0.76, key: "scr_right", label: "6 vít M3 cố định mặt phải", showArrow: true, labelOffset: [250, -140] },
      { a: 0.76, b: 0.87, key: "solar_mount", label: "Áp tấm pin Solar lên mặt phải", showArrow: true, labelOffset: [-260, 140], accentColor: "#0284C7" },
      { a: 0.87, b: 0.98, key: "scr_solar", label: "4 vít cố định tấm pin Solar", showArrow: true, labelOffset: [250, -140] },
    ],
    sfx: [JST(0.11), WH(0.24), JST(0.49), WH(0.53), LOCK(0.63), RATCH(0.73), WH(0.77), LOCK(0.85), RATCH(0.95)],
  },
  v4_67_rbf_and_outro_pose: {
    spans: [
      { a: 0.08, b: 0.58, key: "rbf", label: "Chốt an toàn Remove Before Flight", showArrow: true, labelOffset: [-260, -150], accentColor: "#DC2626" },
    ],
    sfx: [WH(0.12), LOCK(0.55), WH(0.62)],
  },
};

interface SegPlan {
  segId: string;
  rate: number;
  hold?: number;
  introStill?: number;
}

function segFrames(segId: string): number {
  const m = SEGMENTS_META[segId];
  if (!m) {
    return 180; // Safe placeholder before encode_v4_assets copies segmentsMeta.json
  }
  return m.frames;
}

function stillName(segId: string, idx: number): string {
  return `${segId}_${String(idx).padStart(4, "0")}.png`;
}

function compileVideoTimeline(plans: SegPlan[], interHoldOutroReady = true): CompiledTimeline {
  const seen = new Set<string>();
  const slices: VisualSlice[] = [];
  const overlays: OverlaySpan[] = [];
  const audioCues: AudioCue[] = [];
  let cursor = 0;

  // 1) Shared Intro: Complete Zoom-Out -> Explode -> Reassemble -> 360 Spin (246f @ 1x) + Morph Logo -> Fadeout (84f)
  const introSeg = "v4_00_intro_seq";
  const introN = segFrames(introSeg);
  const introDef = SEG_DEFS[introSeg];
  slices.push({
    kind: "video",
    segId: introSeg,
    trimBefore: 0,
    durationInFrames: introN,
    playbackRate: 1,
    from: cursor,
  });
  introDef.sfx.forEach(([frac, src, d, vol], eIdx) => {
    audioCues.push({
      id: `sfx_intro_${eIdx}`,
      src,
      from: cursor + Math.round(frac * introN),
      durationInFrames: d,
      volume: vol,
    });
  });
  cursor += introN;

  const morphDur = 84; // 2.8s morph to PTIT Stem CubeSAT Logo + fadeout to white
  const introMorph = {
    from: cursor,
    durationInFrames: morphDur,
    stillFile: stillName(introSeg, Math.max(0, introN - 1)),
    fadeStartOffset: morphDur - 20,
  };
  slices.push({
    kind: "still",
    segId: introSeg,
    stillFile: introMorph.stillFile,
    stillFrameIdx: Math.max(0, introN - 1),
    trimBefore: 0,
    durationInFrames: morphDur,
    from: cursor,
  });
  audioCues.push({
    id: "sfx_intro_morph",
    src: "sfx_morph_logo.wav",
    from: cursor - 3,
    durationInFrames: 38,
    volume: 0.72,
  });
  cursor += morphDur;

  // 2) Main Curriculum Sequence
  plans.forEach((p, pIdx) => {
    const n = segFrames(p.segId);
    const def = SEG_DEFS[p.segId] ?? { spans: [], sfx: [] };
    const rate = p.rate;
    const introStill = p.introStill ?? 0;

    if (introStill > 0) {
      slices.push({
        kind: "still",
        segId: p.segId,
        stillFile: stillName(p.segId, 0),
        stillFrameIdx: 0,
        trimBefore: 0,
        durationInFrames: introStill,
        from: cursor,
      });
      cursor += introStill;
    }

    const dur = Math.max(1, Math.floor((n - 0.5) / rate));
    const videoFrom = cursor;
    slices.push({
      kind: "video",
      segId: p.segId,
      trimBefore: 0,
      durationInFrames: dur,
      playbackRate: rate,
      from: videoFrom,
    });

    def.sfx.forEach(([frac, src, d, vol], eIdx) => {
      const sf = Math.round((frac * n) / rate);
      audioCues.push({
        id: `sfx_${pIdx}_${eIdx}_${p.segId}`,
        src,
        from: videoFrom + Math.min(dur - 1, sf),
        durationInFrames: d,
        volume: vol,
      });
    });

    def.spans.forEach((sp, sIdx) => {
      const s = Math.round((sp.a * n) / rate);
      const e = Math.min(dur, Math.round((sp.b * n) / rate));
      if (e - s < 14) {
        return;
      }
      let showLabel = false;
      if (sp.key && sp.label && !seen.has(sp.key)) {
        seen.add(sp.key);
        showLabel = true;
      }
      const ovFrom = videoFrom + s;
      overlays.push({
        id: `ov_${pIdx}_${sIdx}`,
        compKey: sp.key,
        label: sp.label,
        showLabel,
        showArrow: sp.showArrow ?? true,
        from: ovFrom,
        durationInFrames: e - s,
        trackSegId: p.segId,
        trackStartFrame: Math.min(n - 1, Math.round(sp.a * n)),
        isStaticTrack: false,
        labelOffset: sp.labelOffset,
        accentColor: sp.accentColor,
      });
      if (showLabel) {
        audioCues.push({
          id: `chime_${pIdx}_${sIdx}_${sp.key}`,
          src: "sfx_label_chime.wav",
          from: ovFrom + 2,
          durationInFrames: 12,
          volume: 0.28,
        });
      }
    });

    cursor += dur;

    const hold = p.hold ?? 0;
    if (hold > 0) {
      slices.push({
        kind: "still",
        segId: p.segId,
        stillFile: stillName(p.segId, Math.max(0, n - 1)),
        stillFrameIdx: Math.max(0, n - 1),
        trimBefore: 0,
        durationInFrames: hold,
        from: cursor,
      });
      cursor += hold;
    }
  });

  // 3) Shared Outro: Hold final default best pose briefly (20f) -> Logo Fade In & Fadeout (105f)
  const lastSeg = plans[plans.length - 1].segId;
  const lastN = segFrames(lastSeg);
  const preHold = interHoldOutroReady ? 20 : 12;
  const outroDur = 105; // 3.5s Fade In Logo -> Hold -> Fadeout to White
  slices.push({
    kind: "still",
    segId: lastSeg,
    stillFile: stillName(lastSeg, Math.max(0, lastN - 1)),
    stillFrameIdx: Math.max(0, lastN - 1),
    trimBefore: 0,
    durationInFrames: preHold + outroDur,
    from: cursor,
  });
  const outroStart = cursor + preHold;
  audioCues.push({
    id: `chord_${lastSeg}`,
    src: "sfx_complete_chord.wav",
    from: outroStart + 6,
    durationInFrames: 64,
    volume: 0.56,
  });
  cursor += preHold + outroDur;

  return {
    slices,
    overlays,
    audioCues,
    introMorph,
    outroLogo: { from: outroStart, durationInFrames: outroDur },
    totalFrames: cursor,
  };
}

function labPlan(ids: string[], rate: number, holdEach: number, introStill = 20): SegPlan[] {
  return ids.map((segId, i) => ({
    segId,
    rate,
    hold: i === ids.length - 1 ? 0 : holdEach,
    introStill: i === 0 ? introStill : 0,
  }));
}

// Target durations: Lab 1..6 ~ 145..190s (4350..5700 frames); Full ~ 370..430s (11100..12900 frames)
export const LAB1_TIMELINE = compileVideoTimeline(
  labPlan(["v4_10_eps_intro", "v4_11_eps_ports_tour", "v4_12_esp32_install", "v4_13_lab1_outro_pose"], 0.28, 90, 45)
);

export const LAB2_TIMELINE = compileVideoTimeline(
  labPlan(
    [
      "v4_20_lab2_intro",
      "v4_21_tp4056",
      "v4_22_ckcs",
      "v4_23_mini360",
      "v4_24_max17048",
      "v4_25_rds_jst_3d",
      "v4_26_solar_jst_3d",
      "v4_27_lipo_plug_bat_3d",
      "v4_28_pcb1_dual_spacers",
      "v4_29a_khay_pin_seat_lipo",
      "v4_29b_bot_spacers_and_switch",
      "v4_2a_lab2_outro_pose",
    ],
    0.66,
    22,
    20
  )
);

export const LAB3_TIMELINE = compileVideoTimeline(
  labPlan(
    ["v4_30_lab3_intro", "v4_31_microsd_insert", "v4_33_sen_stack_bus", "v4_34_lab3_outro_pose"],
    0.24,
    130,
    45
  )
);

export const LAB4_TIMELINE = compileVideoTimeline(
  labPlan(
    [
      "v4_40_lab4_intro",
      "v4_41_bmp280",
      "v4_42_mpu6500",
      "v4_43_gy271",
      "v4_44_mux4066",
      "v4_45_gps_jst_3d",
      "v4_46_cam_jst_3d",
      "v4_47_lab4_outro_pose",
    ],
    0.46,
    40,
    25
  )
);

export const LAB5_TIMELINE = compileVideoTimeline(
  labPlan(
    [
      "v4_50_lab5_intro",
      "v4_51_lora_e32",
      "v4_52_antenna_sma_3d",
      "v4_53_sen_top_spacers",
      "v4_54_ext_stack_bus",
      "v4_55_ext_top_spacers",
      "v4_56_lab5_outro_pose",
    ],
    0.40,
    42,
    25
  )
);

export const LAB6_TIMELINE = compileVideoTimeline(
  labPlan(
    [
      "v4_60_lab6_intro",
      "v4_61_bottom_and_screws",
      "v4_62_rds_and_top_screws",
      "v4_63_front_brackets_cam_gps_screws",
      "v4_64_rear_and_antenna",
      "v4_65_left_and_screws",
      "v4_66_right_solar_thread_and_screws",
      "v4_67_rbf_and_outro_pose",
    ],
    0.60,
    30,
    20
  )
);

const FULL_IDS = [
  "v4_10_eps_intro",
  "v4_11_eps_ports_tour",
  "v4_12_esp32_install",
  "v4_21_tp4056",
  "v4_22_ckcs",
  "v4_23_mini360",
  "v4_24_max17048",
  "v4_25_rds_jst_3d",
  "v4_26_solar_jst_3d",
  "v4_27_lipo_plug_bat_3d",
  "v4_28_pcb1_dual_spacers",
  "v4_29a_khay_pin_seat_lipo",
  "v4_29b_bot_spacers_and_switch",
  "v4_31_microsd_insert",
  "v4_33_sen_stack_bus",
  "v4_41_bmp280",
  "v4_42_mpu6500",
  "v4_43_gy271",
  "v4_44_mux4066",
  "v4_45_gps_jst_3d",
  "v4_46_cam_jst_3d",
  "v4_51_lora_e32",
  "v4_52_antenna_sma_3d",
  "v4_53_sen_top_spacers",
  "v4_54_ext_stack_bus",
  "v4_55_ext_top_spacers",
  "v4_61_bottom_and_screws",
  "v4_62_rds_and_top_screws",
  "v4_63_front_brackets_cam_gps_screws",
  "v4_64_rear_and_antenna",
  "v4_65_left_and_screws",
  "v4_66_right_solar_thread_and_screws",
  "v4_67_rbf_and_outro_pose",
];

export const FULL_ASSEMBLY_TIMELINE = compileVideoTimeline(
  FULL_IDS.map((segId, i) => ({
    segId,
    rate: 0.90,
    hold: i === FULL_IDS.length - 1 ? 0 : 22,
    introStill: i === 0 ? 15 : 0,
  }))
);
