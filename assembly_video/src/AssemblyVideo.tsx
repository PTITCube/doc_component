import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface StepItem {
  id: string;
  lab: string;
  componentTag: string;
  title: string;
  subtitle: string;
  images: string[];
  notes: string[];
  durationFrames: number;
}

const animFrames = (prefix: string, count: number) =>
  Array.from({ length: count }, (_, i) =>
    `cad_views/anim/${prefix}_${String(i).padStart(2, "0")}.png`
  );

const STEPS: StepItem[] = [
  {
    id: "1a",
    lab: "LAB 1 — OBC",
    componentTag: "Bo EPS_v1.2 (SMD sẵn)",
    title: "Kiểm tra Bo EPS_v1.2 (Linh kiện SMD đã hàn sẵn)",
    subtitle: "Toàn bộ điện trở, tụ, diode, opto, công tắc gạt & jump header đen đã sẵn sàng",
    images: ["cad_views/step_01a_eps_base_ready.png"],
    notes: [
      "Kiểm tra 2 hàng jump header đen 1×15 cho ESP32 và Bus 2×16 (J4)",
      "Đảm bảo công tắc POWER (U4) đang ở vị trí OFF (gạt trái)",
    ],
    durationFrames: 90,
  },
  {
    id: "1b",
    lab: "LAB 1 — OBC",
    componentTag: "ESP32-DevKit-M1 (2×15 chân)",
    title: "Lắp đặt Máy tính trung tâm ESP32-DevKit-M1",
    subtitle: "Hạ thẳng đứng theo mũi tên vào 2 hàng jump header đen trên bo EPS_v1.2",
    images: animFrames("anim_01_esp32", 8),
    notes: [
      "Cổng Micro-USB & chân 3V3 / VIN hướng lên phía TRÊN",
      "Chân D23 / EN hướng xuống phía DƯỚI, ấn đều hai bên",
    ],
    durationFrames: 120,
  },
  {
    id: "1c",
    lab: "LAB 1 — OBC",
    componentTag: "OBC hoàn chỉnh trên EPS_v1.2",
    title: "Kiểm tra độ khít 30 chân ESP32 trên Jump cái E1",
    subtitle: "Thân bo ESP32 nằm phẳng; giữ trống E2..E5 để lắp 4 module nguồn ở Lab 2",
    images: ["cad_views/step_01c_obc_esp32_installed.png"],
    notes: [
      "30 chân kim loại lọt khít hoàn toàn vào 2 hàng jump cái đen 1×15",
      "Có thể cắm cáp Micro-USB nạp code kiểm tra OBC ngay",
    ],
    durationFrames: 80,
  },
  {
    id: "2a",
    lab: "LAB 2 — EPS (1/5)",
    componentTag: "Mạch sạc TP4056 (E2)",
    title: "Lắp tuần tự Module sạc Li-ion TP4056",
    subtitle: "Cắm thẳng 6 chân (2+2+2) vào cụm jump cái đen E2 trên bo EPS_v1.2",
    images: ["cad_views/step_02a_tp4056.png"],
    notes: [
      "Luôn gạt U4 (POWER) = OFF và ngắt pin/USB trước khi cắm",
      "Căn đúng cặp IN+ / IN-, B+ / B-, OUT+ / OUT-",
    ],
    durationFrames: 80,
  },
  {
    id: "2b",
    lab: "LAB 2 — EPS (2/5)",
    componentTag: "Boost CKCS BS01 (PCB đen — E3)",
    title: "Lắp tuần tự Mạch tăng áp 5V CKCS BS01 (mạch đen)",
    subtitle: "Cắm 4 cặp jump cái 1×2 vào vị trí E3 để nâng áp 3.7V lên ~4.6–5V",
    images: ["cad_views/step_02b_boost_bs01.png"],
    notes: [
      "Nhận diện đúng module mạch màu đen; kiểm tra chiều VIN / 5V OUT",
      "Ấn đều 8 chân thẳng đứng xuống dãy jump cái đen E3",
    ],
    durationFrames: 80,
  },
  {
    id: "2c",
    lab: "LAB 2 — EPS (3/5)",
    componentTag: "Buck Mini360 3.3V (Chỉnh trước 3.30V!)",
    title: "Hiệu chỉnh 3.30V & Lắp Module hạ áp Mini360 (E4)",
    subtitle: "BẮT BUỘC chỉnh biến trở về đúng 3.30V ± 0.05V bằng VOM trước khi cắm",
    images: ["cad_views/step_02c_mini360.png"],
    notes: [
      "CẢNH BÁO: Quá áp > 3.6V sẽ làm hỏng ESP32, GPS và cảm biến 3.3V",
      "Đối chiếu đúng chiều IN / OUT rồi ấn khít vào E4",
    ],
    durationFrames: 100,
  },
  {
    id: "2d",
    lab: "LAB 2 — EPS (4/5)",
    componentTag: "Fuel Gauge MAX17048 (0x36 — E5)",
    title: "Lắp tuần tự Cảm biến dung lượng pin MAX17048",
    subtitle: "Cắm hàng 1×6 + cặp 1×2 vào cụm jump cái đen E5",
    images: ["cad_views/step_02d_max17048.png"],
    notes: [
      "Giao tiếp I2C SDA=D21, SCL=D22 ở địa chỉ cố định 0x36",
      "Ấn sát mặt bo để tránh hở chân đo điện áp cell pin",
    ],
    durationFrames: 80,
  },
  {
    id: "2e",
    lab: "LAB 2 — EPS (5/5)",
    componentTag: "Cắm dây Pin BAT & Công tắc RDS",
    title: "Kết nối tuần tự dây Pin Li-ion (BAT) & Công tắc RDS test bàn",
    subtitle: "Giữ SOLAR mặt dưới trống tới Lab 6; chỉ cắm BAT và RDS trên bàn",
    images: ["cad_views/step_02e_eps_wiring_bat_rds.png"],
    notes: [
      "BAT: Dây Đỏ (+) = Pin 2, Đen (-) = Pin 1 trước khi đẩy khớp ngàm",
      "RDS (SS-5GL): Cắm vào cổng trên-phải để mô phỏng tách phóng",
    ],
    durationFrames: 90,
  },
  {
    id: "2",
    lab: "LAB 2 — EPS CHECK",
    componentTag: "U4/U8 & Đo kiểm Bus J4",
    title: "Kiểm tra Công tắc U4/U8 & Đo kiểm Điện áp Bus J4",
    subtitle: "Hoàn thiện 5 module + BAT/RDS; đo VIN (~4.6V), 3V3 (3.30V), 3V3_source (3.30V)",
    images: ["cad_views/step_02_eps_connectors_switches.png"],
    notes: [
      "U4 POWER: Trái = OFF / Phải = ON | U8 SOURCE: Trái = WIRE / Phải = SOLAR",
      "Đạt chuẩn J4 100% trước khi xếp tầng sang bo sensor1",
    ],
    durationFrames: 100,
  },
  {
    id: "3a",
    lab: "LAB 4 — SENSORS",
    componentTag: "Bo sensor1 (SMD & Header sẵn)",
    title: "Chuẩn bị Bo Cảm biến & Truyền thông (sensor1)",
    subtitle: "Các jump header đen (6P, 10P, 5P, 7P) & đế DIP-14 đã sẵn sàng trên PCB",
    images: ["cad_views/step_03a_sensor_base_ready.png"],
    notes: [
      "Giắc J2 (GPS) & J3 (CAM) có cực tính VCC khác nhau — chú ý dán nhãn dây",
      "Ngắt toàn bộ nguồn trước khi cắm lần lượt từng module",
    ],
    durationFrames: 90,
  },
  {
    id: "3b",
    lab: "LAB 4 — SENSORS (1/4)",
    componentTag: "GY-BMP280 (Jump Header 1×6)",
    title: "Lắp đặt Cảm biến Áp suất & Nhiệt độ GY-BMP280",
    subtitle: "Cắm thẳng xuống jump header đen 6 chân (địa chỉ I2C 0x76)",
    images: animFrames("anim_02_bmp280", 8),
    notes: [
      "Thứ tự chân từ phải sang trái: VCC – GND – SCL – SDA – CSB – SDO",
      "Kiểm tra khớp hoàn toàn với ký hiệu silkscreen trên bo sensor1",
    ],
    durationFrames: 110,
  },
  {
    id: "3c",
    lab: "LAB 4 — SENSORS (2/4)",
    componentTag: "MPU6500 / MPU9250 (Jump Header 1×10)",
    title: "Lắp đặt Cảm biến Quán tính 6/9 trục MPU6500",
    subtitle: "Cắm thẳng xuống jump header đen 10 chân (địa chỉ I2C 0x68)",
    images: animFrames("anim_03_mpu6500", 8),
    notes: [
      "Đặt mặt module phẳng song song với mặt PCB",
      "Tránh làm lệch góc trục đo gia tốc và con quay hồi chuyển",
    ],
    durationFrames: 110,
  },
  {
    id: "3d",
    lab: "LAB 4 — SENSORS (3/4)",
    componentTag: "GY-271 HMC5883L (Jump Header 1×5)",
    title: "Lắp đặt Cảm biến La bàn Từ trường GY-271",
    subtitle: "Cắm thẳng xuống jump header đen 5 chân",
    images: animFrames("anim_04_gy271", 8),
    notes: [
      "Thứ tự chân: VCC – GND – SCL – SDA – DRDY từ phải sang trái",
      "Không đặt ốc thép nhiễm từ ngay sát cảm biến để tránh nhiễu",
    ],
    durationFrames: 110,
  },
  {
    id: "3e",
    lab: "LAB 4 — SENSORS (4/4)",
    componentTag: "IC 74HC4066N (Đế DIP-14 Socket)",
    title: "Lắp đặt IC Chuyển mạch UART 74HC4066N",
    subtitle: "Cắm vào đế DIP-14 Socket đen trên bo sensor1",
    images: animFrames("anim_05_74hc4066", 8),
    notes: [
      "Vết khuyết bán nguyệt / chấm chân 1 hướng lên phía TRÊN",
      "Dùng để chuyển mạch UART giữa J2 (GPS) và J3 (ESP32-CAM)",
    ],
    durationFrames: 100,
  },
  {
    id: "3f",
    lab: "LAB 4 — WIRING",
    componentTag: "Cáp 4P J2 (GPS 5V) & J3 (CAM 3.3V)",
    title: "Cắm tuần tự Cáp 4P GNSS L76X (J2) & ESP32-CAM (J3)",
    subtitle: "Dán nhãn phân biệt cổng trước khi cắm — không bao giờ cắm chéo J2 & J3",
    images: ["cad_views/step_03f_gps_cam_wires.png"],
    notes: [
      "J2 (GPS): Pin 4 = VCC 5V | J3 (CAM): Pin 1 = VCC 3.3V",
      "Hai module gắn chung Mặt Trước (+Y), ngàm hold_camera ẩn bên trong",
    ],
    durationFrames: 100,
  },
  {
    id: "4a",
    lab: "LAB 5 — COM / LORA",
    componentTag: "LoRa AS32 / E32-TTL-100 (Header 1×7 + SMA)",
    title: "Lắp đặt Module Thu phát LoRa & Anten SMA",
    subtitle: "Cắm xuống jump header đen 7+3 chân (S4) tại khung U6 trên bo sensor1",
    images: animFrames("anim_06_lora", 8),
    notes: [
      "Đúng chiều 7 chân: MD0, MD1, RXD, TXD, AUX, VCC, GND; SMA hướng ra -Y",
      "Vặn chặt Anten SMA trước khi cấp nguồn phát sóng RF (không dùng IPEX)",
    ],
    durationFrames: 110,
  },
  {
    id: "4b",
    lab: "LAB 5 — COMPLETE",
    componentTag: "Bo sensor1 Hoàn thiện",
    title: "Kiểm tra tổng thể Bo sensor1 (Cảm biến + 74HC4066N + LoRa SMA)",
    subtitle: "Sẵn sàng xếp tầng lên Bus J4 của bo EPS_v1.2 bằng spacer đồng 19.0 mm",
    images: ["cad_views/step_04b_sensor_complete.png"],
    notes: [
      "Quét I2C đủ 0x76, 0x68, 0x1E/0x0D; thử UART Mux D12/D14 & phát LoRa RF",
      "Đầu SMA nằm đồng trục lỗ Ø15 mm Mặt Sau (-Y) khi vào khung 1.2U",
    ],
    durationFrames: 90,
  },
  {
    id: "5a",
    lab: "LAB 6 — STRUCTURE",
    componentTag: "Khay pin giữa đáy–EPS + 3 Bo",
    title: "Lắp Khay đáy, Khay Pin treo giữa & 3 Tầng Bo",
    subtitle: "Treo khay pin cách đều mặt đáy và bo EPS (spacer 28.45 / 20.45 mm)",
    images: ["cad_views/step_05a_bottom_battery.png"],
    notes: [
      "Luồn dây giắc BAT lên bo EPS_v1.2 (vít 4 cạnh vàng đồng)",
      "Xếp chồng Bus 2×16: EPS → sensor1 (19.0 mm) → extra (17.0 mm)",
    ],
    durationFrames: 100,
  },
  {
    id: "5b",
    lab: "LAB 6 — STRUCTURE",
    componentTag: "4 Vách 1.2U (CAM/GPS +Y & SMA -Y)",
    title: "Lắp 4 Vách khung 1.2U & Cụm Ngoại vi",
    subtitle: "Mặt Trước (+Y): CAM + Flash + L76X | Mặt Sau (-Y): USB & lỗ SMA",
    images: ["cad_views/step_05b_chassis_walls.png"],
    notes: [
      "hold_camera giấu kín trong Mặt Trước (+Y); không dùng cáp IPEX",
      "Xuyên anten LoRa 170 mm qua lỗ Ø15 mm Mặt Sau (-Y) vào thẳng SMA",
    ],
    durationFrames: 100,
  },
  {
    id: "5c",
    lab: "LAB 6 — STRUCTURE",
    componentTag: "Nắp trên (+Z) + Chốt RBF ngoài vào (TRƯỚC)",
    title: "Đóng Nắp trên (+Z) & Cài Chốt RBF Trước khi gắn Solar",
    subtitle: "Cắm RDS, siết 8 vít vàng đồng vào trụ 31.57 mm & đẩy chốt RBF từ ngoài vào",
    images: ["cad_views/step_05c_top_rbf_exploded.png"],
    notes: [
      "Thực hiện TRƯỚC khi đóng mặt Solar (-X) để dễ thao tác dây RDS bên trong",
      "Đẩy chốt đỏ RBF từ ngoài vào (-Y → +Y) khóa nguồn an toàn",
    ],
    durationFrames: 100,
  },
  {
    id: "5d",
    lab: "LAB 6 — STRUCTURE",
    componentTag: "Solar Cell 110 × 80 mm (-X — SAU CÙNG)",
    title: "Luồn dây SOLAR & Gắn Tấm Pin Mặt Trời (-X) Sau cùng",
    subtitle: "Xuyên dây qua vách phải (-X) vào mặt dưới EPS & bắt 4 vít vàng đồng",
    images: ["cad_views/step_05d_solar_cell_attach.png"],
    notes: [
      "Cắm đúng cực dây Đỏ (+) / Đen (-) vào giắc SOLAR dưới bo EPS_v1.2",
      "Cố định tấm Solar Cell đồng tâm lên vách phải (-X) sau khi chốt RBF đã gài",
    ],
    durationFrames: 100,
  },
  {
    id: "5e",
    lab: "LAB 6 — COMPLETE",
    componentTag: "PTIT CubeSat 1.2U Hoàn chỉnh",
    title: "Hoàn thiện Vệ tinh PTIT CubeSat 1.2U",
    subtitle: "Sẵn sàng cho quy trình kiểm tra nghiệm thu tích hợp (AIT)",
    images: ["cad_views/step_05e_final_12u_complete.png"],
    notes: [
      "Rút chốt RBF, gạt POWER = ON để khởi động hệ thống",
      "Chạy bài kiểm tra tổng hợp Lab 6 System Check",
    ],
    durationFrames: 100,
  },
];

export const TOTAL_FRAMES = STEPS.reduce((sum, s) => sum + s.durationFrames, 0);

const StepSlide: React.FC<{ step: StepItem; index: number; total: number }> = ({
  step,
  index,
  total,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const fadeOut = interpolate(
    frame,
    [step.durationFrames - 10, step.durationFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const imgIdx =
    step.images.length > 1
      ? Math.min(
          step.images.length - 1,
          Math.floor((frame / Math.max(1, step.durationFrames - 20)) * step.images.length)
        )
      : 0;

  const currentImage = step.images[imgIdx];
  const progress = ((index + 1) / total) * 100;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0b1120",
        fontFamily: "Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        color: "#f8fafc",
        opacity: fadeOut,
      }}
    >
      {/* Top Header Bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 88,
          backgroundColor: "#0f172a",
          borderBottom: "2px solid #1e293b",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 48px",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <span
            style={{
              backgroundColor: "#0284c7",
              color: "#ffffff",
              padding: "6px 16px",
              borderRadius: 6,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            {step.lab}
          </span>
          <span style={{ fontSize: 24, fontWeight: 600, color: "#e2e8f0" }}>
            PTIT CubeSat 1.2U — Hướng dẫn Lắp ráp
          </span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 600, color: "#94a3b8" }}>
          Bước {index + 1} / {total}
        </div>
      </div>

      {/* Main Content Area */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 48,
          right: 48,
          bottom: 190,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#ffffff",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
        }}
      >
        <Img
          src={staticFile(currentImage)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />

        {/* Component Callout Badge */}
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 24,
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: "2px solid #f97316",
            color: "#ffffff",
            padding: "10px 20px",
            borderRadius: 10,
            fontSize: 22,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: 10,
            boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
          }}
        >
          <span style={{ color: "#f97316" }}>●</span>
          <span>{step.componentTag}</span>
        </div>
      </div>

      {/* Bottom Info Panel */}
      <div
        style={{
          position: "absolute",
          bottom: 16,
          left: 48,
          right: 48,
          height: 156,
          backgroundColor: "#0f172a",
          border: "1px solid #1e293b",
          borderRadius: 12,
          padding: "18px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transform: `translateY(${interpolate(enter, [0, 1], [20, 0])}px)`,
        }}
      >
        <div style={{ maxWidth: "52%" }}>
          <div style={{ fontSize: 30, fontWeight: 700, color: "#38bdf8" }}>
            {step.title}
          </div>
          <div style={{ fontSize: 20, color: "#cbd5e1", marginTop: 6 }}>
            {step.subtitle}
          </div>
        </div>
        <div
          style={{
            maxWidth: "45%",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {step.notes.map((n, i) => (
            <div
              key={i}
              style={{
                fontSize: 18,
                color: "#e2e8f0",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span style={{ color: "#38bdf8", fontWeight: 700 }}>▸</span>
              <span>{n}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 6,
          width: `${progress}%`,
          backgroundColor: "#38bdf8",
        }}
      />
    </AbsoluteFill>
  );
};

export const AssemblyVideo: React.FC = () => {
  let offset = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1120" }}>
      {STEPS.map((step, idx) => {
        const from = offset;
        offset += step.durationFrames;
        return (
          <Sequence
            key={step.id}
            from={from}
            durationInFrames={step.durationFrames}
          >
            <StepSlide step={step} index={idx} total={STEPS.length} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
