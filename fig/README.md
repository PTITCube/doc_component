# Danh mục Hình minh họa — Tài liệu Lắp ráp PTIT CubeSat 1.2U (`v2.1`)

Thư mục này tổng hợp toàn bộ **16 hình ảnh minh họa** (phiên bản lắp cắm không hàn qua hệ thống **Jump cái** trên các tầng PCB dưới) được sử dụng trong:
- Tài liệu lắp ráp: `../document/PTIT_CubeSat_Component_Assembly_Manual.md` / `.docx` / `.html`
- Định hướng làm video & Kịch bản theo Lab: `../document/PTIT_CubeSat_Video_Direction_and_Lab_Script.md` / `.docx`

| Mã hình | Tên tệp | Bài Lab tương ứng | Nội dung chính | Nguồn dữ liệu |
|---|---|---|---|---|
| Hình 1 | `fig_01_system_overview_axes.png` | Giới thiệu / Lab 1 & 6 | Tổng quan PTIT CubeSat 1.2U (`Solar Cell 110×80 mm` vách phải `-X`, `CAM+Flash+GPS +Y`, `USB/SMA -Y`) & hệ trục `+X/+Y/+Z` | `PTITCube_1.2U_Full_Assembly.step`, `eps/sensor/extra.step` |
| Hình 2 | `fig_02_system_exploded_view.png` | Giới thiệu / Lab 6 | Bản vẽ phân rã 10 chi tiết cơ khí (khay pin treo giữa, `Solar Cell -X`, `hold_camera` giấu trong) & 3 tầng bo mạch | `PTITCube_1.2U_Full_Assembly.step`, `eps/sensor/extra.step` |
| Hình 3 | `fig_03_eps_pcb_overview.png` | Lab 1 & Lab 2 | Tổng quan Bo `EPS_v1.2` (Boost `CKCS BS01` đen, giắc `BAT`/`RDS`/`SOLAR`, Jump cái & SMD hàn sẵn) | `EPS_v1.2.kicad_pcb`, `eps.step` |
| Hình 4 | `fig_04_lower_pcb_female_headers.png` | Chuẩn bị Kit / Lab 1–4 | Sơ đồ bố trí toàn bộ **Jump cái (Female Headers)** & Đế IC trên 2 tầng PCB dưới (`EPS_v1.2` & `sensor1`) | `EPS_v1.2.kicad_pcb`, `sensor1.kicad_pcb`, `eps/extra.step` |
| Hình 5 | `fig_05_eps_power_modules.png` | Lab 2 (EPS) | Cắm 4 module nguồn (`TP4056`, `CKCS BS01`, `Mini360`, `MAX17048`) lên Jump cái bo EPS | `EPS_v1.2.kicad_pcb`, `eps.step` |
| Hình 6 | `fig_06_eps_mcu_switches_connectors.png` | Lab 1 & Lab 2 | Cắm `ESP32`, thẻ `MicroSD`, dây `BAT/RDS/SOLAR` & thao tác công tắc `U4/U8`, Bus `J4` | `EPS_v1.2.kicad_pcb`, `eps.step` |
| Hình 7 | `fig_07_eps_power_check_diagram.png` | Lab 2 (Test EPS) | Sơ đồ khối nguồn & quy trình đo kiểm điện áp 6 bước trên Jump cái Bus `J4` | `EPS_v1.2.kicad_sch`, `EPS_v1.2.kicad_pcb` |
| Hình 8 | `fig_08_sensor_pcb_overview.png` | Lab 3 & Lab 4 | Tổng quan Bo `sensor1` (các dãy Jump cái, đế DIP-14, cổng `J2/J3` hàn sẵn) | `sensor1.kicad_pcb`, `sensor.step` |
| Hình 9 | `fig_09_sensor_i2c_modules.png` | Lab 3 (Sensors) | Cắm cụm cảm biến I2C (`GY-BMP280`, `MPU6500`, `GY-271`) lên Jump cái `1×6`, `1×10`, `1×5` | `sensor1.kicad_pcb`, `sensor.step` |
| Hình 10 | `fig_10_sensor_lora_mux_connectors.png` | Lab 4 (Comm & Payload) | Cắm LoRa `AS32/E32` lên Jump cái, cắm `74HC4066N` vào đế `DIP-14` & cắm cáp `GPS/CAM` | `sensor1.kicad_pcb`, `sensor1.kicad_sch`, `sensor.step` |
| Hình 11 | `fig_11_extra_board_assembly.png` | Lab 5 (Mission) | Sử dụng Bo mở rộng `extra_board_v1.1` (hàn sẵn toàn bộ Jump cái breadboard `a–h`) | `extra_board_v1.1.kicad_pcb`, `extra.step` |
| Hình 12 | `fig_12_bus_interface_stacking.png` | Lab 3 & Lab 5 | Sơ đồ xếp chồng 3 tầng bo & Bảng giao diện điện Bus 32 chân (`2×16`) | `all.step`, 3 file `.kicad_sch` |
| Hình 13 | `fig_13_board_stack_assembly.png` | Lab 3, 5 & 6 | Xếp chồng 3 bo bằng 8 trụ đồng Spacer M3 (`19.0/17.0 mm`) & treo khay pin giữa đáy–EPS (`28.45/20.45 mm`) | `eps/sensor/extra.step`, `PTITCube_1.2U_Full_Assembly.step` |
| Hình 14 | `fig_14_chassis_frame_assembly.png` | Lab 6 (Structure) | Lắp ráp khung cơ khí 1.2U (`bottom`/khay pin giữa → Mặt Trước `+Y` & Trái `+X` → Mặt Sau `-Y` xuyên anten SMA & Phải `-X` chưa gắn Solar) | `PTITCube_1.2U_Full_Assembly.step` |
| Hình 15 | `fig_15_payload_solar_top_assembly.png` | Lab 6 (Structure) | Lắp cụm CAM/Flash/GPS Mặt Trước (`+Y`, `hold_camera` giấu trong) → Đóng Nắp Trên `+Z` & Chốt RBF (`-Y→+Y`) TRƯỚC → Gắn Solar Cell `110×80 mm` (`-X`) SAU CÙNG | `PTITCube_1.2U_Full_Assembly.step` |
| Hình 16 | `fig_16_final_integration_views.png` | Lab 6 (AIT) | 4 góc nhìn hoàn thiện đa chiều & Danh mục kiểm tra nghiệm thu AIT | `PTITCube_1.2U_Full_Assembly.step`, `eps/sensor/extra.step` |
