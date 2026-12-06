# ĐỊNH HƯỚNG SẢN XUẤT VIDEO & KỊCH BẢN CHI TIẾT THEO 6 BÀI LAB — PTIT CUBESAT 1.2U

**Mục đích tài liệu:** Cung cấp định hướng quay dựng, bản đồ phân bổ bài Lab theo từng cụm linh kiện (lắp cắm không hàn qua **Jump cái**) và **kịch bản phân cảnh chi tiết** cho đội ngũ sản xuất video đào tạo PTIT CubeSat 1.2U.  
**Tài liệu liên kết:** `PTIT_CubeSat_Component_Assembly_Manual.md` (`v2.1`) và bộ 16 hình ảnh minh họa trong thư mục `../fig/`.

---

## 1. Triết lý Đào tạo & Quy chuẩn Sản xuất Video

### 1.1. Định hướng Nội dung (Plug-and-Play — Không hàn mạch)
- Toàn bộ 3 bo mạch (`EPS_v1.2`, `sensor1`, `extra_board_v1.1`) được bàn giao ở trạng thái **đã hàn sẵn linh kiện SMD, cổng USB-C, khe MicroSD, công tắc gạt, giắc JST và toàn bộ dãy Jump cái (Female Headers) / Đế IC DIP-14**.
- **Video không hướng dẫn hàn mạch.** Mọi phân cảnh đều tập trung vào:
  1. Nhận diện đúng module và đúng dãy **Jump cái** trên các tầng PCB dưới (`EPS_v1.2`, `sensor1`) và tầng trên (`extra_board_v1.1`).
  2. Định hướng chân 1 / cực tính nguồn trước khi cắm.
  3. Thao tác cắm thẳng đứng an toàn, xếp chồng Bus `2×16` và lắp ráp cơ khí 1.2U.
  4. Kiểm chứng tức thì ngay sau mỗi bài Lab (đo điện áp, quét I2C, đọc GPS/CAM, gửi LoRa, test chốt RBF).

### 1.2. Thiết lập Quay phim & Đồ họa Chèn (Visual Style)
- **Bàn thao tác:** Thảm chống tĩnh điện màu xanh đậm hoặc xám mờ (tránh lóa đèn trên mặt PCB xanh lá).
- **2 góc máy đồng bộ:**
  - **Cam A (Top-down 90°):** Bắt trọn mặt bo PCB và cận cảnh bàn tay cắm chân module vào Jump cái.
  - **Cam B (Chéo 45°):** Quay thao tác xếp chồng bo, vặn trụ Spacer M3, lắp khung cơ khí 1.2U và mặt đồng hồ vạn năng.
- **Đồ họa Overlay từ `fig/`:** Tại đầu mỗi thao tác cắm, chèn hình tương ứng từ thư mục `../fig/` (`fig_01` → `fig_16`) trong `4–6 giây` để học viên nắm rõ vị trí khung nét đứt và bảng thông số trước khi xem tay thao tác thực tế.
- **Nhãn cảnh báo đỏ (Warning Lower-Third):** Hiện banner đỏ kèm âm thanh "ding" cảnh báo tại các thao tác nhạy cảm (chỉnh `Mini360 = 3.30V`, cực tính pin `BAT`, dấu chân 1 `74HC4066N`, không cắm nhầm `J2-GPS` / `J3-CAM`, vặn anten SMA).

---

## 2. Tổng quan Chuỗi 6 Bài Lab & Phân bổ Component

| Bài Lab | Tên bài Lab | Tầng PCB / Cơ khí | Component thực hành (Không hàn) | Jump cái / Cổng sử dụng | Hình minh họa (`fig/`) | Thời lượng |
|---|---|---|---|---|---|---|
| **Lab 1** | Làm quen OBC & Lưu trữ MicroSD | Tầng 1 (`EPS_v1.2`) | `U1 (ESP32-DevKit-M1)`, thẻ `MicroSD`, cáp USB | `E1 (2× Jump cái 1×15)`, khe `P1` | `fig_01`, `fig_03`, `fig_04`, `fig_06` | `4–5 phút` |
| **Lab 2** | Phân hệ Nguồn Điện (EPS) | Tầng 1 (`EPS_v1.2`) | `D4 (TP4056)`, `U3 (CKCS BS01 đen)`, `U2 (Mini360)`, `U7 (MAX17048)`, Pin Li-ion, Jumper `RDS` | `E2`, `E3`, `E4`, `E5`, `J4`, `BAT`, `RDS`, `U4/U8` | `fig_05`, `fig_06`, `fig_07` | `6–7 phút` |
| **Lab 3** | Cảm biến I2C & Xếp chồng Tầng 1–2 | Tầng 2 (`sensor1`) | `U1 (GY-BMP280)`, `U2 (MPU6500)`, `U3 (GY-271)`, 4 trụ đồng Spacer M3 (`19.0 mm`) | `S1 (1×6)`, `S2 (1×10)`, `S3 (1×5)`, Bus `J1` | `fig_04`, `fig_08`, `fig_09`, `fig_12`, `fig_13` | `5–6 phút` |
| **Lab 4** | Truyền thông LoRa, Mux UART, GPS & CAM | Tầng 2 (`sensor1`) | `U8 (74HC4066N)`, `U6 (LoRa AS32/E32)` + Anten 170 mm SMA, Module `GPS (L76X)`, `Camera + Flash` | `S5 (Đế DIP-14)`, `S4 (1×7+1×3)`, `J2`, `J3` | `fig_10` | `6–7 phút` |
| **Lab 5** | Bo Mở rộng Người dùng (Mission) | Tầng 3 (`extra_board_v1.1`) | Bo `extra_board_v1.1`, 4 trụ đồng Spacer M3 (`17.0 mm`), dây jump & cảm biến/LED thử nghiệm | `J1`, `J2`, `D1`, `J3–J6 (a–h)`, `J7–J8` | `fig_11`, `fig_12` | `4–5 phút` |
| **Lab 6** | Tích hợp Cơ khí 1.2U & Nghiệm thu AIT | Toàn bộ khung 1.2U | 10 chi tiết khung (`bottom`, `battery` treo giữa, `rear_nothing` +Y, `front` -Y, `left` +X, `right_panel` -X, `hold_camera` giấu trong, `Solar Cell 110×80` -X, `top`, `Body RBF` ngoài vào) | `BAT`, `SOLAR`, `RDS`, Lỗ SMA `-Y`, Spacer `28.45/20.45/31.57 mm` & 36 vít 4 cạnh vàng đồng | `fig_02`, `fig_13`, `fig_14`, `fig_15`, `fig_16` | `7–8 phút` |

---

## 3. Kịch bản Chi tiết Từng Bài Lab (Lab 1 → Lab 6)

### LAB 1 — Làm quen OBC (`ESP32`), Hệ thống Jump cái & Lưu trữ `MicroSD`
- **Component tương ứng:** Bo nền `EPS_v1.2`, `U1 (ESP32-DevKit-M1)`, thẻ nhớ `MicroSD`, cáp USB nạp code.
- **Mục tiêu đầu ra của học viên:** Cắm đúng chiều `ESP32` lên 2 hàng Jump cái `1×15`, lắp thẻ `MicroSD`, nạp chương trình đầu tiên và ghi được file log thử nghiệm lên thẻ nhớ.

| Cảnh | Thời lượng | Góc máy & Đồ họa chèn | Thao tác thực hiện trên hình | Nội dung lời thoại / Điểm nhấn cần truyền đạt |
|---:|---|---|---|---|
| 1.1 | `0:00–0:45` | Toàn cảnh + Chèn `fig_01`, `fig_03` | Cầm mô hình PTIT CubeSat hoàn chỉnh, sau đó tách riêng bo `EPS_v1.2` đặt lên thảm | Giới thiệu chuỗi 6 bài Lab PTIT CubeSat 1.2U; nhấn mạnh bo mạch đã hàn sẵn SMD & Jump cái, không cần hàn. |
| 1.2 | `0:45–1:45` | Cam A cận cảnh + Chèn `fig_04` | Chỉ tay lần lượt vào các dãy Jump cái `E1–E6` trên bo `EPS_v1.2` | Giải thích vai trò của từng dãy Jump cái trên tầng 1 — giúp tháo lắp, kiểm tra và thay thế module an toàn. |
| 1.3 | `1:45–2:30` | Cam A lật mặt dưới + Chèn `fig_06` | Đẩy thẻ MicroSD vào khe `P1` mặt dưới bo `EPS_v1.2` đến khi nghe tiếng "tách" | Nhắc định dạng `FAT32` và lưu ý nên cắm thẻ nhớ trước khi cố định bo xuống khung cơ khí. |
| 1.4 | `2:30–3:30` | Cam A + Cam B chéo | Gạt `U4 = OFF`. Căn 30 chân `ESP32` vào 2 hàng Jump cái `E1 (1×15)` với cổng Micro-USB hướng lên cạnh trên, ấn thẳng đứng đều tay | **Điểm nhấn cảnh báo:** Kiểm tra hai hàng chân khớp đủ 15 chân mỗi bên, không lệch hàng, không cắm ngược đầu USB. |
| 1.5 | `3:30–4:45` | Ghi màn hình + Cam B | Cắm cáp USB vào `ESP32`, mở Arduino IDE/PlatformIO nạp code test LED & ghi file `test.txt` vào MicroSD | Cho xem kết quả Serial Monitor báo `SD Card OK — Write Success`; chuyển tiếp sang Lab 2 lắp hệ thống nguồn EPS. |

---

### LAB 2 — Phân hệ Nguồn Điện — EPS (`TP4056`, `CKCS BS01`, `Mini360`, `MAX17048`)
- **Component tương ứng:** `D4 (TP4056)`, `U3 (CKCS BS01 đen)`, `U2 (Mini360)`, `U7 (MAX17048)`, Pin Li-ion 1S (`BAT`), Jumper nối tắt `RDS`, cáp USB-C (`J1`).
- **Mục tiêu đầu ra của học viên:** Chỉnh chuẩn điện áp `Mini360 = 3.30V`, cắm đủ 4 module nguồn lên Jump cái, đo kiểm đạt cả 6 bước trên Bus `J4` và đọc được điện áp/% pin qua `MAX17048`.

| Cảnh | Thời lượng | Góc máy & Đồ họa chèn | Thao tác thực hiện trên hình | Nội dung lời thoại / Điểm nhấn cần truyền đạt |
|---:|---|---|---|---|
| 2.1 | `0:00–0:50` | Cam A + Chèn `fig_07` (phần sơ đồ khối) | Bày 4 module nguồn + pin Li-ion bên cạnh bo `EPS_v1.2` | Giải thích dòng chảy năng lượng: `USB-C / Solar → U8 → TP4056 → Pin → U4/RDS → Boost 5V → ESP32 & Buck 3.3V`. |
| 2.2 | `0:50–2:15` | Cam A + Cam B (quay đồng hồ DMM) + Banner đỏ | Trình diễn kiểm tra & hiệu chỉnh trước **`Mini360 (U2)`** rời trên bàn với nguồn `5.0V`, xoay biến trở tới đúng `3.30V` trước khi lắp mạch | **Cảnh báo quan trọng nhất của cả khóa học:** Bắt buộc chỉnh `Mini360 = 3.30V` TRƯỚC KHI CẮM vào `E4` để bảo vệ cảm biến `3.3V` và Camera! |
| 2.3 | `2:15–3:45` | Cam A cận cảnh + Chèn `fig_05` | Cắm tuần tự từng module nguồn: `D4 (TP4056)` vào `E2` → `U3 (CKCS BS01 đen)` vào `E3` → `U2 (Mini360)` đã chỉnh `3.30V` vào `E4` → `U7 (MAX17048)` vào `E5` | Nhấn mạnh chiều cổng module, màu đen đặc trưng của mạch tăng áp `CKCS BS01`, và cắm đủ 6+2 chân của `MAX17048`. |
| 2.4 | `3:45–5:30` | Cam B + Chèn `fig_07` (phần phóng to `J4` & bảng 6 bước) | Thực hiện đủ 6 bước đo DMM trực tiếp vào lỗ Jump cái Bus `J4`: đo nguội → test sạc USB (`U8=WIRE`) → cắm `BAT` đúng cực → cắm jumper `RDS` + bật `U4=ON` → đo `VIN`, `3V3`, `3V3_source` | Đọc to từng giá trị chuẩn trên màn hình DMM (`~4.6V`, `3.30V`, `3.30V`); nhắc kiểm tra cực tính dây Đỏ/Đen trước khi cắm `BAT`. |
| 2.5 | `5:30–6:30` | Ghi màn hình + Cam B | Nạp code đọc I2C `MAX17048 (0x36)` hiển thị điện áp cell pin & phần trăm SOC (%) | Chứng minh hệ thống nguồn đã hoạt động độc lập bằng pin mà không cần cáp USB; gạt `U4 = OFF` kết thúc Lab 2. |

---

### LAB 3 — Phân hệ Cảm biến Môi trường & Tư thế (`sensor1`: `GY-BMP280`, `MPU6500`, `GY-271`)
- **Component tương ứng:** Bo `sensor1` (đã hàn sẵn Jump cái), `U1 (GY-BMP280)`, `U2 (MPU6500)`, `U3 (GY-271)`, 4 trụ đồng Spacer M3 (`19.0 mm`).
- **Mục tiêu đầu ra của học viên:** Cắm đúng 3 cảm biến I2C lên Jump cái bo `sensor1`, xếp chồng tầng 2 lên tầng 1 qua Bus `2×16` và đọc được dữ liệu áp suất, nhiệt độ, gia tốc, con quay, từ trường.

| Cảnh | Thời lượng | Góc máy & Đồ họa chèn | Thao tác thực hiện trên hình | Nội dung lời thoại / Điểm nhấn cần truyền đạt |
|---:|---|---|---|---|
| 3.1 | `0:00–0:45` | Cam A + Chèn `fig_08`, `fig_04` (phần b) | Đặt bo `sensor1` lên bàn, chỉ vào 3 Jump cái I2C (`S1: 1×6`, `S2: 1×10`, `S3: 1×5`) và Jump cái Bus `J1` | Giới thiệu kiến trúc chia sẻ chung Bus I2C (`SDA=D21, SCL=D22`) và nguồn riêng `3V3_source` trên tầng 2. |
| 3.2 | `0:45–2:30` | Cam A zoom sát chân + Chèn `fig_09` | Cắm lần lượt `GY-BMP280 (U1)` vào `S1`, `MPU6500 (U2)` vào `S2`, `GY-271 (U3)` vào `S3` | Đọc rõ thứ tự `VCC – GND – SCL – SDA` từng module khớp silkscreen; nhấn mạnh ấn phẳng module để trục đo không bị nghiêng. |
| 3.3 | `2:30–4:00` | Cam B chéo 45° + Chèn `fig_12`, `fig_13` (phần a) | Vặn 4 trụ đồng Spacer M3 (`19.0 mm`) lên 4 góc bo `EPS_v1.2`, căn thẳng 32 chân Bus `J1` của `sensor1` khớp xuống Jump cái `J4`, ấn thẳng đứng đều tay | Lưu ý đặt **cạnh chứa Bus `2×16`** của các tầng trùng một phía; giải thích vì sao dùng trụ đồng (không nhiễm từ ảnh hưởng `GY-271`) và chiều cao `19.0 mm` giúp SMA khớp lỗ `-Y`. |
| 3.4 | `4:00–5:45` | Ghi màn hình + Cam B | Bật `U4 = ON`, chạy `I2C_Scanner` thấy đủ `0x36, 0x68, 0x76, 0x1E/0x0D`; nghiêng/xoay cụm 2 bo để thấy giá trị MPU6500 & GY-271 thay đổi trực tiếp | Xác nhận 3 cảm biến I2C hoạt động ổn định qua Bus `2×16`; gạt `U4 = OFF` chuẩn bị sang Lab 4. |

---

### LAB 4 — Phân hệ Truyền thông & Ngoại vi (`LoRa AS32/E32`, `74HC4066N`, `GPS`, `Camera`)
- **Component tương ứng:** `U8 (74HC4066N)`, `U6 (LoRa AS32 / E32-TTL-100)` + Anten 170 mm SMA (cắm thẳng không dùng cáp IPEX), Module `GPS L76X` + cáp `J2`, Module `Camera + Flash LED` + cáp `J3`.
- **Mục tiêu đầu ra của học viên:** Cắm đúng IC ghép kênh `74HC4066N` vào đế `DIP-14`, cắm LoRa + anten SMA, cắm đúng cổng `J2/J3`, thu được tọa độ GPS, ảnh Camera và gửi gói tin về trạm mặt đất.

| Cảnh | Thời lượng | Góc máy & Đồ họa chèn | Thao tác thực hiện trên hình | Nội dung lời thoại / Điểm nhấn cần truyền đạt |
|---:|---|---|---|---|
| 4.1 | `0:00–1:00` | Cam A + Chèn `fig_10` (sơ đồ ghép kênh UART) | Chỉ vào đế `DIP-14 (S5)`, Jump cái LoRa (`S4`) và 2 cổng `J2 (GPS)`, `J3 (CAM)` | Giải thích lý do dùng `74HC4066N`: `ESP32` chia sẻ chung cổng `UART2 (D16/D17)` cho cả GPS (`D12`) và Camera (`D14`). |
| 4.2 | `1:00–2:15` | Cam A macro + Banner đỏ | Cầm IC `74HC4066N`, quay cận chấm tròn chân 1, căn khớp vết khuyết hướng LÊN TRÊN trên đế `DIP-14 (S5)` và ấn khít | **Cảnh báo:** Cắm ngược chân 1 sẽ đảo ngược chân nguồn 14/7 làm nóng hỏng IC ngay khi cấp điện. |
| 4.3 | `2:15–3:30` | Cam A + Cam B + Banner đỏ | Cắm `LoRa U6` vào Jump cái `S4 (1×7 + 1×3)`, vặn thử anten 170 mm trực tiếp vào đầu nối SMA | **Cảnh báo RF:** Luôn lắp chặt anten SMA trước khi cấp nguồn; lưu ý khi vào khung 1.2U sẽ xuyên anten 170 mm từ ngoài qua lỗ `Ø15 mm` Mặt Sau (`-Y`) vào thẳng SMA (không dùng dây IPEX hay đai ốc khung). |
| 4.4 | `3:30–4:45` | Cam A cận cảnh 2 đầu cáp + Chèn bảng chân `J2/J3` trong `fig_10` | Dán nhãn rõ dây GPS và dây CAM, cắm GPS vào `J2` và CAM vào `J3` | **Cảnh báo cực tính:** So sánh trực tiếp `J2 (GPS)` cấp `5V` tại Pin 4 còn `J3 (CAM)` cấp `3.3V` tại Pin 1 — tuyệt đối không cắm chéo! |
| 4.5 | `4:45–6:45` | Chia đôi màn hình (CubeSat + Trạm mặt đất) | Chạy chương trình chuyển kênh `D12` đọc NMEA GPS, chuyển `D14` chụp ảnh lưu MicroSD, gửi telemetry qua LoRa sang máy tính trạm mặt đất | Demo thực tế dữ liệu hiển thị tại trạm mặt đất — hoàn tất toàn bộ phần điện tử cốt lõi của vệ tinh. |

---

### LAB 5 — Phân hệ Mở rộng Nhiệm vụ — User Mission (`extra_board_v1.1`)
- **Component tương ứng:** Bo `extra_board_v1.1` (đã hàn sẵn toàn bộ Jump cái), 4 trụ đồng Spacer M3 (`17.0 mm`), 4 đai ốc M3, dây jump đực-đực & 1 tải nhiệm vụ mở rộng mẫu (ví dụ LED/cảm biến ánh sáng/nhiệt độ).
- **Mục tiêu đầu ra của học viên:** Xếp tầng 3 lên cụm mạch, nắm vững sơ đồ nối thông của lưới Jump cái `extra_board_v1.1` và dựng nhanh một mạch nhiệm vụ mở rộng không cần hàn.

| Cảnh | Thời lượng | Góc máy & Đồ họa chèn | Thao tác thực hiện trên hình | Nội dung lời thoại / Điểm nhấn cần truyền đạt |
|---:|---|---|---|---|
| 5.1 | `0:00–1:15` | Cam A + Chèn `fig_11` | Đặt bo `extra_board_v1.1` lên bàn, dùng que chỉ giải thích các vùng Jump cái `J1`, `J2`, `D1`, lưới `a–d / e–h` và thanh `J7, J8` | Giải thích thanh `+` và `-` trên `J7, J8` được thiết kế độc lập để người dùng tự chọn kéo nguồn `5V` hoặc `3.3V` từ `J2` sang. |
| 5.2 | `1:15–2:30` | Cam B chéo 45° + Chèn `fig_12` | Lắp 4 trụ Spacer M3 lên bo `sensor1`, hạ bo `extra_board_v1.1` thẳng hàng 32 chân Bus `J1`, siết 4 đai ốc M3 khóa cụm 3 tầng bo | Nhấn mạnh tổng chiều cao cụm 3 tầng bo sau khi khóa chặt là chuẩn khớp vào lòng khung CubeSat 1.2U. |
| 5.3 | `2:30–4:30` | Cam A + Ghi màn hình | Cắm dây jump từ `J2 (3V / D4)` và `D1 (GND)` sang lưới `a–d`, cắm thử 1 mạch tải mở rộng nhỏ và điều khiển từ `ESP32` | Khuyến khích sinh viên tự thiết kế payload sáng tạo cho nhiệm vụ riêng trên tầng 3. |

---

### LAB 6 — Tích hợp Cơ khí 1.2U (`Solar Cell 110×80` `-X`, Khay pin giữa & `CAM+GPS +Y`) & Nghiệm thu AIT
- **Component tương ứng:** Cụm 3 bo hoàn chỉnh (`19.0 / 17.0 mm`), 10 chi tiết cơ khí khung 1.2U (`bottom`, `battery` treo giữa, `rear_nothing` Mặt Trước `+Y`, `front` Mặt Sau `-Y`, `left` `+X`, `right_panel` `-X`, `hold_camera` giấu kín trong `+Y`, `Solar Cell 110×80 mm` `-X`, `top`, `Body RBF` ngoài vào), hệ spacer treo pin/đỉnh (`28.45 / 20.45 / 31.57 mm`) & **36 vít 4 cạnh vàng đồng M3**.
- **Mục tiêu đầu ra của học viên:** Lắp hoàn chỉnh toàn bộ vệ tinh PTIT CubeSat 1.2U, đấu nối gọn dây nội bộ và hoàn thành đủ 6 hạng mục kiểm tra nghiệm thu AIT.

| Cảnh | Thời lượng | Góc máy & Đồ họa chèn | Thao tác thực hiện trên hình | Nội dung lời thoại / Điểm nhấn cần truyền đạt |
|---:|---|---|---|---|
| 6.1 | `0:00–0:50` | Toàn cảnh + Chèn `fig_02` | Xếp ngay ngắn 10 chi tiết cơ khí khung 1.2U, cụm 3 bo mạch và bộ 36 vít 4 cạnh vàng đồng trên bàn | Giới thiệu bản vẽ phân rã 10 chi tiết cơ khí (hướng `+Y` Mặt Trước, `-Y` Mặt Sau, `-X` Solar) và kiểm tra đủ vít M3 trước khi lắp. |
| 6.2 | `0:50–2:15` | Cam B chéo + Chèn `fig_13` | Bắt 4 spacer `28.45 mm` trên `bottom` → gắn khay pin `battery` (luồn dây vào `BAT`) → nối 4 spacer `20.45 mm` → hạ cụm 3 bo lên và cố định bằng vít 4 cạnh vàng đồng | **Lưu ý hướng:** Xoay cổng USB-C và công tắc `U4/U8` về phía **Mặt Sau (`-Y`)**, đảm bảo khay pin treo cách đều đáy–EPS và thẻ MicroSD đã cắm sẵn. |
| 6.3 | `2:15–4:00` | Cam B + Chèn `fig_14` | Lắp **Mặt Trước (`+Y`, `rear_nothing`)** kèm cụm `CAM + Flash 5×5 + GPS L76X` (`hold_camera` giấu trong), lắp **Mặt Sau (`-Y`, `front`)** và xuyên thẳng anten 170 mm qua lỗ `Ø15 mm` vào SMA, cài 2 vách `left (+X)` & `right_panel (-X)` *(chưa gắn Solar)* | **Cảnh báo lực siết:** Dùng tua-vít 4 cạnh siết đều đối xứng 36 vít vàng đồng, không dùng cáp IPEX và tuyệt đối không kẹp dây vào mép khung. |
| 6.4 | `4:00–5:45` | Cam B cận cảnh + Chèn `fig_15` | **TRƯỚC:** Cắm `RDS`, đóng nắp `top (+Z)` lên 4 spacer `31.57 mm` bằng vít 4 cạnh vàng đồng và **đẩy chốt đỏ `Body (RBF)` từ ngoài vào (`-Y → +Y`)**. **SAU CÙNG:** Luồn dây `SOLAR` qua vách `-X` cắm xuống đáy EPS & gắn `Solar Cell 110×80 mm` | Quay cận cảnh chiều đẩy chốt đỏ RBF từ ngoài vào mép nắp trên tì công tắc `RDS` để khóa nguồn an toàn **trước khi** đóng tấm pin mặt trời `-X` cuối cùng. |
| 6.5 | `5:45–7:45` | Xoay 360° + Chèn `fig_16` | Xoay vệ tinh 4 góc đối chiếu CAD chuẩn; thực hiện nhanh 6 bài test AIT — chốt hạ bằng màn **rút chốt đỏ RBF ra ngoài → vệ tinh khởi động & gửi tín hiệu qua LoRa về trạm đất → đẩy chốt RBF vào lại → tắt hẳn** | Kết thúc ấn tượng chuỗi 6 bài Lab thực hành tích hợp vệ tinh PTIT CubeSat 1.2U! |
