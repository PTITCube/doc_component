# Thư viện CAD 3D Tổng hợp — PTIT CubeSat 1.2U (`cad/`)

Thư mục này tổng hợp và phân loại toàn bộ các tệp CAD 3D (`.step`) của hệ thống **PTIT CubeSat 1.2U** thành 3 nhóm chính:

1. **`01_structure/`** — Các chi tiết kết cấu khung 1.2U tách rời (`parts/`) và các tệp lắp ghép tích hợp tổng thể (`assemblies/`).
2. **`02_pcb_3d/`** — Các tệp CAD 3D của 3 bo mạch PCB hoàn chỉnh (`eps.step`, `sensor.step`, `extra.step`) và 3 tấm PCB trống (`bare_pcb/`).
3. **`03_pcb_components/`** — Toàn bộ 27 tệp CAD 3D linh kiện điện tử riêng lẻ được trích xuất từ 3 bo mạch (đã đưa về gốc tọa độ `(0,0,0)` để tiện tái sử dụng trong KiCad / FreeCAD / SolidWorks), chia theo từng bo `eps/`, `sensor/`, `extra/`.

---
## 1A. Tổ hợp Tích hợp Tổng thể (`01_structure/assemblies/`)

| STT | Tệp CAD (`.step`) | Kích thước bao (X×Y×Z) | Dung lượng | Mô tả |
|---:|---|---|---:|---|
| 1 | `assembly-Assembly_1,2U.step` | `124.0 × 124.0 × 150.0 mm` | 8.31 MB | Khung cơ khí CubeSat 1.2U gốc (chưa có Solar Cell 110×80) |
| 2 | `assembly-Assembly_1,2U_with_solar_110x80.step` | `126.0 × 124.0 × 150.0 mm` | 3.89 MB | Khung cơ khí CubeSat 1.2U hoàn chỉnh đã gắn Solar Cell 110×80 mm (+X) |
| 3 | `all.step.zip` *(giải nén → `all.step`)* | `80.0 × 80.0 × ~57 mm (+ anten)` | 37.90 MB *(298.74 MB gốc)* | Tổ hợp tích hợp cụm 3 bo mạch xếp chồng (EPS + Sensor + Extra) — nén `.zip` để phù hợp giới hạn 100 MB của GitHub |
| 4 | `all-Assembly.step.zip` *(giải nén → `all-Assembly.step`)* | `124.0 × 124.0 × 150.0 mm` | 65.77 MB *(538.46 MB gốc)* | Tổ hợp tích hợp toàn bộ vệ tinh PTIT CubeSat 1.2U (Khung + 3 bo mạch) — nén `.zip` để phù hợp giới hạn 100 MB của GitHub |

## 1B. Chi tiết Khung Kết cấu 1.2U tách rời (`01_structure/parts/`)

| STT | Tệp CAD (`.step`) | Kích thước bao (X×Y×Z) | Dung lượng | Mô tả |
|---:|---|---|---:|---|
| 1 | `bottom.step` | `124.0 × 124.0 × 13.3 mm` | 319.1 KB | Mặt đáy -Z (4 gối đỡ bo mạch & ngàm giữ ray) |
| 2 | `top.step` | `124.0 × 124.0 × 16.2 mm` | 807.0 KB | Nắp trên +Z (có khe cài chốt an toàn RBF) |
| 3 | `front.step` | `124.0 × 20.3 × 150.0 mm` | 143.8 KB | Khung đứng mặt trước -Y (cửa sổ thao tác USB/công tắc) |
| 4 | `rear_nothing.step` | `124.0 × 20.3 × 150.0 mm` | 675.4 KB | Khung đứng mặt sau +Y (cửa sổ Camera) |
| 5 | `left.step` | `2.3 × 110.0 × 124.0 mm` | 638.3 KB | Vách hông mặt trái -X |
| 6 | `right_panel.step` | `2.0 × 110.0 × 124.0 mm` | 374.0 KB | Vách hông mặt phải +X (đỡ Solar Cell) |
| 7 | `battery.step` | `80.5 × 79.5 × 11.0 mm` | 133.3 KB | Khay chứa pin Li-ion lắp dưới mặt đáy |
| 8 | `hold_camera.step` | `16.0 × 10.0 × 72.5 mm` | 91.9 KB | Giá đỡ cố định module Camera tại mặt sau +Y |
| 9 | `Body_RBF_pin.step` | `10.3 × 24.2 × 4.0 mm` | 59.3 KB | Chốt an toàn trước khi bay RBF (Remove-Before-Flight Pin) |
| 10 | `solar_panels_base_89x92.step` | `1.5 × 89.0 × 92.0 mm` | 89.8 KB | Tấm đế gắn mặt phải +X gốc (89×92 mm) |
| 11 | `solar_cell_110x80.step` | `2.9 × 80.0 × 110.0 mm` | 633.9 KB | Tấm quang điện Solar Cell 110×80×2.5 mm (18 cell) |
| 12 | `solar_cell_complete.step` | `4.0 × 89.0 × 110.0 mm` | 732.5 KB | Cụm tấm Solar Cell hoàn chỉnh (+X: Solar Cell 110×80 đè lên đế 89×92) |

## 2A. Bo mạch PCB 3D Hoàn chỉnh (`02_pcb_3d/`)

| STT | Tệp CAD (`.step`) | Kích thước bao (X×Y×Z) | Dung lượng | Mô tả |
|---:|---|---|---:|---|
| 1 | `eps.step` | `80.0 × 80.0 × 22.4 mm` | 30.46 MB | Bo nguồn & máy tính trung tâm EPS_v1.2 (3D đầy đủ linh kiện) |
| 2 | `sensor.step` | `80.0 × 80.0 mm (+ anten)` | 21.68 MB | Bo cảm biến & truyền thông sensor1 (3D đầy đủ linh kiện + anten LoRa) |
| 3 | `extra.step` | `80.0 × 80.0 × 22.4 mm` | 11.64 MB | Bo mở rộng người dùng extra_board_v1.1 (3D đầy đủ header) |

## 2B. Tấm Mạch PCB Trống (`02_pcb_3d/bare_pcb/`)

| STT | Tệp CAD (`.step`) | Kích thước bao (X×Y×Z) | Dung lượng | Mô tả |
|---:|---|---|---:|---|
| 1 | `EPS_v1.2_PCB.step` | `80.0 × 80.0 × 1.5 mm` | 189.2 KB | Tấm PCB trống của eps.step |
| 2 | `sensor1_PCB.step` | `80.0 × 80.0 × 1.5 mm` | 137.1 KB | Tấm PCB trống của sensor.step |
| 3 | `extra_board_v1.1_PCB.step` | `80.0 × 80.0 × 1.5 mm` | 435.7 KB | Tấm PCB trống của extra.step |

## 3A. Linh kiện 3D Bo nguồn EPS (`03_pcb_components/eps/`)

| STT | Tệp CAD (`.step`) | Kích thước bao (X×Y×Z) | Dung lượng | Mô tả |
|---:|---|---|---:|---|
| 1 | `U1_ESP32_DevKit_V1.step` | `28.6 × 51.4 × 12.7 mm` | 5.82 MB | U1 — Vi điều khiển ESP32-DevKit-M1 (30 chân) (gốc: DEVKIT_V1_ESP32-WROOM-32, SL trên bo: 1) |
| 2 | `D4_TP4056_Charging_Module_Type_C.step` | `17.4 × 29.3 × 4.1 mm` | 8.18 MB | D4 — Module sạc Li-ion TP4056 Type-C (gốc: TP4056_Charging_Module_Type_C, SL trên bo: 1) |
| 3 | `U3_CKCS_BS01_MT3608_Boost_Converter.step` | `22.2 × 11.2 × 3.9 mm` | 1.32 MB | U3 — Module tăng áp 5V CKCS BS01 (gốc: CKCS BS01 MT-3608 Boost Converter, SL trên bo: 1) |
| 4 | `U2_DSN_Mini360_Buck_Converter.step` | `11.1 × 17.3 × 4.2 mm` | 1.94 MB | U2 — Module hạ áp 3.3V DSN-Mini-360 (gốc: DSN-MINI-361, SL trên bo: 1) |
| 5 | `U7_MAX17048_Fuel_Gauge.step` | `25.4 × 20.3 × 6.4 mm` | 706.0 KB | U7 — Module đo dung lượng pin MAX17048 (gốc: 5580 MAX17048, SL trên bo: 1) |
| 6 | `J1_USB_Type_C_USB4125.step` | `8.9 × 6.9 × 4.5 mm` | 889.1 KB | J1 — Cổng sạc USB Type-C (USB4125-GF-A) (gốc: USB4125-GF-A_REVA2, SL trên bo: 1) |
| 7 | `P1_MicroSD_Socket_ST-TF-003A.step` | `16.1 × 15.0 × 2.7 mm` | 2.03 MB | P1 — Khe thẻ nhớ MicroSD (ST-TF-003A) (gốc: ST-TF-003A015, SL trên bo: 1) |
| 8 | `U4_U8_Slide_Switch_SS-12D00G3.step` | `8.6 × 3.8 × 11.2 mm` | 42.3 KB | U4, U8 — Công tắc trượt SPDT (SS-12D00G3) (gốc: Vertical slide switch SS-12D00G3 High Knob 3mm SPDT v001, SL trên bo: 2) |
| 9 | `U5_MOSFET_AO3401.step` | `2.8 × 2.9 × 1.3 mm` | 64.1 KB | U5 — P-MOSFET AO3401 (SOT-23) (gốc: AO3401--3DModel-STEP-510211, SL trên bo: 1) |
| 10 | `U6_Optocoupler_PC817X3NIP1B.step` | `4.6 × 9.6 × 4.2 mm` | 58.4 KB | U6 — Optocoupler cách ly PC817X3NIP1B (gốc: PC817X3NIP1B, SL trên bo: 1) |
| 11 | `D3_Diode_SS14_SMA.step` | `5.0 × 2.7 × 2.2 mm` | 57.1 KB | D3 — Diode Schottky SS14 (SMA) (gốc: D_SMA001, SL trên bo: 1) |
| 12 | `BAT_RDS_SOLAR_JST_2pin_SM02B-GHS-TB.step` | `5.8 × 4.9 × 4.3 mm` | 286.7 KB | BAT1, RDS1, SOLAR1 — Giắc JST-GH 2P 1.25mm (gốc: SM02B-GHS-TB001, SL trên bo: 3) |
| 13 | `J4_Header_2x16_Stacking.step` | `4.8 × 40.6 × 22.4 mm` | 3.50 MB | J4 — Header Bus xếp chồng 2×16 chân dài (gốc: header-Assembly, SL trên bo: 1) |
| 14 | `R_1206_RC1206JR.step` | `3.1 × 1.6 × 0.7 mm` | 52.3 KB | R3–R6, R8, R11 — Điện trở dán SMD 1206 (gốc: RC1206JR-0713RL, SL trên bo: 6) |
| 15 | `R_0603_RC0603JR.step` | `1.6 × 0.8 × 0.6 mm` | 51.1 KB | R9, R10, R12 — Điện trở dán SMD 0603 (gốc: RC0603JR-070RL005, SL trên bo: 3) |
| 16 | `C1_1206_C1206C105K.step` | `1.8 × 3.2 × 1.6 mm` | 54.8 KB | C1 — Tụ gốm dán SMD 1206 (0.1µF) (gốc: C1206C105K5RACTU, SL trên bo: 1) |
| 17 | `C2_0603_CC0603KR.step` | `0.9 × 1.6 × 0.8 mm` | 55.5 KB | C2 — Tụ gốm dán SMD 0603 (gốc: CC0603KRX7R9BB104, SL trên bo: 1) |

## 3B. Linh kiện 3D Bo cảm biến Sensor (`03_pcb_components/sensor/`)

| STT | Tệp CAD (`.step`) | Kích thước bao (X×Y×Z) | Dung lượng | Mô tả |
|---:|---|---|---:|---|
| 1 | `U1_GY-BMP280_Barometer.step` | `15.2 × 11.4 × 12.1 mm` | 1.93 MB | U1 — Cảm biến áp suất & nhiệt độ GY-BMP280 (gốc: Bme280 PCB063, SL trên bo: 1) |
| 2 | `U2_MPU6500_MPU9250_IMU.step` | `15.6 × 26.2 × 11.7 mm` | 9.92 MB | U2 — Cảm biến quán tính IMU MPU6500/MPU9250 (gốc: MPU_9250, SL trên bo: 1) |
| 3 | `U3_GY-271_HMC5883L_Compass.step` | `14.5 × 13.5 × 2.9 mm` | 314.6 KB | U3 — La bàn từ trường 3 trục GY-271 HMC5883L (gốc: GY-271 HMC5883L Triple 3 Axis Digital Compass, SL trên bo: 1) |
| 4 | `U6_LoRa_E32-TTL-100_AS32_Module.step` | `140.2 × 77.0 × 74.3 mm` | 299.6 KB | U6 — Module LoRa AS32 / E32-TTL-100 + anten SMA (gốc: E32-TTL-100 module001, SL trên bo: 1) |
| 5 | `U8_74HC4066N_DIP14.step` | `8.1 × 19.5 × 6.9 mm` | 230.4 KB | U8 — IC chuyển mạch tương tự 74HC4066N (DIP-14) (gốc: SOT27-1_NXP, SL trên bo: 1) |
| 6 | `J2_J3_JST_4pin_BM04B-GHS-TBT.step` | `8.2 × 5.0 × 4.2 mm` | 499.2 KB | J2 (GPS), J3 (CAM) — Giắc JST-GH 4P 1.25mm (gốc: BM04B-GHS-TBT_LF__SN__N_, SL trên bo: 2) |
| 7 | `J1_Header_2x16_Stacking.step` | `4.8 × 40.6 × 22.4 mm` | 3.50 MB | J1 — Header Bus xếp chồng 2×16 chân dài (gốc: header-Assembly, SL trên bo: 1) |

## 3C. Linh kiện 3D Bo mở rộng Extra (`03_pcb_components/extra/`)

| STT | Tệp CAD (`.step`) | Kích thước bao (X×Y×Z) | Dung lượng | Mô tả |
|---:|---|---|---:|---|
| 1 | `J1_Header_2x16_Stacking.step` | `4.8 × 40.6 × 22.4 mm` | 3.50 MB | J1 — Header Bus xếp chồng 2×16 chân dài (gốc: header-Assembly, SL trên bo: 1) |
| 2 | `J2_J8_Header_2x16_Female.step` | `5.0 × 39.8 × 12.0 mm` | 482.1 KB | J2–J8 — Header cái 2×16 (Breakout & Breadboard) (gốc: header2x16-Assembly, SL trên bo: 7) |
| 3 | `D1_Header_1x16_Female.step` | `2.5 × 39.8 × 12.0 mm` | 464.6 KB | D1 — Header cái 1×16 (Thanh mass GND) (gốc: 1x16, SL trên bo: 1) |
