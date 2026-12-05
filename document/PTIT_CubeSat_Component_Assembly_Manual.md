# TÀI LIỆU HƯỚNG DẪN LẮP RÁP LINH KIỆN VÀ TÍCH HỢP VỆ TINH PTIT CUBESAT 1.2U

**Phiên bản tài liệu:** 2.0 (Lắp cắm không hàn qua hệ thống **Jump cái** trên các tầng PCB dưới + Định hướng Video theo **6 bài Lab**)  
**Hệ thống áp dụng:** PTIT CubeSat 1.2U (Bo nguồn & OBC `EPS_v1.2`, Bo cảm biến & truyền thông `sensor1`, Bo mở rộng `extra_board_v1.1`, Khung cơ khí 1.2U + Tấm Solar Cell `110 × 80 mm`)  
**Nguồn thiết kế kỹ thuật:** Thư mục `cad/` (`01_structure/`, `02_pcb_3d/`, `03_pcb_components/`), `file/` và `pcb/` (`EPS_v1.2`, `sensor1`, `extra_board_v1.1`)  
**Kho hình ảnh minh họa:** Toàn bộ 16 hình ảnh trong tài liệu được tổng hợp tại thư mục `../fig/` (`fig_01_*.png` đến `fig_16_*.png`).

---

## Mục lục

1. [Tổng quan Hệ thống & Kiến trúc PTIT CubeSat 1.2U](#1-tổng-quan-hệ-thống--kiến-trúc-ptit-cubesat-12u)
2. [Chuẩn bị Kit, Hệ thống Jump cái trên các Tầng PCB dưới & An toàn ESD](#2-chuẩn-bị-kit-hệ-thống-jump-cái-trên-các-tầng-pcb-dưới--an-toàn-esd)
3. [Lab 1 & Lab 2 — Lắp cắm & Đo kiểm Bo Nguồn & OBC (`EPS_v1.2`)](#3-lab-1--lab-2--lắp-cắm--đo-kiểm-bo-nguồn--obc-eps_v12)
4. [Lab 3 & Lab 4 — Lắp cắm Bo Cảm biến & Truyền thông (`sensor1`)](#4-lab-3--lab-4--lắp-cắm-bo-cảm-biến--truyền-thông-sensor1)
5. [Lab 5 — Sử dụng Bo Mở rộng (`extra_board_v1.1`) & Bus hệ thống `2×16`](#5-lab-5--sử-dụng-bo-mở-rộng-extra_board_v11--bus-hệ-thống-216)
6. [Lab 6 — Xếp chồng Cụm Bo mạch & Lắp ráp Kết cấu Cơ khí CubeSat 1.2U](#6-lab-6--xếp-chồng-cụm-bo-mạch--lắp-ráp-kết-cấu-cơ-khí-cubesat-12u)
7. [Kiểm tra Nghiệm thu Tích hợp (AIT — Assembly, Integration & Test)](#7-kiểm-tra-nghiệm-thu-tích-hợp-ait--assembly-integration--test)
8. [Định hướng Làm Video Hướng dẫn theo Hệ thống 6 Bài Lab (Lab-to-Component Mapping)](#8-định-hướng-làm-video-hướng-dẫn-theo-hệ-thống-6-bài-lab-lab-to-component-mapping)

---

## 1. Tổng quan Hệ thống & Kiến trúc PTIT CubeSat 1.2U

Hệ thống vệ tinh giáo dục và thực hành **PTIT CubeSat 1.2U** được thiết kế theo triết lý **lắp cắm mô-đun không hàn (Plug-and-Play)** tương tự bộ huấn luyện HEPTA-SAT: toàn bộ linh kiện dán SMD, cổng USB-C, khe thẻ nhớ MicroSD, công tắc gạt, giắc JST và các hàng **Jump cái (Female Headers) / Đế IC** đều đã được gia công hàn sẵn trên mạch in. Học viên và kỹ sư thực hiện lắp ráp từng phân hệ thông qua thao tác **cắm module lên Jump cái**, **cắm dây cáp kết nối**, **xếp chồng 3 tầng bo** và **lắp ghép khung cơ khí 1.2U**.

![Hình 1: Tổng quan kết cấu vệ tinh PTIT CubeSat 1.2U và hệ trục tọa độ](../fig/fig_01_system_overview_axes.png)
*Hình 1: Mô hình 3D tổng thể PTIT CubeSat 1.2U (`124 × 124 × 150 mm`), hệ trục tọa độ thân vệ tinh (`+X`, `+Y`, `+Z`) và thông số thiết kế cơ bản.*

### 1.1. Quy ước Hệ trục Tọa độ & Bố trí Các mặt

| Mặt vệ tinh | Trục tọa độ | Chi tiết cơ khí tương ứng (`cad/01_structure/`) | Chức năng lắp đặt chính |
|---|---|---|---|
| **Mặt trên (Top)** | `+Z` | `top` (`124×124×16.2 mm`) + `Body_RBF_pin` (`10.3×24.2×4.0 mm`) | Khe cài chốt an toàn trước khi bay **RBF**, cửa sổ thông thoáng cho GPS / anten |
| **Mặt đáy (Bottom)** | `-Z` | `bottom` (`124×124×13.3 mm`) + `battery` (`80.5×79.5×11.0 mm`) | 4 gối đỡ cụm 3 bo mạch (`±35.5 mm`) và khay chứa khối pin Li-ion bên dưới |
| **Mặt trước (Front)** | `-Y` | `front` (`124×20.3×150.0 mm`) | Cửa sổ mở bảo trì: tiếp cận cổng USB Type-C, công tắc `POWER` / `SOURCE` trên bo EPS |
| **Mặt sau (Rear)** | `+Y` | `rear_nothing` (`124×20.3×150.0 mm`) + `hold_camera` (`16×10×72.5 mm`) | Cửa sổ quang học và giá đỡ cố định module Camera (`hold_camera`) |
| **Mặt phải (Right)** | `+X` | `right_panel` (`2.0×110×124 mm`) + `solar_cell_110x80` (`110×80 mm`) | Lắp tấm Solar Cell (`110 × 80 mm`) nối dây vào giắc `SOLAR1` |
| **Mặt trái (Left)** | `-X` | `left` (`2.3×110×124 mm`) | Vách hông gia cường kết cấu bên trái |

### 1.2. Bản vẽ Phân rã Toàn bộ Hệ thống (Exploded Assembly View)

![Hình 2: Bản vẽ phân rã toàn bộ hệ thống PTIT CubeSat 1.2U](../fig/fig_02_system_exploded_view.png)
*Hình 2: Bản vẽ phân rã 3D toàn bộ 10 chi tiết cơ khí (gồm tấm Solar Cell `110×80 mm`) và cụm 3 tầng bo mạch (`EPS_v1.2` → `sensor1` → `extra_board_v1.1`).*

### 1.3. Kiến trúc 3 Tầng Bo mạch Chuẩn hóa (`80 × 80 mm`)

1. **Tầng 1 (Dưới cùng) — Bo `EPS_v1.2` (OBC & Electrical Power System):** Tích hợp sẵn mạch bảo vệ/đóng cắt SMD, USB-C, khe MicroSD, công tắc, giắc JST và **6 cụm Jump cái** để cắm `ESP32`, `TP4056`, `CKCS BS01`, `Mini360`, `MAX17048` và ghép dọc qua `Bus 2×16 (J4)`.
2. **Tầng 2 (Giữa) — Bo `sensor1` (Sensor & Communication Board):** Tích hợp sẵn giắc `J2 (GPS)`, `J3 (CAM)`, **5 dãy Jump cái**, **1 đế IC DIP-14** và **Jump cái Bus `2×16 (J1)`** để cắm `GY-BMP280`, `MPU6500`, `GY-271`, `LoRa AS32/E32` và `74HC4066N`.
3. **Tầng 3 (Trên cùng) — Bo `extra_board_v1.1` (User Mission Board):** Hàn sẵn toàn bộ dãy Jump cái dạng breadboard (`a–h`), thanh breakout `J2`, thanh `GND (D1)` và thanh nguồn `+/- (J7, J8)` để cắm thử nghiệm tải nhiệm vụ mới bằng dây jump.

---

## 2. Chuẩn bị Kit, Hệ thống Jump cái trên các Tầng PCB dưới & An toàn ESD

### 2.1. Hệ thống Jump cái (Female Headers) & Đế cắm trên 2 Tầng PCB dưới

Để loại bỏ hoàn toàn thao tác hàn khi học viên lắp ráp và giúp tháo/lắp kiểm tra từng module dễ dàng trong quá trình thực hành Lab, hai tầng bo mạch phía dưới (`EPS_v1.2` và `sensor1`) được bổ sung và hàn sẵn đầy đủ các dãy **Jump cái bước `2.54 mm`** và **Đế IC** như sơ đồ Hình 4:

![Hình 4: Sơ đồ bố trí Jump cái và Đế cắm trên 2 tầng PCB dưới (EPS_v1.2 & sensor1)](../fig/fig_04_lower_pcb_female_headers.png)
*Hình 4: Bản đồ đầy đủ các cụm Jump cái (`E1–E6` trên tầng 1 `EPS_v1.2`, `S1–S6` trên tầng 2 `sensor1`) và bảng quy cách tương ứng từng bài Lab.*

#### Bảng tổng hợp Jump cái bổ sung cho các tầng PCB dưới

| Tầng PCB | Mã vị trí | Quy cách Jump cái / Đế cắm (`2.54 mm`) | SL | Module cắm tương ứng | Bài Lab |
|---|---|---|---:|---|---|
| **Tầng 1 (`EPS_v1.2`)** | `E1` | **Jump cái `1×15`** (Female Header) | 2 | Vi điều khiển `U1 (ESP32-DevKit-M1)` | Lab 1 |
| **Tầng 1 (`EPS_v1.2`)** | `E2` | **Jump cái 6 chân** (`2×(1×2) + 2×(1×1)`) | 1 bộ | Module sạc Li-ion `D4 (TP4056)` | Lab 2 |
| **Tầng 1 (`EPS_v1.2`)** | `E3` | **Jump cái `1×2`** (Female Header) | 2 | Module tăng áp 5V `U3 (CKCS BS01)` | Lab 2 |
| **Tầng 1 (`EPS_v1.2`)** | `E4` | **Jump cái `1×2`** (Female Header) | 2 | Module hạ áp 3.3V `U2 (Mini360)` | Lab 2 |
| **Tầng 1 (`EPS_v1.2`)** | `E5` | **Jump cái `1×6` + Jump cái `1×2`** | 1 bộ | Module đo dung lượng pin `U7 (MAX17048)` | Lab 2 |
| **Tầng 1 (`EPS_v1.2`)** | `E6 (J4)` | **Jump cái xếp chồng chân dài `2×16`** | 1 | Bus hệ thống 32 chân nối lên `sensor1` | Lab 3 |
| **Tầng 2 (`sensor1`)** | `S1` | **Jump cái `1×6`** (Female Header) | 1 | Cảm biến áp suất `U1 (GY-BMP280)` | Lab 3 |
| **Tầng 2 (`sensor1`)** | `S2` | **Jump cái `1×10`** (Female Header) | 1 | Cảm biến quán tính `U2 (MPU6500/9250)` | Lab 3 |
| **Tầng 2 (`sensor1`)** | `S3` | **Jump cái `1×5`** (Female Header) | 1 | La bàn từ trường 3 trục `U3 (GY-271)` | Lab 3 |
| **Tầng 2 (`sensor1`)** | `S4` | **Jump cái `1×7` + Jump cái `1×3`** | 1 bộ | Module LoRa `U6 (AS32 / E32-TTL-100)` | Lab 4 |
| **Tầng 2 (`sensor1`)** | `S5` | **Đế IC `DIP-14`** (IC Socket 14 chân) | 1 | IC ghép kênh UART `U8 (74HC4066N)` | Lab 4 |
| **Tầng 2 (`sensor1`)** | `S6 (J1)` | **Jump cái xếp chồng chân dài `2×16`** | 1 | Bus 32 chân nối xuống `EPS` & lên `Extra` | Lab 3 & 5 |

> **GHI CHÚ VỀ CÁC LINH KIỆN ĐÃ GIA CÔNG SẴN (KHÔNG CẦN HÀN):**
> Toàn bộ linh kiện dán SMD (`R3–R12`, `C1–C2`, diode `D3 SS14`, MOSFET `U5 AO3401`, optocoupler `U6 PC817`), cổng `USB Type-C (J1)`, khe thẻ nhớ `MicroSD (P1)`, 2 công tắc trượt (`U4`, `U8`), các giắc `JST-GH` (`BAT1`, `RDS1`, `SOLAR1`, `J2`, `J3`) và toàn bộ các dãy **Jump cái** trên cả 3 bo mạch đã được hàn hoàn thiện trước khi bàn giao kit thực hành.

### 2.2. Dụng cụ lắp ráp & kiểm tra cần thiết (Không dùng mỏ hàn)

| Nhóm dụng cụ | Chi tiết | Mục đích sử dụng |
|---|---|---|
| **Đo kiểm điện** | Đồng hồ vạn năng (DMM), nguồn thử DC `5.0V` (hoặc cáp USB-C), bộ dây jump cắm test đực-đực / đực-cái | Chỉnh áp `3.30V` cho `Mini360`, đo kiểm điện áp trên Jump cái Bus `J4`, thử mạch mở rộng trên `extra_board` |
| **Lắp ráp cơ khí** | Tua-vít lục giác / chữ thập cỡ `M3` & `M2`, tua-vít nhỏ 2 cạnh (chỉnh biến trở `Mini360`), cờ-lê nhỏ giữ trụ lục giác | Siết trụ Spacer M3, lắp 6 mặt khung 1.2U, giá `hold_camera` & tấm `Solar Cell` |
| **Vật tư cơ khí** | 8× Trụ đồng Spacer M3 đực-cái (`L ≈ 16.5 mm`), 4× Trụ M3 cố định đáy (`L ≈ 10 mm`), bộ ốc vít & đai ốc M3 | Liên kết 3 tầng bo mạch và cố định toàn bộ kết cấu cơ khí |

### 2.3. Nguyên tắc An toàn Bắt buộc

> **CẢNH BÁO AN TOÀN ĐIỆN & TĨNH ĐIỆN (ESD):**
> - Xả tĩnh điện tay trước khi cầm `ESP32`, các cảm biến I2C (`BMP280`, `MPU6500`, `GY-271`), `MAX17048` và IC `74HC4066N`.
> - **Luôn gạt công tắc `U4 (POWER) = OFF` và ngắt nguồn USB/Pin trước khi cắm hoặc rút bất kỳ module nào ra khỏi Jump cái.**
> - **Bắt buộc kiểm tra/chỉnh điện áp đầu ra của `Mini360 (U2)` về đúng `3.30V ± 0.05V` TRƯỚC KHI CẮM lên bo `EPS_v1.2`** — điện áp vượt `3.6V` sẽ làm cháy cảm biến 3.3V và Camera!
> - **Vặn chặt anten SMA vào module LoRa `U6` trước khi cấp nguồn phát RF.**

---

## 3. Lab 1 & Lab 2 — Lắp cắm & Đo kiểm Bo Nguồn & OBC (`EPS_v1.2`)

![Hình 3: Tổng quan Bo mạch EPS_v1.2](../fig/fig_03_eps_pcb_overview.png)
*Hình 3: Tổng quan mặt trên, mặt dưới và mô hình 3D bo `EPS_v1.2` (`80 × 80 mm`) với các vị trí cắm module lên Jump cái.*

### 3.1. Danh mục Linh kiện Thao tác Lắp cắm trên Bo `EPS_v1.2` (Không bao gồm SMD hàn sẵn)

| STT | Ký hiệu | Tên Module / Linh kiện cắm lắp | Vị trí Jump cái / Cổng | SL | Bài Lab |
|---:|---|---|---|---:|---|
| 1 | `U1` | Vi điều khiển `ESP32-DevKit-M1` (30 chân) | `E1` — 2× Jump cái `1×15` | 1 | Lab 1 |
| 2 | `MicroSD` | Thẻ nhớ MicroSD (định dạng FAT32) | Khe `P1` (mặt dưới, hàn sẵn) | 1 | Lab 1 |
| 3 | `D4` | Module sạc Li-ion `TP4056 Type-C` (6 chân đực) | `E2` — Jump cái 6 chân | 1 | Lab 2 |
| 4 | `U3` | Module tăng áp 5V `CKCS BS01` (4 chân đực) | `E3` — 2× Jump cái `1×2` | 1 | Lab 2 |
| 5 | `U2` | Module hạ áp 3.3V `DSN-Mini-360` (4 chân đực) | `E4` — 2× Jump cái `1×2` | 1 | Lab 2 |
| 6 | `U7` | Module đo dung lượng pin `MAX17048` (6+2 chân) | `E5` — Jump cái `1×6` + `1×2` | 1 | Lab 2 |
| 7 | `BAT1 / RDS1 / SOLAR1` | Cáp Pin Li-ion 1S, Công tắc tách RDS, Cáp Solar | Giắc `JST-GH 2P` (hàn sẵn) | 3 | Lab 2 & 6 |

---

### 3.2. Lab 1 — Cắm Vi điều khiển `ESP32`, Thẻ nhớ `MicroSD` & Kết nối Dây nguồn

![Hình 6: Cắm ESP32, thẻ MicroSD, dây JST và thao tác công tắc trên Bo EPS_v1.2](../fig/fig_06_eps_mcu_switches_connectors.png)
*Hình 6: Vị trí cắm `U1 (ESP32)` lên 2 hàng Jump cái `1×15`, gạt công tắc `U4/U8`, cắm cáp `BAT1/RDS1/SOLAR1` và thanh Jump cái Bus `J4`.*

1. **Cắm thẻ nhớ `MicroSD`:** Lật mặt dưới bo `EPS_v1.2`, đẩy nhẹ thẻ nhớ MicroSD (đã format `FAT32`) vào khe `P1` cho tới khi khớp lẫy giữ (nên cắm sẵn trước khi lắp bo vào khung cơ khí).
2. **Cắm Vi điều khiển `U1 (ESP32-DevKit-M1)`:**
   - Gạt công tắc `U4 (POWER) = OFF`.
   - Căn thẳng cả 2 hàng 15 chân của `ESP32` vào 2 hàng Jump cái `E1 (1×15)` trên bo EPS.
   - **Kiểm tra đúng chiều:** cổng Micro-USB và cặp chân `3V3 / VIN` hướng **lên cạnh TRÊN** của PCB; cặp chân `D23 / EN` nằm ở phía **DƯỚI**.
   - Ấn đều tay hai đầu cho 30 chân cắm khít vào Jump cái, không để cong/lệch chân ra ngoài.
3. **Thao tác công tắc (đã hàn sẵn):**
   - `U4 (POWER)`: Gạt **TRÁI = OFF** (ngắt nguồn), Gạt **PHẢI = ON** (cấp nguồn vào `RDS1 → Boost 5V`).
   - `U8 (SOURCE)`: Gạt **TRÁI = WIRE** (sạc từ cổng USB-C `J1`), Gạt **PHẢI = SOLAR** (sạc từ tấm Solar Cell cắm tại `SOLAR1`).

---

### 3.3. Lab 2 — Hiệu chỉnh & Cắm 4 Module Nguồn lên Jump cái (`TP4056`, `CKCS BS01`, `Mini360`, `MAX17048`)

![Hình 5: Cắm 4 Module Nguồn lên Jump cái trên Bo EPS_v1.2](../fig/fig_05_eps_power_modules.png)
*Hình 5: Định vị 4 cụm Jump cái nguồn trên `EPS_v1.2`, mô hình 3D từng module và bảng thông số cắm lắp.*

1. **Hiệu chỉnh trước Module Hạ áp `U2 (Mini360)` (BẮT BUỘC TRƯỚC KHI CẮM):**
   - Cấp nguồn thử `5.0V` vào 2 chân `IN+ / IN-` của `Mini360` rời trên bàn bằng dây jump.
   - Đặt đồng hồ vạn năng (thang `DCV`) đo `OUT+ / OUT-`, dùng tua-vít nhỏ xoay nhẹ chiết áp trên `Mini360` cho đến khi đạt đúng **`3.30V ± 0.05V`**.
   - Ngắt nguồn thử, cắm `U2` vào cụm Jump cái `E4` theo đúng **chiều mũi tên `VIN → VOUT`** in trên mạch.
2. **Cắm Module Sạc `D4 (TP4056)`:** Căn đầu cổng USB của module hướng **lên trên** (về phía cổng `J1`), ấn khít 6 chân (`5V+`, `GND-`, `OUT-`, `B-`, `B+`, `OUT+`) vào cụm Jump cái `E2`.
3. **Cắm Module Tăng áp `U3 (CKCS BS01)`:** Căn đúng chiều `VIN`, `GND`, `VOUT`, `GND` theo ký hiệu silkscreen `Boost Converter`, ấn khít vào 2 dãy Jump cái `E3 (1×2)`.
4. **Cắm Module Giám sát Pin `U7 (MAX17048)`:** Căn đồng thời hàng 6 chân I2C (`VCC, GND, SCL, SDA, INT, QSTART`) và 2 chân `BAT+ / BAT-` vào cụm Jump cái `E5`, ấn phẳng xuống mặt bo.

---

### 3.4. Lab 2 (Kiểm tra) — Đo kiểm Điện áp 6 Bước trên Jump cái Bus `J4`

![Hình 7: Sơ đồ khối nguồn và quy trình đo kiểm điện áp trên Jump cái Bus J4](../fig/fig_07_eps_power_check_diagram.png)
*Hình 7: Sơ đồ khối phân phối nguồn `EPS_v1.2`, vị trí cắm que đo trên Jump cái `J4` và bảng kiểm tra 6 bước.*

Thực hiện lần lượt **6 bước kiểm tra** trước khi xếp chồng bo `sensor1`:
1. **Đo nguội (chưa cấp nguồn):** Đo điện trở giữa `VIN ↔ GND`, `3V3 ↔ GND`, `3V3_source ↔ GND` trên Jump cái `J4` phải `> 10 kΩ` (xác nhận không cắm ngược module gây ngắn mạch).
2. **Kiểm tra sạc USB:** Gạt `U4 = OFF`, `U8 = WIRE`, cắm cáp USB-C vào `J1` → đo `5V+ ↔ GND` trên `D4` đạt `4.8V ~ 5.2V`, đèn báo trên `TP4056` sáng.
3. **Kiểm tra Pin:** Xác nhận đúng cực dây Đỏ (`Pin 2: VBAT+`) / Đen (`Pin 1: VBAT-`) trước khi cắm vào `BAT1` → đo `B+ ↔ B-` đạt `3.5V ~ 4.2V`.
4. **Kiểm tra nguồn 5V Boost:** Cắm dây nối tắt tạm vào giắc `RDS1` (mô phỏng chốt RBF đã rút), gạt `U4 = ON` → đo `J4` chân `15 (VIN) ↔ 14 (GND)` đạt `4.4V ~ 4.7V`.
5. **Kiểm tra nguồn `3V3` ESP32:** Đo `J4` chân `30 (3V3) ↔ 29 (GND)` đạt `3.25V ~ 3.35V`.
6. **Kiểm tra nguồn `3V3_source` (Mini360):** Kích hoạt nhánh nguồn phụ, đo `J4` chân `32 (3V3_source) ↔ 31 (GND)` đạt **`3.25V ~ 3.35V`**. Nếu `> 3.6V`, ngắt `U4 = OFF` ngay, rút `U2` khỏi Jump cái và chỉnh lại biến trở!

---

## 4. Lab 3 & Lab 4 — Lắp cắm Bo Cảm biến & Truyền thông (`sensor1`)

![Hình 8: Tổng quan Bo mạch sensor1](../fig/fig_08_sensor_pcb_overview.png)
*Hình 8: Tổng quan mặt trên, mặt dưới và mô hình 3D bo `sensor1` (`80 × 80 mm`) với hệ thống Jump cái và đế IC DIP-14 đã hàn sẵn.*

### 4.1. Danh mục Linh kiện Thao tác Lắp cắm trên Bo `sensor1`

| STT | Ký hiệu | Tên Module / Linh kiện cắm lắp | Vị trí Jump cái / Cổng | SL | Bài Lab |
|---:|---|---|---|---:|---|
| 1 | `U1` | Cảm biến áp suất & nhiệt độ `GY-BMP280` | `S1` — Jump cái `1×6` | 1 | Lab 3 |
| 2 | `U2` | Cảm biến quán tính 6 trục `MPU6500` / `MPU9250` | `S2` — Jump cái `1×10` | 1 | Lab 3 |
| 3 | `U3` | La bàn từ trường 3 trục `GY-271` | `S3` — Jump cái `1×5` | 1 | Lab 3 |
| 4 | `U8` | IC chuyển mạch tương tự `74HC4066N` (`DIP-14`) | `S5` — Đế IC `DIP-14` | 1 | Lab 4 |
| 5 | `U6` | Module LoRa `AS32 / E32-TTL-100` + Anten SMA | `S4` — Jump cái `1×7` + `1×3` | 1 | Lab 4 |
| 6 | `GPS / CAM` | Cáp module GPS & Cáp module Camera (`JST-GH 4P`) | Cổng `J2 (GPS)` & `J3 (CAM)` hàn sẵn | 2 | Lab 4 |

---

### 4.2. Lab 3 — Cắm Cụm Cảm biến I2C lên Jump cái (`GY-BMP280`, `MPU6500`, `GY-271`)

![Hình 9: Cắm cụm cảm biến I2C lên Jump cái trên Bo sensor1](../fig/fig_09_sensor_i2c_modules.png)
*Hình 9: Định vị 3 Jump cái cảm biến I2C trên bo `sensor1`, ảnh 3D từng module và bảng địa chỉ I2C / chiều cắm.*

1. **Cắm `U1 (GY-BMP280)` vào Jump cái `S1 (1×6)`:** Đối chiếu chiều chân từ phải sang trái là `VCC – GND – SCL – SDA – CSB – SDO` khớp silkscreen. Địa chỉ I2C cố định sẵn trên mạch là **`0x76`**.
2. **Cắm `U2 (MPU6500 / MPU9250)` vào Jump cái `S2 (1×10)`:** Căn thẳng 10 chân từ trên xuống dưới `VCC – GND – SCL – SDA – EDA – ECL – AD0 – INT – NCS – FSYNC`. Ấn hết hành trình để thân cảm biến phẳng song song với PCB. Địa chỉ I2C cố định sẵn là **`0x68`**.
3. **Cắm `U3 (GY-271)` vào Jump cái `S3 (1×5)`:** Căn khớp thứ tự `VCC – GND – SCL – SDA – DRDY` từ phải sang trái. Không dùng ốc thép nhiễm từ ngay sát `GY-271` (ưu tiên trụ đồng Spacer M3).

---

### 4.3. Lab 4 — Cắm Module LoRa `U6`, IC `74HC4066N` vào Đế `DIP-14` & Cắm cáp `GPS / CAM`

![Hình 10: Cắm LoRa AS32/E32, IC 74HC4066N và cáp GPS/CAM trên Bo sensor1](../fig/fig_10_sensor_lora_mux_connectors.png)
*Hình 10: Hướng dẫn cắm LoRa `U6` lên Jump cái, đánh dấu chấm chân 1 IC `74HC4066N` khi cắm vào đế `DIP-14` và cảnh báo phân chân `J2 (GPS)` vs `J3 (CAM)`.*

1. **Cắm IC `U8 (74HC4066N)` vào Đế IC `DIP-14 (S5)`:**
   - Kiểm tra 14 chân IC thẳng đều, căn **chấm tròn / vết khuyết chân 1 trên vỏ IC hướng LÊN TRÊN** khớp đúng vết khuyết trên đế `DIP-14`.
   - Ấn nhẹ đều hai đầu cho IC vào khít đế, kiểm tra không có chân nào bị gập ra ngoài.
   - *Nguyên lý điều khiển:* Đọc **GPS** đặt `D12 = HIGH, D14 = LOW`; chụp **Camera** đặt `D12 = LOW, D14 = HIGH`.
2. **Cắm Module LoRa `U6 (AS32 / E32-TTL-100)` vào Jump cái `S4 (1×7 + 1×3)`:**
   - Căn đồng thời hàng 7 chân tín hiệu phía dưới (`MD0..GND`) và 3 chân giữ cơ khí phía trên gần đầu nối SMA, ấn thẳng đứng vào Jump cái.
   - **Vặn chặt anten SMA** vào đầu nối của LoRa trước khi cấp nguồn thử nghiệm phát RF.
3. **Cắm dây cáp `J2 (GPS)` và `J3 (CAM)` (CHÚ Ý CỰC TÍNH KHÁC NHAU!):**
   - **`J2 (GPS)`:** Pin 1 = `RX (D17)`, Pin 2 = `TX (→ 4066 1Z)`, Pin 3 = `GND`, **Pin 4 = `VCC (VIN 5V)`**.
   - **`J3 (CAM)`:** **Pin 1 = `VCC (3V3_source)`**, Pin 2 = `GND`, Pin 3 = `RX (D17)`, Pin 4 = `TX (→ 4066 2Z)`.
   - **Tuyệt đối không cắm nhầm dây cáp giữa cổng `J2` và `J3`** vì khác nhau cả vị trí chân lẫn mức điện áp (`5V` vs `3.3V`)!

---

## 5. Lab 5 — Sử dụng Bo Mở rộng (`extra_board_v1.1`) & Bus hệ thống `2×16`

### 5.1. Hướng dẫn Sử dụng `extra_board_v1.1` (Hàn sẵn toàn bộ Jump cái Breadboard)

Bo mạch `extra_board_v1.1` nằm ở tầng trên cùng, đã hàn sẵn đầy đủ **Jump cái chân dài `J1`**, **Jump cái Breakout `J2`**, **Jump cái mass `D1`**, **lưới Jump cái Breadboard `J3–J6`** (`a–d` và `e–h`) và **2 thanh nguồn `+/-` (`J7, J8`)** giúp sinh viên cắm thử nghiệm tải nhiệm vụ mới hoàn toàn không cần hàn.

![Hình 11: Sử dụng Bo mạch Mở rộng extra_board_v1.1](../fig/fig_11_extra_board_assembly.png)
*Hình 11: Bản đồ các dãy Jump cái hàn sẵn trên `extra_board_v1.1`, mô hình 3D hoàn chỉnh và hướng dẫn cắm dây jump.*

| STT | Ký hiệu | Loại Jump cái hàn sẵn (`2.54 mm`) | SL | Vai trò trên Bo Mở rộng |
|---:|---|---|---:|---|
| 1 | `J1` | Jump cái chân dài `2×16` | 1 | Nhận Bus 32 chân từ tầng `sensor1` / `EPS` |
| 2 | `J2` | Jump cái `2×16` Breakout | 1 | Xuất sẵn: `3×5V`, `3×3.3V`, `SDA/SCL`, `TX0/RX0`, `D4, D5, D13, D18, D19, D23` |
| 3 | `D1` | Jump cái `1×16` GND | 1 | Thanh mass chung (16 lỗ `GND` nối thông dọc) |
| 4 | `J3, J4, J5, J6` | 4× Jump cái `2×16` | 4 | Lưới Breadboard 16 hàng: hàng ngang (`a–b–c–d`) nối thông, (`e–f–g–h`) nối thông |
| 5 | `J7, J8` | 2× Jump cái `2×16` | 2 | 2 thanh nguồn trên/dưới (`+` và `-` độc lập — dùng dây jump nối từ `J2`/`D1` sang tùy áp tải) |

---

### 5.2. Sơ đồ Xếp chồng 3 Bo & Bảng Giao diện Điện Bus 32 chân (`2×16`)

![Hình 12: Sơ đồ xếp chồng 3 bo mạch và Bảng giao diện điện Bus 32 chân](../fig/fig_12_bus_interface_stacking.png)
*Hình 12: Thứ tự xếp chồng 3 tầng bo (`EPS_v1.2` → `sensor1` → `extra_board_v1.1`) và bảng phân chân đầy đủ 32 tín hiệu Bus `2×16`.*

| Chân | Tên tín hiệu | Mức áp / Giao thức | Thiết bị trên `EPS_v1.2` | Thiết bị trên `sensor1` | Đưa ra `J2` (`extra_v1.1`) |
|---:|---|---|---|---|---|
| 1 | `EN` | Reset (3.3V) | `ESP32` Pin 1 | — | — |
| 2–5 | `VP, VN, D34, D35` | ADC1 (Input) | `ESP32` Pin 2–5 | — | — |
| 6–10 | `D32, D33, D25, D26, D27` | GPIO / UART | `ESP32` Pin 6–10 | LoRa `U6` (`MD0, MD1, RXD, TXD, AUX`) | — |
| 11–12 | `D14, D12` | GPIO (Select) | `ESP32` Pin 11–12 | `74HC4066N`: `D14=2E (CAM)`, `D12=1E (GPS)` | — |
| 13 | `D13` | `SPI_CS` | MicroSD `P1` (`DAT3`) | — | Có (`J2` Pin 13, 29) |
| 14 | `GND` | `0V` | Mass chung | Mass chung | `D1` (16 chân) |
| 15 | `VIN` | `~4.6–5.0V` | Đầu ra Boost `U3` | LoRa `U6`, `74HC4066`, `J2 (GPS)` | Có (`5V`: Pin 1–3, 17–19) |
| 16 | `D23` | `SPI_MOSI` | MicroSD `P1` (`CMD`) | — | Có (`J2` Pin 16, 32) |
| 17 | `D22` | `I2C_SCL` | `MAX17048 (U7)` | `BMP280`, `MPU6500`, `GY-271` | Có (`SCL`: Pin 8, 24) |
| 18–19 | `TX0, RX0` | `UART0` | `ESP32` Debug/Flash | — | Có (`TX/RX`: Pin 9–10, 25–26) |
| 20 | `D21` | `I2C_SDA` | `MAX17048 (U7)` | `BMP280`, `MPU6500`, `GY-271` | Có (`SDA`: Pin 7, 23) |
| 21–22 | `D19, D18` | `SPI_MISO / CLK` | MicroSD `P1` | — | Có (`J2` Pin 14–15, 30–31) |
| 23 | `D5` | GPIO / CS | `ESP32` Pin 23 | — | Có (`J2` Pin 12, 28) |
| 24–25 | `D17, D16` | `UART2_TX / RX` | `ESP32` Pin 24–25 | `D17` → RX GPS/CAM; `D16` ← `74HC4066` | — |
| 26–28 | `D4, D2, D15` | GPIO | `ESP32` Pin 26–28 | — | `D4` ra `J2` (Pin 11, 27) |
| 29, 31 | `GND` | `0V` | Mass chung | Mass chung | `D1` |
| 30 | `3V3` | `3.3V` (ESP32) | MicroSD `P1`, `MAX17048` | — | Có (`3V`: Pin 4–6, 20–22) |
| 32 | `3V3_source` | `3.3V` (Mini360) | Đầu ra Buck `U2` | `BMP280`, `MPU6500`, `GY-271`, `J3 (CAM)` | — |

---

## 6. Lab 6 — Xếp chồng Cụm Bo mạch & Lắp ráp Kết cấu Cơ khí CubeSat 1.2U

### 6.1. Danh mục Chi tiết Cơ khí (`cad/01_structure/`)

| STT | Tên chi tiết trong thư mục CAD | Kích thước bao (`X × Y × Z`, mm) | Vị trí lắp đặt | SL |
|---:|---|---|---|---:|
| 1 | `bottom.step` | `124.0 × 124.0 × 13.3` | Mặt đáy `-Z` (4 gối trụ bo mạch & ngàm giữ ray) | 1 |
| 2 | `battery.step` | `80.5 × 79.5 × 11.0` | Khay chứa Pin Li-ion lắp dưới mặt đáy `bottom` | 1 |
| 3 | `front.step` | `124.0 × 20.3 × 150.0` | Khung đứng mặt trước `-Y` (cửa sổ thao tác USB/công tắc) | 1 |
| 4 | `rear_nothing.step` | `124.0 × 20.3 × 150.0` | Khung đứng mặt sau `+Y` (cửa sổ Camera) | 1 |
| 5 | `left.step` | `2.3 × 110.0 × 124.0` | Vách hông mặt trái `-X` | 1 |
| 6 | `right_panel.step` | `2.0 × 110.0 × 124.0` | Vách hông mặt phải `+X` (đỡ tấm Solar Cell) | 1 |
| 7 | `hold_camera.step` | `16.0 × 10.0 × 72.5` | Giá kẹp cố định module Camera tại mặt sau `+Y` | 1 |
| 8 | `solar_cell_110x80.step` | `2.5 × 80.0 × 110.0` | Tấm pin quang điện Solar Cell (`110×80 mm`, 18 cell) gắn mặt phải `+X` | 1 |
| 9 | `top.step` | `124.0 × 124.0 × 16.2` | Nắp trên `+Z` (có khe cài chốt an toàn RBF) | 1 |
| 10 | `Body_RBF_pin.step` | `10.3 × 24.2 × 4.0` | Chốt an toàn trước khi bay **RBF (Remove-Before-Flight Pin)** | 1 |

---

### 6.2. Bước 5.1 — Xếp chồng Cụm 3 Bo mạch & Gắn vào Mặt Đáy (`bottom`)

![Hình 13: Xếp chồng 3 bo mạch và lắp vào Mặt Đáy](../fig/fig_13_board_stack_assembly.png)
*Hình 13: (a) Xếp chồng 3 tầng bo mạch qua Jump cái Bus `2×16` và 8 trụ đồng Spacer M3; (b) Hạ cụm mạch vào 4 gối đỡ trên mặt đáy `bottom`.*

1. **Chuẩn bị tầng 1 (`EPS_v1.2`):** Gạt `U4 = OFF`, đảm bảo thẻ nhớ MicroSD đã cắm vào khe `P1`. Lắp 4 trụ đồng Spacer M3 (`L ≈ 10 mm`) bên dưới mặt bo và 4 trụ M3 đực-cái (`L ≈ 16.5 mm`) hướng lên trên tại 4 lỗ góc (`Ø3.2 mm`).
2. **Ghép tầng 2 (`sensor1`):** Căn thẳng hàng đồng thời **32 chân Bus `J1` vào Jump cái `J4`** và 4 lỗ góc M3 vào đầu ren trụ Spacer. Ấn đều tay thẳng đứng xuống rồi vặn tiếp 4 trụ Spacer M3 (`L ≈ 16.5 mm`) lên phía trên.
3. **Ghép tầng 3 (`extra_board_v1.1`):** Căn thẳng Bus `J1`, ấn khít rồi siết 4 đai ốc M3 trên mặt bo `extra_board_v1.1`.
4. **Hạ cụm 3 bo vào Mặt Đáy (`bottom`):** Xoay cụm bo sao cho cổng USB-C (`J1`) và 2 công tắc (`U4`, `U8`) hướng ra **Mặt Trước (`-Y`)**, bắt 4 ốc M3 từ mặt dưới `bottom` lên 4 trụ chân đế.

---

### 6.3. Bước 5.2 — Lắp ráp Khung Kết cấu Cơ khí 1.2U

![Hình 14: Lắp ráp khung kết cấu cơ khí CubeSat 1.2U](../fig/fig_14_chassis_frame_assembly.png)
*Hình 14: Quy trình 3 bước lắp khay pin `battery`, khung đứng `front` / `rear_nothing` và hai vách hông `left` / `right`.*

1. **Bước 1 — Khay Pin (`battery`):** Đặt pin Li-ion 1S vào khay `battery`, luồn dây nguồn qua lỗ trung tâm mặt đáy cắm vào `BAT1` (giữ `U4 = OFF`), bắt 4 ốc M3 cố định khay pin sát mặt dưới `bottom`.
2. **Bước 2 — Khung trước (`front`) & Khung sau (`rear_nothing`):** Khớp 2 khung đứng cao `150 mm` vào ngàm định vị trên mặt đáy, kiểm tra cửa sổ `front` thẳng cổng USB/công tắc EPS rồi bắt gá ốc M3.
3. **Bước 3 — Vách trái (`left`) & Vách phải (`right_panel`):** Cài khớp 2 vách hông, bắt đủ ốc M3 và **siết chặt đối xứng chéo đều tay** (không siết quá lực, không kẹp dây cáp).

---

### 6.4. Bước 5.3 — Lắp Giá Camera, Tấm Solar Cell `110 × 80 mm`, Nắp Trên & Chốt RBF

![Hình 15: Lắp giá Camera, tấm Solar Cell 110x80, nắp trên và chốt an toàn RBF](../fig/fig_15_payload_solar_top_assembly.png)
*Hình 15: Quy trình 3 bước hoàn thiện ngoại vi (`hold_camera`, `Solar Cell 110×80 mm`, `top`) kèm phóng to khe cài chốt an toàn `RBF (Body)`.*

1. **Bước 1 — Giá Camera (`hold_camera`):** Cố định thanh `hold_camera` vào mặt sau `rear_nothing`, căn ống kính đồng tâm cửa sổ quang học và cắm cáp 4 chân vào cổng **`J3 (CAM)`** trên bo `sensor1` (và cắm cáp GPS vào **`J2 (GPS)`**).
2. **Bước 2 — Tấm Solar Cell `110 × 80 mm` (`+X`):** Luồn dây nguồn (đã bấm sẵn đầu giắc JST-GH 2P) từ mặt sau tấm Solar Cell `110 × 80 mm` qua vách phải `right_panel` vào cắm đúng cực tại giắc **`SOLAR1`** mặt dưới bo EPS (`Pin 1: SOLAR-`, `Pin 2: SOLAR+`), sau đó cố định tấm Solar Cell đồng tâm lên mặt phải `+X`.
3. **Bước 3 — Đóng nắp trên (`top`) & cài chốt an toàn RBF (`Body`):** Kiểm tra lần cuối đầu nối SMA anten LoRa, thẻ MicroSD và toàn bộ đầu giắc JST; hạ nắp `top` bắt 4 ốc đỉnh M3 rồi cài chốt đỏ **`Body` (RBF Pin)** vào khe rãnh để giữ nguồn ngắt an toàn khi vận chuyển.

---

## 7. Kiểm tra Nghiệm thu Tích hợp (AIT — Assembly, Integration & Test)

![Hình 16: 4 góc nhìn hoàn thiện đa chiều và Bảng kiểm tra AIT](../fig/fig_16_final_integration_views.png)
*Hình 16: Bốn góc nhìn nghiệm thu hoàn thiện PTIT CubeSat 1.2U và Danh mục kiểm tra AIT 6 hạng mục.*

| STT | Hạng mục kiểm tra | Quy trình thực hiện | Tiêu chuẩn đạt (Pass Criteria) | Kết quả |
|---:|---|---|---|---|
| **1** | **Ngoại quan & Cơ khí** | Đo kích thước `124 × 124 × 150 mm`, lắc nhẹ kiểm tra độ rơ, kiểm tra 4 ray dẫn hướng | Khung vuông góc, không kẹt dây, không lỏng ốc | `[ ] Đạt` |
| **2** | **Jump cái & Bus 32 chân** | Kiểm tra các module cắm khít Jump cái, 3 tầng bo song song đủ 8 trụ Spacer M3 | 32 chân Bus cắm khít 100%, không cong/lệch chân | `[ ] Đạt` |
| **3** | **Nguồn & Sạc (`EPS`)** | Rút chốt RBF, gạt `U4=ON`, đo `VIN`, `3V3`, `3V3_source`; test sạc USB (`WIRE`) & Solar (`SOLAR`) | `VIN ≈ 4.5–4.7V`, `3V3 = 3.30V ± 5%`, `3V3_source = 3.30V ± 5%` | `[ ] Đạt` |
| **4** | **Bus I2C & MicroSD** | Nạp bài test quét I2C & đọc/ghi MicroSD lên `ESP32` | Nhận đủ `MAX17048 (0x36)`, `BMP280 (0x76)`, `MPU6500 (0x68)`, `GY-271`; ghi SD thành công | `[ ] Đạt` |
| **5** | **UART Mux & LoRa RF** | Chuyển kênh `74HC4066` (`D12=GPS`, `D14=CAM`); phát gói tin telemetry qua LoRa `AS32` | Nhận tọa độ GPS, ảnh Camera, trạm mặt đất thu ổn định | `[ ] Đạt` |
| **6** | **An toàn Chốt RBF** | Giữ `U4=ON`, cài lại chốt đỏ `Body` vào nắp trên → đo nguồn; sau đó rút chốt | Cài chốt = `0V` (tắt hẳn); Rút chốt = tự khởi động lại | `[ ] Đạt` |

---

## 8. Định hướng Làm Video Hướng dẫn theo Hệ thống 6 Bài Lab (Lab-to-Component Mapping)

Phần này trình bày **định hướng sản xuất video đào tạo** (phân chia bài Lab tương ứng với từng cụm linh kiện không hàn) để làm căn cứ quay dựng thực tế. Kịch bản phân cảnh chi tiết từng Lab được tổng hợp đầy đủ tại tài liệu riêng: `PTIT_CubeSat_Video_Direction_and_Lab_Script.md` (và `.docx`).

### 8.1. Bản đồ Phân bổ 6 Bài Lab tương ứng với Các Component

| Bài Lab | Chủ đề Video & Mục tiêu thực hành | Component thực hành (Cắm lắp — Không hàn) | Jump cái / Đế sử dụng | Hình chèn (`fig/`) | Thời lượng đề xuất |
|---|---|---|---|---|---|
| **Lab 1** | **Khởi động OBC & Lưu trữ dữ liệu** *(Làm quen ESP32, MicroSD & Bus)* | Bo `EPS_v1.2` (hàn sẵn SMD/Jump cái), `U1 (ESP32-DevKit-M1)`, thẻ nhớ `MicroSD`, cáp USB | `E1` (`2× Jump cái 1×15`), khe `P1` | `fig_01`, `fig_03`, `fig_04`, `fig_06` | `04:00 – 05:00` |
| **Lab 2** | **Phân hệ Nguồn Điện — EPS** *(Sạc pin, Biến đổi áp & Đo kiểm)* | `D4 (TP4056)`, `U3 (CKCS BS01)`, `U2 (Mini360)`, `U7 (MAX17048)`, Pin Li-ion (`BAT1`), Jumper `RDS1`, Đồng hồ DMM | `E2`, `E3`, `E4`, `E5`, Bus `J4 (E6)` | `fig_05`, `fig_06`, `fig_07` | `06:00 – 07:00` |
| **Lab 3** | **Phân hệ Cảm biến Môi trường & Tư thế** *(I2C Sensors & Xếp tầng 1–2)* | Bo `sensor1`, `U1 (GY-BMP280)`, `U2 (MPU6500)`, `U3 (GY-271)`, 4 trụ Spacer M3 (`16.5 mm`) | `S1 (1×6)`, `S2 (1×10)`, `S3 (1×5)`, Bus `J1 (S6)` | `fig_04`, `fig_08`, `fig_09`, `fig_12`, `fig_13` | `05:30 – 06:30` |
| **Lab 4** | **Phân hệ Truyền thông & Ngoại vi** *(LoRa RF, UART Mux, GPS & Camera)* | `U8 (74HC4066N)`, `U6 (LoRa AS32/E32)` + Anten SMA, Module `GPS` (`J2`), Module `Camera` (`J3`) | `S5 (Đế DIP-14)`, `S4 (1×7+1×3)`, `J2`, `J3` | `fig_10` | `06:00 – 07:00` |
| **Lab 5** | **Phân hệ Mở rộng Nhiệm vụ (Mission)** *(Breadboard không hàn tầng 3)* | Bo `extra_board_v1.1`, 4 trụ Spacer M3, dây jump đực-đực & 1 tải mở rộng mẫu (LED / cảm biến ngoài) | `J1`, `J2`, `D1`, `J3–J6 (a–h)`, `J7–J8 (+/-)` | `fig_11`, `fig_12` | `04:00 – 05:00` |
| **Lab 6** | **Tích hợp Cơ khí 1.2U & Nghiệm thu AIT** *(Lắp khung, Solar Cell & RBF)* | Cụm 3 bo, 10 chi tiết khung (`bottom`, `battery`, `front`, `rear`, `left`, `right`, `hold_camera`, `Solar Cell 110×80`, `top`, `Body RBF`) | Cổng `SOLAR1`, `RDS1`, 4 trụ đáy M3 | `fig_02`, `fig_13`, `fig_14`, `fig_15`, `fig_16` | `07:00 – 08:30` |

### 8.2. Nguyên tắc Quay & Dựng Video Chuẩn cho Toàn bộ 6 Bài Lab

1. **Bố cục 2 góc máy kết hợp Đồ họa `fig/`:**
   - **Góc máy chính (Top-down 90° trên bàn chống tĩnh điện):** Quay cận cảnh bàn tay thao tác cắm chân linh kiện vào **Jump cái**, hướng đánh dấu chân 1 và lực ấn thẳng đứng.
   - **Góc máy phụ (Chéo 45° + Ghi màn hình):** Hiển thị đồng thời đồng hồ vạn năng (`3.30V`, `4.6V`), Serial Monitor (quét I2C, tọa độ GPS, gói LoRa) và chèn hình ảnh kỹ thuật tương ứng từ thư mục `fig/` ở chế độ Picture-in-Picture (PiP) hoặc toàn màn hình khi giải thích sơ đồ chân.
2. **Đánh dấu Cảnh báo Trực quan (Red Banner Callouts) tại 4 điểm dễ hỏng phần cứng nhất:**
   - *(Lab 2)* Chỉnh biến trở `Mini360` về `3.30V` **trước khi cắm** lên Jump cái `E4`.
   - *(Lab 2 & 6)* Kiểm tra cực tính Đỏ (`+`)/Đen (`-`) trước khi cắm giắc `BAT1` và `SOLAR1`.
   - *(Lab 4)* Cắm chấm tròn chân 1 của `74HC4066N` hướng lên trên; **không cắm nhầm cáp `J2 (GPS - 5V)` và `J3 (CAM - 3.3V)`**; luôn vặn anten SMA trước khi bật nguồn LoRa.
   - *(Lab 6)* Không siết ốc M3 quá lực trên khung 1.2U và kiểm tra kẹp dây trước khi đóng nắp `top`.
3. **Cấu trúc chuẩn mỗi video Lab (4 phần thống nhất):**
   - `0:00 – 0:30` **Mục tiêu & Khui linh kiện Lab:** Bày toàn bộ component của riêng Lab đó lên bàn, đối chiếu bảng linh kiện & vị trí Jump cái trên hình `fig_04`.
   - `0:30 – 3:30` **Thao tác cắm lắp từng bước (Step-by-step):** Cận cảnh cắm module → xoay kiểm tra chân → cắm dây/xếp tầng.
   - `3:30 – 5:30` **Kiểm chứng hoạt động (Verification):** Đo đồng hồ vạn năng hoặc nạp code demo, cho xem kết quả thật trên Serial Monitor / Trạm mặt đất.
   - `5:30 – Hết` **Tóm tắt lỗi thường gặp & Chuyển tiếp sang Lab tiếp theo.**
