# MASTER 01 — GEOMETRY LOCK SPECIFICATION (VERSION B)

> **Dự án:** NIKO TOWER HOTEL *(khách sạn giả định lấy cảm hứng kiến trúc từ NIKO Tower)*  
> **Nhiệm vụ:** Task 08C-2.7 — Master 01 Geometry Lock & SVG Hotspot Mapping  
> **Ngày lập:** 2026-12-13  
> **Ảnh nền chính được phân tích:** [MASTER_01_SUPERIOR_VB.webp](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_VB.webp) (`1600 × 900`, `16:9`, WebP lossless, `SHA-256: 8B4D4BA1C7B1B1FC13B48888980FD64B2D9E082B562B8CC84FA962BF89EBCB2F`)  
> **Ảnh đối chiếu:** [sync_d490b0c8_d3383bca53c3.webp](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/sync_d490b0c8_d3383bca53c3.webp) *(Version A — bảo toàn nguyên vẹn)*  
> **Tài liệu nguồn đối chiếu (không chỉnh sửa):** [MASTER_LAYOUT_TEMPLATE.md](./MASTER_LAYOUT_TEMPLATE.md) (`v2.1`), [MASTER_01_SUPERIOR_LAYOUT.md](./MASTER_01_SUPERIOR_LAYOUT.md) (`v2.1`), [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md) (`v2.0`), [FLOOR_EXPERIENCE_BLUEPRINT.md](./FLOOR_EXPERIENCE_BLUEPRINT.md) (`OD-03`)  
> **Tài liệu đi kèm:** [MASTER_01_HOTSPOT_MAPPING.md](./MASTER_01_HOTSPOT_MAPPING.md), [MASTER_01_SUPERIOR_HOTSPOTS.svg](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_HOTSPOTS.svg), [MASTER_01_SUPERIOR_HOTSPOT_PREVIEW.svg](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_HOTSPOT_PREVIEW.svg)

---

## 1. Building Geometry & Đường bao Footprint (Phân tích trực tiếp Version B)

### 1.1. Đặc trưng chiếu & trục kiến trúc thực đo trên ảnh `1600 × 900`
- **Phép chiếu quan sát được:** Architectural axonometric / near-orthographic cutaway tuân thủ **Camera Orientation Standard (`[APPROVED]`)** — camera đặt ngoài phòng phía `front-left`, nhìn chéo vào trong về phía `rear-right`, các đường kiến trúc đứng song song ổn định.
- **Chiều cao tường đặc full-height đo được:** gần như hằng định (`~192–193 px` theo phương đứng từ sàn lên đỉnh tường ở cả đầu trước–trái `(386, 598)→(386, 405)` lẫn góc kính sau–phải `(1008, 294)→(1008, 102)`).
- **Hai trục sàn chính:**
  - Trục chiều rộng mặt trước–trái (`Front-Left → Bottom`): hệ số góc `dy/dx ≈ +0.55`.
  - Trục chiều sâu phòng (`Bottom → Front-Right` và tường đặc `Back-Left`): hệ số góc `dy/dx ≈ -0.62`.

### 1.2. Bảng các điểm hình học của đường bao ngoại thất nhìn thấy được (`Floor Plane`)

*(Đo trực tiếp tại đường tiếp giáp chân tường/chân khung kính với mặt sàn trên ảnh Version B `1600 × 900`; không suy đoán các đoạn bị tường đặc full-height phía sau–trái che khuất.)*

| Mã điểm | Mô tả vị trí kiến trúc | Tọa độ pixel (`1600×900`) | Tọa độ chuẩn hóa (`0–100%`) | Trạng thái quan sát |
| :-: | :--- | :---: | :---: | :--- |
| **FP-1** | Góc ngoại thất trước–trái (chân tường ngoài bên trái cửa chính) | `(386, 598)` | `(24.13%, 66.44%)` | Nhìn rõ trực tiếp *(mép bê tông slab nhô nhẹ ra `(368, 610)`)* |
| **FP-2** | Góc ngoại thất trước–dưới cùng (góc giao tường trước–trái và tường Bathroom trước–phải) | `(800, 826)` | `(50.00%, 91.78%)` | Nhìn rõ trực tiếp *(mép bê tông slab dưới `(782, 860)`)* |
| **FP-3** | Góc ngoại thất trước–phải của khối Bathroom | `(1170, 600)` | `(73.13%, 66.67%)` | Nhìn rõ trực tiếp |
| **FP-4** | Góc giật lùi vào trong phía sau buồng tắm Bathroom | `(1126, 574)` | `(70.38%, 63.78%)` | **Đoạn giật cấp — xem Mục 3** |
| **FP-5** | Điểm giao chân tường/kính giữa buồng tắm và phần kính nhô Bedroom | `(1126, 514)` | `(70.38%, 57.11%)` | **Đoạn giật cấp — xem Mục 3** |
| **FP-6** | Mũi vát phía dưới–phải của khối kính góc Bedroom | `(1216, 458)` | `(76.00%, 50.89%)` | Nhìn rõ trực tiếp *(kính phẳng ghép góc)* |
| **FP-7** | Đỉnh góc vát chính phía sau–phải của mặt kính Bedroom | `(1202, 410)` | `(75.13%, 45.56%)` | Nhìn rõ trực tiếp *(trụ đố góc kính tối màu)* |
| **FP-8** | Chân khung kính sau–phải tiếp giáp mảng rèm/tường đặc Bedroom | `(1008, 294)` | `(63.00%, 32.67%)` | Nhìn rõ trực tiếp |
| **FP-9** *(Che khuất)* | Cạnh ngoại thất phía sau–trái & đỉnh góc sau cùng (phía sau tường đặc full-height) | *Đỉnh tường thấy ở `(944, 58)`; chân tường bị che khuất* | *Đỉnh tường `(59.00%, 6.44%)`; mặt sàn bị che* | **`[OCCLUDED]` — Không tự suy đoán đường bao sàn bị che** |

### 1.3. Sơ đồ đường bao chuẩn hóa (`0–100%`)

```text
                                 [Đỉnh tường đặc thấy ở (59.0%, 6.4%)]
                                  ... (Cạnh sàn sau-trái bị che khuất) ...
                                                                      FP-8 (63.00%, 32.67%)
                                                                           ╲  Mảng kính phẳng 1
                                                                            ╲
                                                                             FP-7 (75.13%, 45.56%)
                                                                              │ Cạnh vát góc kính
                                                                             FP-6 (76.00%, 50.89%)
                                                                            ╱  Kính hồi về Bathroom
      (Cạnh sàn sau-trái                                     FP-5 (70.38%, 57.11%)
       bị che sau tường đặc)                                   │  [GIẬT CẤP]
                                                             FP-4 (70.38%, 63.78%)
                                                                ╲
FP-1 (24.13%, 66.44%)                                           FP-3 (73.13%, 66.67%)
      ╲  [Cửa chính: 30.0%..34.6%]                              ╱
       ╲                                                      ╱  Tường ngoài Bathroom
        ╲                                                   ╱
         ╲                                                ╱
          FP-2 (50.00%, 91.78%) ─────────────────────────╯
```

### 1.4. Phân biệt đường bao ngoại thất với vách nội thất giao nhau
- **Đường bao ngoại thất nhìn thấy được:** Chạy liên tục qua `FP-1 → FP-2 → FP-3 → FP-4 → FP-5 → FP-6 → FP-7 → FP-8` (nét đứt vàng cam trên bản Preview SVG).
- **Hệ vách nội thất giao cắt bên trong (KHÔNG thuộc đường bao ngoại thất):**
  1. Vách phân chia `Entrance Foyer / Living Area` với `Bathroom`: chạy từ khung cửa phòng tắm `(726, 704)` lên hướng sau–phải tới góc buồng tắm `(1028, 376)` (chân tường phía trong phòng tắm chạy từ `(786, 690)` đến `(1026, 536)`).
  2. Vách ngăn kính bên trong buồng tắm (`Bathroom` shower partition): cắt vuông góc bên trong khối Bathroom gần trục `x ≈ 970..1088`.
  3. Đoạn vách trắng ngắn kề bên trái cửa phòng tắm (`(704, 602)` → `(726, 616)`): nằm nội bộ giữa rìa Foyer và vách vanity.

---

## 2. Functional Layout (Phân tích công năng trực tiếp từ Version B)

### 2.1. Tổng quan 4 khu vực chức năng

| Khu vực | Loại zone | Vị trí trong khung `16:9` | Ranh giới quan sát được trên mặt sàn |
| :--- | :---: | :--- | :--- |
| **Entrance Foyer** | Reference *(không tương tác)* | Tiền cảnh, bên trái (`x: 34.6%–45.4%`, `y: 57.1%–77.6%`) | Sàn gỗ sồi ấm sạch liền mạch ngay sau cửa gỗ chính, giáp tủ áo âm tường phía sau–trái và vách/cửa Bathroom phía trước–phải. Đã loại bỏ hoàn toàn hốc trống vô nghĩa của Version A. |
| **Living Area** | `Mandatory` *(Hotspot)* | Khu trung tâm (`x: 38.8%–56.1%`, `y: 44.7%–64.0%`) | Sàn gỗ mở giữa tủ console (tường sau–trái), vách Bathroom (phía trước–phải), thông trực tiếp từ Entrance Foyer lên Bedroom; gồm sofa bouclé, bàn trà đá tròn và kệ console thấp. |
| **Bedroom** | `Mandatory` *(Hotspot)* | Cuối phòng, hướng sau–phải (`x: 48.5%–75.4%`, `y: 31.8%–55.1%`) | Sàn gỗ ấm bao quanh giường King + 2 tab đèn ngủ tựa vách gỗ nan dọc, kéo dài sang khoảng sàn thoáng sát mảng kính vát góc nhìn đêm đô thị. |
| **Bathroom** | `Mandatory` *(Hotspot)* | Tiền cảnh, bên phải (`x: 47.4%–68.0%`, `y: 59.6%–82.2%`) | Sàn đá travertine kem khép kín sau cửa phòng tắm, thấy rõ lần lượt vanity đá nổi + gương đèn ấm, bồn cầu treo tường và buồng tắm kính vòi sen mưa. |

### 2.2. Phân tích chi tiết các cửa, tủ và luồng di chuyển (Circulation)
1. **Cửa chính đi vào phòng (`Main Entrance Door`) — `[CONFIRMED FROM IMAGE]`:**
   - Nằm trên cạnh ngoại thất trước–trái (`FP-1 → FP-2`), chân khung cửa từ `(480, 650)` đến `(554, 691)` (`30.00%..34.63%` theo X), cánh cửa gỗ ấm full-height nổi rõ khung bao và tay nắm kim loại bên trong.
   - Kết nối trực tiếp hành lang ngoài vào không gian sàn gỗ `Entrance Foyer`.
2. **Cửa phòng tắm (`Bathroom Door`) — `[CONFIRMED DIRECTION / DETAIL NEEDS OWNER CONFIRMATION]`:**
   - Cánh cửa panel trắng có tay nắm vàng nằm tại `(726, 704)` → `(784, 668)` (`45.38%..49.00%` theo X), đặt trên vách ngăn giữa `Entrance Foyer` và `Bathroom`, mở thẳng vào khu vực lavabo/vanity.
   - **`[NEEDS OWNER CONFIRMATION]`:** Phía bên trái sát khung cửa trắng này có một đoạn vách thấp màu trắng (`(704, 602)` → `(726, 616)`) nhô nhẹ vào rìa Foyer. Từ ảnh tĩnh không thể khẳng định tuyệt đối đoạn vách ngắn này chỉ là nẹp tường khung cửa hay phần hộc kỹ thuật/tủ ẩn bên hông phòng tắm — cần chủ dự án xác nhận có chấp nhận giữ nguyên như hiện trạng trên ảnh hay không.
3. **Tủ lưu trữ / Wardrobe (`Recessed Wardrobe & Luggage Niche`) — `[CONFIRMED FROM IMAGE]`:**
   - Đặt âm gọn sát tường đặc phía sau–trái ngay vùng `Entrance Foyer` (`x ≈ 420..595`, `y ≈ 310..550`), gồm 2 cánh tủ gỗ ấm và khoang ghế/hộc hành lý bên phải tủ, hoàn toàn không cản lối đi.
4. **Lối di chuyển (`Circulation`) — `[CONFIRMED FROM IMAGE]`:**
   - Từ cửa chính `(517, 670)` → vào giữa `Entrance Foyer` `(626, 604)` → tách 2 nhánh rõ ràng:
     - Nhánh phải vào `Bathroom` qua cửa trắng `(755, 686)`.
     - Nhánh thẳng đi dọc giữa phòng (rộng thoáng giữa kệ console và sofa) vào `Living Area` `(754, 492)` → nối liền không cửa ngăn sang `Bedroom` `(974, 386)` và khu cửa kính toàn cảnh.
5. **Ranh giới giữa `Bathroom` và `Living Area` — `[CONFIRMED FROM IMAGE]`:**
   - Phân tách tuyệt đối bằng bức tường ngăn xây vuông góc (phía `Living Area` đặt lưng sofa áp sát; phía `Bathroom` treo gương đèn ấm, vanity và bồn cầu). Không có vùng nhập nhằng công năng giữa hai khu vực.

---

## 3. Danh sách vấn đề hình học còn tồn tại (Geometry Issues)

| Mã | Mức độ | Mô tả vấn đề quan sát trực tiếp trên Version B | Ảnh hưởng tới trải nghiệm / SVG Hotspot |
| :-: | :-: | :--- | :--- |
| **GEO-01** | **Critical** | **Mép sàn giật cấp phía bên phải (`FP-3 → FP-4 → FP-5 → FP-6`) và mối giao kính Bedroom – vách kính Bathroom chưa liền khối:** Khối sàn kính vát của Bedroom nhô lệch ra ngoài tạo bậc thang với tường ngoài Bathroom, đồng thời tấm kính đứng phía phải buồng tắm giao sát vào mặt kính hồi của Bedroom làm đường bao ngoại thất phía phải không liền mạch như một khối vát đơn giản. | Ảnh hưởng đến độ chuẩn xác kiến trúc của Building Geometry nếu người dùng soi kỹ góc phải phòng. Về mặt kỹ thuật SVG Hotspot, đã xử lý tách đa giác `bedroom` và `bathroom` **không chồng lấn**, nhưng độ hoàn thiện hình học nền phụ thuộc quyết định Owner có chấp nhận Version B cho MVP hay yêu cầu vòng chỉnh hình học riêng sau này. |
| **GEO-02** | **Major** | **Đoạn vách trắng lửng kề cửa Bathroom (`(704, 602)`–`(726, 616)`) & vị trí cửa phòng tắm sát mép tường cắt:** Tuy đã xóa sạch hốc trống vô nghĩa của Version A, đoạn vách ngắn trắng cạnh khung cửa phòng tắm có thể khiến một số người dùng lần đầu nhầm nhẹ góc mở cửa giữa Foyer và Bathroom. | Ảnh hưởng nhẹ khả năng đọc bố cục đầu phòng; cần Owner xác nhận (`[NEEDS OWNER CONFIRMATION]`). |
| **GEO-03** | **Major** | **Dải sàn nhìn thấy được của `Bathroom` tương đối hẹp theo chiều dọc khung hình:** Do vách cutaway phía trước–phải giữ chiều cao trung bình che một phần sàn gần mép tường dưới, vùng sàn đá travertine lộ ra tạo thành dải chéo hẹp (`17,568 px²`) dù toàn bộ thiết bị (`vanity`, `toilet`, `shower`) vẫn đọc rõ. | Ảnh hưởng nhẹ kích thước vùng chạm trên màn hình nhỏ (cần đảm bảo nút pin `>= 44×44px` và danh sách chọn zone bên dưới trên mobile theo `INTERACTION_GUIDELINES.md`). |
| **GEO-04** | **Minor** | **Biểu tượng ngôi sao watermark của nền tảng Google Flow** tại góc dưới bên phải (`x ≈ 1450, y ≈ 740`). | Hoàn toàn nằm ngoài footprint và ngoài mọi hotspot; chỉ là vấn đề thẩm mỹ nền tối `#090B10` *(không xóa trong Task 08C-2.7 theo ràng buộc phạm vi)*. |
| **GEO-05** | **Minor** | **Phản chiếu nhẹ hình giường ngủ lên mặt kính đêm góc Bedroom.** | Không ảnh hưởng cấu trúc hay hotspot; mang tính thẩm mỹ vật liệu kính. |

---

## 4. Điểm cần Chủ dự án xác nhận (`[NEEDS OWNER CONFIRMATION]`)

1. **`[NEEDS OWNER CONFIRMATION — GEO-01]`:** Chủ dự án có **chấp nhận tạm hình học đường bao giật cấp phía bên phải của Version B** làm ảnh nền MVP Master 01 để tiến sang giai đoạn triển khai React Hotspot & Room Detail hay không? *(Nếu không chấp nhận, cần mở nhiệm vụ hiệu chỉnh hình học riêng thay vì tự suy đoán hoặc vẽ đè.)*
2. **`[NEEDS OWNER CONFIRMATION — GEO-02]`:** Xác nhận cánh cửa trắng tại `(726, 704)–(784, 668)` là **Bathroom Door** chính thức mở từ `Entrance Foyer`, và chấp nhận đoạn vách ngắn trắng bên trái khung cửa này (không cần chỉnh thêm).
3. **`[NEEDS OWNER CONFIRMATION — GEO-04]`:** Xác nhận phương án xử lý watermark ngôi sao nền tảng Google Flow ở góc dưới phải trước khi đưa ảnh vào `public/media/` ở giai đoạn production website.
4. **`[NEEDS OWNER CONFIRMATION — SCOPE]`:** Xác nhận phạm vi đa giác `bedroom` **có bao gồm khoảng sàn gỗ nhô trong góc kính vát (`x: 1126..1206, y: 412..496`)** như bản SVG hiện tại hay muốn cắt gọn phần bay kính đó khỏi vùng chọn `bedroom`.

---

## 5. Phân tách quyết định đã đủ căn cứ khóa vs. chưa khóa

| Nhóm quyết định | Trạng thái | Căn cứ cụ thể |
| :--- | :---: | :--- |
| **Hướng camera (`front-left → rear-right`, `40°–45°`, không lật gương)** | **Đủ căn cứ KHÓA** | Khớp 100% `Camera Orientation Standard [APPROVED]` trên Version B. |
| **Phân khu 3 zone bắt buộc (`bedroom`, `living-area`, `bathroom`) + `entrance-foyer` tham chiếu** | **Đủ căn cứ KHÓA** | Ranh giới sàn từng khu vực đọc rõ, tách biệt, 0 chồng lấn trên `1600×900`. |
| **Vị trí cửa chính (`Main Entrance Door`), tủ wardrobe âm tường và trục circulation chính** | **Đủ căn cứ KHÓA** | Thể hiện trực tiếp, rõ ràng, không mơ hồ trên ảnh Version B. |
| **Bộ tọa độ SVG Hotspot v1 cho ảnh Version B (`1600×900`)** | **Đủ căn cứ KHÓA *(gắn với Version B)*** | Đã đo bằng lưới 25px, kiểm chứng toán học (0 overlap, anchor nằm trong vùng) và kiểm chứng trực quan trên ảnh Preview. *(Nếu sau này thay đổi ảnh nền Version B sang Version C, phải hiệu chỉnh lại SVG theo quy tắc `MASTER_LAYOUT_TEMPLATE.md` Mục 4.)* |
| **Tính hoàn thiện cuối cùng của đường bao ngoại thất phía phải (`GEO-01`)** | **CHƯA KHÓA** | Chờ Owner phê duyệt chấp nhận Version B cho MVP hay yêu cầu chỉnh lại hình khối góc phải. |
| **Chi tiết đoạn vách lửng trắng cạnh cửa phòng tắm (`GEO-02`)** | **CHƯA KHÓA** | Chờ Owner xác nhận (`[NEEDS OWNER CONFIRMATION]`). |
| **Xử lý watermark nền tảng & bản ảnh cuối cùng vào `public/media/` (`GEO-04`)** | **CHƯA KHÓA** | Chờ quyết định Owner trước bước tích hợp production. |
