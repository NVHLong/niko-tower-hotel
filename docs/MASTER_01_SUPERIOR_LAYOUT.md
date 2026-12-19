# MASTER 01 — SUPERIOR LAYOUT SPECIFICATION (V2.1)

> **Trạng thái tài liệu:** Bản đồng bộ Camera Orientation Standard & hình học thích ứng NIKO Tower (`Draft v2.1 — [PROPOSED]` cho các giả định hình học/nội thất chi tiết; tuân thủ các quyết định `[APPROVED]` nêu tại Mục 0)  
> **Nền tảng áp dụng:** [MASTER_LAYOUT_TEMPLATE.md](./MASTER_LAYOUT_TEMPLATE.md) (v2.1), [FLOOR_EXPERIENCE_BLUEPRINT.md](./FLOOR_EXPERIENCE_BLUEPRINT.md), [ARCHITECTURAL_MASTER_REFERENCES.md](./ARCHITECTURAL_MASTER_REFERENCES.md), [DESIGN_DIRECTION.md](./DESIGN_DIRECTION.md), [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md)  
> **Quy ước nhãn trạng thái:** `[APPROVED]` · `[PROPOSED]` · `[PENDING OWNER APPROVAL]` · `[OPTIONAL / POST-MVP]`

---

## 0. Ranh giới quyết định đã duyệt và đề xuất hiệu chỉnh

- **`[APPROVED]` Quyết định nền tảng đã phê duyệt trước đây:**
  - **Master 01 là Superior** — tầng thử nghiệm đầu tiên để kiểm chứng Master Layout Template trước khi nhân rộng sang 4 Master Floors còn lại (`OD-03`).
  - Cá tính thiết kế: **Tinh giản, ấm áp, tối ưu diện tích; bố cục gọn gàng, tập trung công năng.**
  - Phong cách nội thất đã chọn cho Master 01: **Modern Warm Luxury** (*warm ivory & beige, walnut hoặc warm oak, cream marble hoặc travertine, champagne-gold accents tiết chế, warm indirect lighting `2700K–3000K`*).
  - Ba khu vực bắt buộc (`Mandatory zones`): **Bedroom**, **Living Area**, **Bathroom** (`Entrance` thể hiện rõ trong bố cục nhưng không bắt buộc là hotspot độc lập; không thêm optional zones trong bản thử nghiệm đầu tiên).
  - Giao diện web dùng **tiếng Anh (`OD-02`)**; trải nghiệm khám phá dùng **Web-Native Interaction Architecture** (React + SVG + CSS, không video tương tác); không dựng 3D thật; không sao chép mặt bằng căn hộ NIKO Tower.
- **`[APPROVED]` Tiêu chuẩn Camera mới được phê duyệt (v2.1):**
  - Áp dụng trực tiếp **Camera Orientation Standard** từ [MASTER_LAYOUT_TEMPLATE.md](./MASTER_LAYOUT_TEMPLATE.md) (Mục 2): camera đặt ngoài phòng ở phía **`front-left`**, nhìn chéo vào trong hướng về **`rear-right`**, góc chiếu **architectural axonometric / near-orthographic cutaway** nghiêng xuống khoảng **`40°–45°`**, giữ thẳng các trục đứng, không ép azimuth cứng và tuyệt đối không đảo gương.
- **`[PROPOSED]` / `[PENDING OWNER APPROVAL]` Giả định thị giác chờ kiểm chứng bằng ảnh:**
  - Chuyển từ hộp chữ nhật tách rời (`1:1.75`) ở v1.0 sang **đường bao thích ứng kiến trúc NIKO Tower (1 góc vát ngoại thất ghép 2 mảng kính phẳng)** kết hợp **lõi công năng nội thất vuông góc**; tỷ lệ tương đối làm việc khởi điểm **`~1:1.55`** *(chỉ là điểm khởi đầu đề xuất, không phải kích thước kiến trúc cố định và chưa được chứng minh từ ảnh tham khảo)*; hệ tọa độ SVG hotspot mang tính sơ bộ và chỉ hiệu chỉnh chính thức sau khi chọn ảnh Floor Overview cuối cùng.

---

## 1. Đánh giá lại hình học Master 01 — Building Geometry vs. Room Geometry `[PROPOSED]`

### 1.1. Building Geometry (Đường bao ngoại thất thích ứng NIKO Tower)
Đối chiếu các ảnh `MASTER REFERENCE` (`exterior/facade/p_4.jpg`, `exterior/surrounding/p_11.jpg`, `architecture/details/p_13.jpg`), dấu ấn dễ nhận biết nhất của NIKO Tower là **góc bo/vát đặc trưng ở mặt đứng hướng phố**.
- **Phương án áp dụng cho Master 01 (`Archetype A — Faceted / Chamfered Corner Envelope`):**
  - Ba cạnh chính của mặt bằng giữ thẳng vuông góc để hòa vào lưới kết cấu thân tháp.
  - **Góc ngoài phía cuối phòng (góc tiếp giáp Bedroom & mặt đứng ngoài)** được **vát chéo gọn bằng 2 mặt kính phẳng ghép góc** (tạo đường bao 5 cạnh sạch ở tầng sàn) thay vì cắt vuông cộc lốc như một hình chữ nhật độc lập.
  - **Không bắt buộc kính cong thật:** Dùng 2 mảng kính phẳng kịch trần ghép góc qua thanh đố đồng tối (dark bronze mullions) vừa gợi nhắc rõ kiến trúc góc NIKO Tower trong Floor Overview, vừa đảm bảo Nano Banana render thẳng, không méo phối cảnh.

### 1.2. Room Geometry (Lõi công năng nội thất vuông góc)
- Toàn bộ nội thất và vách ngăn bên trong **giữ vuông góc `90°`**, **không** ép giường, sofa hay vách phòng tắm phải uốn cong theo góc vát ngoài:
  1. **Entrance Foyer *(khu vực tiếp cận, không phải hotspot độc lập)*:** Nằm ở góc Trái–Trước (`U: 0%–38%`, `V: 0%–32%`), có cửa chính `Entrance Door` dễ nhận diện, tủ áo âm tường/hộc hành lý gọn sát tường Trái–Sau và trục đi thẳng thông suốt không góc chết.
  2. **Zone 1 — `Bathroom` *(Mandatory)*:** Nằm tách biệt gọn gần Entrance ở góc Phải–Trước (`U: 38%–100%`, `V: 0%–32%`), vách ngăn vuông góc cắt cutaway trung bình (`~35%–40%`), gồm bệ rửa mặt đá kem liền khối + gương đèn hắt ấm, bồn cầu tối giản và buồng tắm mưa vách kính trong.
  3. **Zone 2 — `Living Area` *(Mandatory)*:** Khu trung tâm mở (`U: 0%–100%`, `V: 32%–65%`) kết nối trực tiếp Entrance/Bathroom với Bedroom — sofa 2 chỗ lưng thấp, bàn trà tròn đá cream marble/travertine, kệ console mảnh sát tường Trái–Sau, mặt sàn thoáng không trải thảm phủ kín.
  4. **Zone 3 — `Bedroom` *(Mandatory)*:** Phía cuối phòng (`U: 0%–100%`, `V: 65%–100%`, ôm gọn góc vát kính ngoài), giường King đặt vuông góc tựa tường Trái–Sau hướng trực diện về phía góc kính toàn cảnh và đường chân trời đêm dịu, kèm 2 tab đầu giường + đèn ánh sáng ấm `2700K–3000K`.

### 1.3. Đánh giá lại tỷ lệ `Width : Depth`
- Bỏ ràng buộc `1 : 1.75` cũ (quá dài hẹp cho một phòng có góc vát kiến trúc).
- **Tỷ lệ tương đối làm việc đề xuất cho bản thử nghiệm Master 01:** khoảng **`1.0 : 1.55`** (`[PROPOSED]` — chỉ là tỷ lệ bố cục thị giác cho ảnh isometric `16:9`, **không** phải kích thước kiến trúc thực tế).
- **Thông số chưa đủ dữ liệu (cần xác nhận sau khi có ảnh kiểm chứng):** Độ rộng thực tế từng phân khu tính theo mét, chiều cao trần thực tế, độ sâu chính xác của cạnh vát ngoài và số tầng (`floorNumber`) cụ thể của Master 01 trong tòa nhà.

### 1.4. Sơ đồ mặt bằng hiệu chỉnh (Building Geometry vát góc + Room Geometry vuông góc)

```text
  V=100%  ┌========= MAIN WINDOW PANE =========╲
          │  ┌──────────────┐                   ╲  CHAMFERED
          │  │              │      BEDROOM       ╲ GLASS CORNER
          │  │   KING BED   │  (V: 65% -> 100%)   ╲ (2 flat panes)
          │  │ (Headboard   │                      │
          │  │  on U=0%)    │  [Open Floor/View]   │ V=78%
  V=65%   ├──┴──────────────┴ - - - - - - - - - - ─┤
          │  ↑ [Slim Console]                      │
          │  │                   ┌────────────┐    │
          │  │    LIVING AREA    │ Compact    │    │
          │  │   (V: 32% -> 65%) │ Lounge Sofa│    │
          │  │  [Round Table]    └────────────┘    │
  V=32%   ├──┼──────────────┬──────────────────────┤
          │  │ [Wardrobe]   │ [Vanity + Mirror]    │
          │  │   ENTRANCE   │     BATHROOM         │
          │  │    FOYER     │[Door] (U: 38%->100%) │
          │  │ (Access only)│[WC] [Glass Shower]   │
  V=0%    └──┴==[ENTRANCE]==┴──────────────────────┘
         U=0%              U=38%                 U=100%
     (Full-Height Wall)                     (Cutaway Edge)
```

---

## 2. Định hướng nội thất — Modern Warm Luxury `[APPROVED: Style Direction]` / `[PROPOSED: Detailing]`

- **Bảng màu & vật liệu chủ đạo:**
  - Tường & bề mặt nền: **Warm ivory & beige** (sơn hiệu ứng vữa mịn/plaster kết hợp mảng gỗ ốp rãnh dọc tiết chế).
  - Sàn & đồ gỗ: **Walnut hoặc warm oak** bề mặt mờ (mặt sàn thông thoáng ở Living Area và Bedroom để sẵn sàng cho bước `OD-05` Floor Material Switcher).
  - Đá tự nhiên: **Cream marble hoặc travertine** cho phòng tắm (sàn, vách lavabo) và mặt bàn trà.
  - Kim loại nhấn: **Champagne-gold accents tiết chế** (viền gương, tay nắm, chân đèn, nẹp mảnh — không lạm dụng diện tích vàng lớn).
  - Ánh sáng: **Warm indirect lighting `2700K–3000K`** (hắt đầu giường, hắt gương phòng tắm, hắt tủ foyer, đèn ngủ dịu); ngoài mặt kính vát là nền thành phố đêm dịu đồng bộ **Golden Luxury**.
- **Tham chiếu cảm hứng (`INSPIRATION ONLY`):** Đối chiếu cảm giác vật liệu ấm từ `p_26.jpg`, `p_27.jpg`, `p_22.jpg`, `p_37.jpg` trong [ARCHITECTURAL_MASTER_REFERENCES.md](./ARCHITECTURAL_MASTER_REFERENCES.md); tuyệt đối không sao chép mặt bằng căn hộ.

---

## 3. Tọa độ Hotspot SVG mới (`0–100%`, đã tính lại cho hình học v2.0) `[PROPOSED]`

*(Không giữ nguyên tọa độ hình chữ nhật `1:1.75` của v1.0. Tọa độ dưới đây được tính lại theo khối 5 cạnh vát góc `~1:1.55` trên `viewBox="0 0 100 100"`, đã kiểm chứng toán học: lồi (`convex = true`), nằm trong Safe Bounds `[10..90]`, tâm `anchor` nằm trong vùng thoáng không che đồ chính, và `overlap = false`.)*

| Zone ID | Nhãn UI (`OD-02`: English) | Loại Zone | SVG `polygonPoints` mới (`0–100%`, đã tách khe) | Điểm neo Pin `anchor` | Ảnh Room Detail (`public/media/`) |
| :--- | :--- | :---: | :--- | :---: | :--- |
| `bathroom` | `Bathroom` | `mandatory` | `29.8,65.6 44.9,80.2 57.2,70.0 42.1,55.4` | `(43.5%, 67.8%)` | `master-01-zone-bathroom.webp` |
| `living-area` | `Living Area` | `mandatory` | `33.1,45.4 57.8,69.2 70.7,58.6 46.0,34.8` | `(51.9%, 52.0%)` | `master-01-zone-living-area.webp` |
| `bedroom` | `Bedroom` *(5 đỉnh ôm góc vát)* | `mandatory` | `46.7,34.3 71.4,58.0 76.5,53.9 78.1,40.1 60.3,23.0` | `(66.6%, 41.9%)` | `master-01-zone-bedroom.webp` |

### Mốc tham chiếu phi-hotspot (Đối chiếu kiểm định ảnh Floor Overview)
- **Full Chamfered Shell:** `(19.0, 56.0) → (45.0, 81.0) → (77.0, 54.5) → (78.7, 40.0) → (60.0, 22.0)`
- **Entrance Foyer *(không phải hotspot độc lập)*:** `(19.0, 56.0) → (28.9, 65.5) → (42.0, 54.6) → (32.1, 45.1)` · `Entrance Door`: `(23.9%, 60.8%)`
- **Bathroom Door:** `(36.3%, 59.4%)`
- **Faceted Corner Window Wall (2 mảng kính phẳng ghép góc):** `(60.0, 22.0) → (78.7, 40.0) → (77.0, 54.5)`

*(Lưu ý quan trọng: Các tọa độ trên là **baseline sơ bộ** phục vụ thiết kế kỹ thuật. Tọa độ SVG polygon thực tế **chỉ được hiệu chỉnh chính thức (`Post-Selection Calibration Pass`) sau khi ảnh `master-01-overview.webp` cuối cùng được chọn và phê duyệt**, sau đó lưu tách biệt trong file dữ liệu `src/data/`.)*

---

## 4. Camera Composition (tuân thủ Camera Orientation Standard) & Kế hoạch 4 ảnh cho Master 01

### 4.1. Đặc tả Camera & Bố cục cụ thể cho Master 01 Floor Overview (`[APPROVED: Camera Standard]` / `[PROPOSED: Cutaway Detailing]`)
- **Vị trí & hướng nhìn (`[APPROVED]`):** Camera đặt bên ngoài suite ở phía **`front-left`**, nhìn chéo vào trong hướng về phía **`rear-right`**; tuyệt đối **không** đảo gương (no mirroring) và không để công cụ sinh ảnh tự đổi góc nhìn.
- **Phép chiếu & góc nghiêng (`[APPROVED]`):** **Architectural axonometric / near-orthographic cutaway**, góc nhìn nghiêng xuống khoảng **`40°–45°`** so với phương ngang; tránh tụ phối cảnh mạnh, giữ thẳng các đường kiến trúc thẳng đứng; không ép con số azimuth cứng.
- **Ánh xạ bố cục trên ảnh `16:9` (`[APPROVED]`):**
  - `Entrance Foyer`: **foreground, left side** (cửa vào mở rõ từ phía hành lang ngoài, lối đi thông thoáng dẫn thẳng vào Living Area).
  - `Bathroom`: **foreground, right side** (tách biệt gọn, thấy rõ đủ `vanity`, `toilet` và `glass shower enclosure` không chồng lấn).
  - `Living Area`: **central area** (không gian mở kết nối mượt giữa đầu phòng và Bedroom).
  - `Bedroom`: **far end, toward rear/right** (giường King tựa tường đặc phía sau–trái, hướng nhìn ra mặt kính góc).
  - `Chamfered panoramic corner glazing` *(giả định hình học đang kiểm chứng)*: **far/rear-right area**, gồm **2 tấm kính phẳng riêng biệt** gặp nhau sắc nét tại duy nhất 1 góc vát ngoại thất (không thêm góc vát phụ, không kính cong).
- **Quy tắc cắt vách (`[APPROVED]` + `[PROPOSED]`):**
  - Tường gần camera (`front-left` & `front-right` dọc Bathroom → Living Area): cắt thấp (`~15%–20%`) để lộ hoàn toàn cửa vào, lối đi, mặt sàn và ranh giới zone.
  - Tường xa (tường đặc `back-left` và 2 mảng kính góc `rear-right`): giữ **Full-Height** ở những đoạn không che thông tin không gian trọng yếu.
  - Vách ngăn `Bathroom`: giữ dấu hiệu riêng tư (`~35%–40%` gợi ý) nhưng đảm bảo nhìn rõ toàn bộ thiết bị phòng tắm và không che `Living Area`.
  - Không có sàn trần hoặc mái che khuất tổng thể.

### 4.2. Kế hoạch 4 ảnh cho Master 01 (Nano Banana — Chưa sinh ảnh ở Task 08C-1.1) `[PROPOSED]`

| # | Tên file (`public/media/`) | Vai trò & góc máy | Quy tắc nhất quán với Floor Overview & Room Detail |
| :-: | :--- | :--- | :--- |
| **1** | `master-01-overview.webp` | **Ảnh Kiểm chứng & Ảnh Neo (Tạo đầu tiên):** `16:9` Architectural Axonometric / Near-Orthographic Cutaway tuân thủ **Camera Orientation Standard** (`front-left` → `rear-right`, góc nghiêng xuống `~40°–45°`, không đảo gương), nền tối `#090B10` | Thể hiện 1 khối mặt bằng khép kín đồng nhất với **duy nhất 1 góc vát 2 mảng kính phẳng** ở `rear-right` Bedroom; đọc rõ Entrance, Bathroom, Living Area, Bedroom; sàn lộ thoáng; **không chữ, không hotspot, không người**. |
| **2** | `master-01-zone-bedroom.webp` | **Room Detail — Bedroom:** Eye-level (`~1.5m`, `24–28mm`), nhìn từ biên Living Area về giường King & mảng kính đêm | Chỉ triển khai **sau khi** `master-01-overview.webp` đạt kiểm chứng; liên tục màu gỗ/vải/ánh sáng `2700K–3000K`; **không bắt buộc tái tạo chính xác 100% góc vát hình học** như ảnh Overview nếu mặt kính phẳng sạch ổn định hơn; lộ sàn thoáng `25%–35%`. |
| **3** | `master-01-zone-living-area.webp` | **Room Detail — Living Area:** Eye-level (`~1.5m`, `24–28mm`), nhìn chéo qua sofa/bàn trà hướng nhẹ về Bedroom | Reference từ `master-01-overview.webp` + `master-01-zone-bedroom.webp` để khóa tông sàn gỗ & đèn ấm; lộ sàn thoáng `25%–35%`. |
| **4** | `master-01-zone-bathroom.webp` | **Room Detail — Bathroom:** Eye-level (`~1.5m`, `24mm`), nhìn từ lối vào Bathroom vào bệ đá kem, gương hắt sáng & buồng tắm kính | Reference từ `master-01-overview.webp` để giữ đồng bộ đá travertine/cream marble, kim loại champagne mờ và đèn ấm. |

- **Phạm vi MVP:** Chỉ cần **1 góc ảnh phối cảnh đại diện cho mỗi khu vực** (tổng 4 ảnh baseline cho Master 01; chưa sinh ảnh biến thể sàn cho tới khi chốt `OD-05`).
- **Tách biệt hoàn toàn khỏi video tương tác:** Việc chuyển từ Floor Selector → Floor Overview → từng Room Detail và quay lại Overview thực hiện 100% bằng **CSS transform + crossfade + React state** (xem [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md)), không sinh video chuyển cảnh bằng Google Flow.

---

## 5. Lịch sử thay đổi (Changelog)

| Phiên bản | Trạng thái | Tóm tắt thay đổi chính |
| :--- | :---: | :--- |
| **v1.0** | Historical | Bố cục thử nghiệm ban đầu dạng hộp chữ nhật `1:1.75` với 3 zone bắt buộc và 4 ảnh mục tiêu. |
| **v2.0** | Historical | Hiệu chỉnh sang Building Geometry vát góc 2 mảng kính phẳng + Room Geometry vuông góc (`~1:1.55` đề xuất), tính lại baseline SVG hotspots và đồng bộ Web-Native Interaction. |
| **v2.1** | Current | Đồng bộ hoàn toàn đặc tả camera và bố cục Master 01 theo **Camera Orientation Standard (`[APPROVED]`)** (`front-left` nhìn chéo về `rear-right`, nghiêng xuống `~40°–45°`, không ép azimuth cứng, không đảo gương); làm rõ mốc hiệu chỉnh SVG chỉ thực hiện sau khi chọn ảnh cuối cùng. |
