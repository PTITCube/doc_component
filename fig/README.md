# Danh mục Hình minh họa — Tài liệu Lắp ráp PTIT CubeSat 1.2U

Thư mục này tổng hợp toàn bộ **16 hình ảnh minh họa** được sử dụng trong tài liệu lắp ráp đặt tại `../document/PTIT_CubeSat_Component_Assembly_Manual.md` (và bản PDF `../document/PTIT_CubeSat_Component_Assembly_Manual.pdf`).

Tất cả hình ảnh được render trực tiếp từ dữ liệu CAD 3D trong thư mục `../file/` (`.step`) và dữ liệu mạch in trong thư mục `../pcb/` (`.kicad_pcb`, `.kicad_sch`), trình bày theo bố cục chuẩn sư phạm tham khảo từ `../HEPTA-SAT_figures_polished/`.

| Mã hình | Tên tệp | Nội dung chính | Nguồn dữ liệu | Bố cục tham khảo |
|---|---|---|---|---|
| Hình 1 | `fig_01_system_overview_axes.png` | Tổng quan vệ tinh PTIT CubeSat 1.2U (kèm Solar Cell `110×80 mm`) & hệ trục `+X/+Y/+Z` | `assembly-Assembly_1,2U_with_solar_110x80.step`, `eps/sensor/extra.step` | `fig_0473` |
| Hình 2 | `fig_02_system_exploded_view.png` | Bản vẽ phân rã toàn bộ 10 chi tiết cơ khí (gồm Solar Cell `110×80 mm`) & 3 bo mạch | `assembly-Assembly_1,2U_with_solar_110x80.step`, `eps/sensor/extra.step` | `fig_0443` |
| Hình 3 | `fig_03_eps_pcb_overview.png` | Tổng quan Bo `EPS_v1.2` (Top, Bottom, 3D & bảng linh kiện) | `EPS_v1.2.kicad_pcb`, `eps.step` | `fig_0184` |
| Hình 4 | `fig_04_eps_smd_bottom_assembly.png` | Hàn SMD mặt dưới (MicroSD, R3–R6, C1–C2, SOLAR1) & mạch phụ trợ | `EPS_v1.2.kicad_pcb`, `eps.step` | `fig_0184` |
| Hình 5 | `fig_05_eps_power_modules.png` | Lắp 4 module nguồn (TP4056, CKCS BS01, Mini360, MAX17048) | `EPS_v1.2.kicad_pcb`, `eps.step` | `fig_0184` |
| Hình 6 | `fig_06_eps_mcu_switches_connectors.png` | Lắp ESP32, công tắc trượt U4/U8, giắc BAT1/RDS1 & Bus J4 | `EPS_v1.2.kicad_pcb`, `eps.step` | `fig_0336` |
| Hình 7 | `fig_07_eps_power_check_diagram.png` | Sơ đồ khối nguồn & quy trình đo kiểm điện áp trên Bus J4 | `EPS_v1.2.kicad_sch`, `EPS_v1.2.kicad_pcb` | `fig_0169`, `fig_0229` |
| Hình 8 | `fig_08_sensor_pcb_overview.png` | Tổng quan Bo `sensor1` (Top, Bottom, 3D & bảng linh kiện) | `sensor1.kicad_pcb`, `sensor.step` | `fig_0336` |
| Hình 9 | `fig_09_sensor_i2c_modules.png` | Lắp cụm cảm biến I2C (GY-BMP280, MPU6500, GY-271) | `sensor1.kicad_pcb`, `sensor.step` | `fig_0336` |
| Hình 10 | `fig_10_sensor_lora_mux_connectors.png` | Lắp LoRa AS32/E32, IC 74HC4066N & giắc GPS/CAM (J2, J3) | `sensor1.kicad_pcb`, `sensor1.kicad_sch`, `sensor.step` | `fig_0306`, `fig_0336` |
| Hình 11 | `fig_11_extra_board_assembly.png` | Lắp Bo mở rộng `extra_board_v1.1` & bản đồ Header breadboard | `extra_board_v1.1.kicad_pcb`, `extra.step` | `fig_0336` |
| Hình 12 | `fig_12_bus_interface_stacking.png` | Sơ đồ xếp chồng 3 bo mạch & Bảng giao diện điện Bus 32 chân | `all.step`, 3 file `.kicad_sch` | `fig_0519` |
| Hình 13 | `fig_13_board_stack_assembly.png` | Xếp chồng 3 bo mạch bằng Spacer M3 & hạ vào Mặt Đáy `bottom` | `eps/sensor/extra.step`, `assembly-Assembly_1,2U.step` | `fig_0485` |
| Hình 14 | `fig_14_chassis_frame_assembly.png` | Lắp ráp khung cơ khí 1.2U (Đáy + Pin → Trước/Sau → Vách Hông) | `assembly-Assembly_1,2U.step` | `fig_0488` |
| Hình 15 | `fig_15_payload_solar_top_assembly.png` | Lắp Giá Camera, Tấm Solar Cell `110×80 mm` (+X), Nắp Trên & Chốt RBF | `assembly-Assembly_1,2U_with_solar_110x80.step` | `fig_0488`, `fig_0491` |
| Hình 16 | `fig_16_final_integration_views.png` | 4 góc nhìn hoàn thiện đa chiều (có Solar Cell `110×80 mm`) & Danh mục kiểm tra AIT | `assembly-Assembly_1,2U_with_solar_110x80.step`, `eps/sensor/extra.step` | Tổng hợp AIT |
