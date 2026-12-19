# MASTER 01 SUPERIOR — ROOM DETAIL GENERATION BRIEF: LIVING AREA

> **Dự án:** NIKO TOWER HOTEL *(khách sạn giả định lấy cảm hứng kiến trúc từ NIKO Tower)*  
> **Phân khu:** **Master 01 — Superior · Zone 2: Living Area (`living-area`)**  
> **Trạng thái tài liệu:** `Draft v1.0 — [PROPOSED]` *(chờ Project Director phê duyệt trước khi đưa vào Google Flow; **chưa gọi Google Flow và chưa sinh ảnh**)*  
> **Tệp ảnh đầu ra mục tiêu (sau khi sinh & duyệt):** `references/generated/master-01/MASTER_01_LIVING_DETAIL_V1.webp` → tích hợp web: `public/media/master-01-zone-living-area.webp`  
> **Cấu hình Google Flow đề xuất:** `Nano Banana 3` · `Image (i2i / Reference-guided)` · `2K` · `16:9 Landscape` · `Count: 1` · `Thinking: Medium` · `Auto-translate: false`  
> **Nguồn tham chiếu bắt buộc:** [MASTER_01_SUPERIOR_VB.webp](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_VB.webp), [MASTER_01_GEOMETRY_LOCK.md](./MASTER_01_GEOMETRY_LOCK.md), [MASTER_01_HOTSPOT_MAPPING.md](./MASTER_01_HOTSPOT_MAPPING.md), [MASTER_LAYOUT_TEMPLATE.md](./MASTER_LAYOUT_TEMPLATE.md), [MASTER_01_SUPERIOR_LAYOUT.md](./MASTER_01_SUPERIOR_LAYOUT.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md)

---

## 1. Mục tiêu hình ảnh

Tạo **một (01) ảnh phối cảnh kiến trúc nội thất photorealistic tỷ lệ `16:9` (ưu tiên `2K`)** cho khu vực **Living Area** thuộc **Master 01 — Superior**, dùng làm ảnh **Room Detail** khi người dùng chọn hotspot `Living Area` trên Floor Overview:

- Trình bày **góc nhìn ngang tầm mắt (eye-level) hoàn toàn độc lập** cho không gian tiếp khách trung tâm theo phong cách **Modern Warm Luxury**, **không** phải ảnh crop hoặc phóng to từ Floor Overview.
- Làm nổi bật cặp tâm điểm nội thất đã khóa từ Version B: **sofa màu ivory/cream** lưng thấp mềm mại và **bàn trà đá tự nhiên sáng màu hình dáng mềm mại**, đặt đối diện **kệ console gỗ walnut mảnh** trên nền **sàn gỗ walnut/warm oak** đồng nhất tuyệt đối với `Bedroom`.
- Thể hiện rõ **kết nối thị giác thông thoáng từ Living Area sang Bedroom** (không dựng vách kín ngăn phòng) và thoáng thấy sắc ánh sáng ấm cùng cửa kính thành phố đêm ở chiều sâu phía sau.
- **Tuyệt đối không tự thêm khu vực chức năng mới** (không bàn ăn, không bàn làm việc, không quầy bar/bếp, không ghế đơn dư thừa) và giữ mặt sàn tiền cảnh thoáng (`~25%–35%` đáy khung hình) cho tương thích `OD-05`.

---

## 2. Quan hệ với Floor Overview Version B & Bộ ảnh tham chiếu

### 2.1. Vị trí & Liên kết không gian với `MASTER_01_SUPERIOR_VB.webp`
- Trong **Floor Overview Version B**, `Living Area` là khu vực mở trung tâm (`living-area`, anchor `(754, 492)` trên `1600×900`), đóng vai trò cầu nối liền mạch giữa `Entrance Foyer` (phía trước–trái) và `Bedroom` (phía sau–phải).
- Bố cục vách và nội thất trực tiếp kế thừa từ **Version B**:
  1. **Bên phải khung nhìn (giáp vách ngăn Bathroom):** Bức tường vữa mịn màu warm ivory/beige ngăn kín sang `Bathroom`; lưng **sofa bouclé màu ivory/cream** (2–2.5 chỗ gọn, tay vịn bo mềm, kèm 2 gối tựa đồng tông) đặt áp gọn dọc vách này và quay mặt về phía tường đối diện.
  2. **Trung tâm tiền – trung cảnh:** **Bàn trà tròn mặt đá cream travertine / limestone** cạnh bo mềm và chân trụ đá gọn đặt trước sofa trực tiếp trên sàn gỗ (không trải thảm che kín sàn).
  3. **Bên trái khung nhìn (tường đặc `back-left`):** Tường vữa mịn màu warm ivory tối giản, đặt **kệ console thấp bằng gỗ walnut** mảnh, cửa phẳng/rãnh tinh giản, chân kim loại tối mảnh (khớp chính xác tủ console trên tường trái trong Version B).
  4. **Chiều sâu hậu cảnh (kết nối sang Bedroom):** Không gian mở thông thẳng không cửa ngăn sang `Bedroom` phía xa: nhìn thấy tự nhiên một phần **mảng tường đầu giường ốp gỗ nan dọc phát sáng hắt ấm**, **một góc giường King bọc vải kem**, đèn ngủ ấm và một phần **hệ kính góc đố đồng tối mở ra ánh đèn thành phố đêm**.
  5. **Sàn gỗ liên tục:** Sàn gỗ ván rộng tông **walnut / warm oak** hoàn thiện mờ chạy thẳng một mạch không đổi hướng ván từ `Living Area` vào `Bedroom`.

### 2.2. Bộ ảnh tham chiếu khuyến nghị khi chạy Google Flow
| Thứ tự | Đường dẫn tương đối | Vai trò | Lưu ý áp dụng |
| :-: | :--- | :--- | :--- |
| **1 (Bắt buộc)** | `references/generated/master-01/MASTER_01_SUPERIOR_VB.webp` | **Primary Layout & Furniture Anchor** | Khóa đúng bố trí sofa ivory, bàn trà tròn đá sáng màu, kệ console walnut bên trái, vách ngăn Bathroom bên phải và trục mở thẳng sang Bedroom. **Không** giữ góc nhìn isometric cutaway hay nền đen studio. |
| **2 (Khuyến nghị mạnh)** | `references/generated/master-01/MASTER_01_BEDROOM_DETAIL_V1.webp` *(sau khi Bedroom Detail được sinh & duyệt)* | **Cross-Zone Material & Lighting Lock** | Khóa đồng bộ 100% sắc độ sàn gỗ walnut/warm oak, tông sơn tường ivory/beige, chi tiết đầu giường gỗ nan dọc nhìn thấy ở hậu cảnh và nhiệt độ màu `2700K–3000K` giữa `Bedroom` và `Living Area`. |

> **Lưu ý quy trình:** Nếu được phép chạy theo đúng thứ tự khuyến nghị tại `MASTER_01_SUPERIOR_LAYOUT.md` §4.2, hãy duyệt `Bedroom Detail` trước rồi đính kèm cả hai ảnh trên khi tạo `Living Area Detail` để triệt tiêu độ lệch màu sàn gỗ giữa hai góc phòng thông nhau.

---

## 3. Góc máy và bố cục (Camera & Composition)

- **Chiều cao & vị trí đặt máy:** Góc nhìn **ngang tầm mắt (`eye-level`, cao khoảng `1.45m–1.50m`)**, đặt gần ranh giới chuyển tiếp từ **Entrance Foyer** nhìn chếch nhẹ dọc theo trục mở của **Living Area** hướng về **Bedroom**.
- **Ống kính & kỷ luật đường thẳng:** Ống kính kiến trúc **`24mm–28mm` tilt-shift**, bảo đảm mọi cạnh đứng (mép tường vữa, góc vách Bathroom, cạnh tủ console, nan gỗ đầu giường ở xa, thanh đố kính) **thẳng đứng tuyệt đối**, không méo biên.
- **Tỷ lệ khung hình:** **`16:9` landscape** (độ phân giải mục tiêu **`2K`**).
- **Phân bổ thị giác trong khung hình:**
  - **Trung tâm – Phải (Primary Focal Point):** **Sofa màu ivory/cream** lưng thấp mềm mại kết hợp **bàn trà đá sáng màu bo tròn** nổi bật dưới ánh sáng ấm dịu.
  - **Trái (Architectural Counterbalance):** Bức tường vữa mịn warm ivory kèm **kệ console gỗ walnut mảnh** giữ độ thoáng và tính đối xứng kiến trúc gọn gàng (không nhồi tranh ảnh hay tivi lớn làm mất vẻ tinh giản).
  - **Hậu cảnh xa (Spatial Depth):** Nhịp chuyển mở tự nhiên sang **Bedroom** với mảng gỗ nan dọc hắt sáng ấm, góc giường King và ánh đèn thành phố đêm dịu phía sau khung kính đố đồng tối.
  - **Tiền cảnh đáy khung (`~25%–35%` chiều cao ảnh):** Bề mặt **sàn gỗ walnut / warm oak** mở rộng, sạch, không thảm lớn che khuất, sẵn sàng cho `OD-05`.

---

## 4. Nội thất và vật liệu (Furniture & Materials — Modern Warm Luxury)

- **Sofa chính:** Sofa 2–2.5 chỗ dáng gọn, lưng thấp, tay vịn uốn bo nhẹ mềm mại bọc vải **bouclé / linen dệt mịn màu warm ivory / cream**, đi kèm 2 gối tựa tối giản cùng bảng màu ivory–warm beige.
- **Bàn trà:** Bàn trà thấp **hình tròn / hình hữu cơ bo mềm** bằng **đá travertine kem sáng hoặc limestone mờ** (vân đá tự nhiên nhẹ, không bóng loáng giả tạo), mặt bàn sạch tối giản (giữ trống hoàn toàn hoặc tối đa không bày vật vụn gây rối).
- **Kệ console walnut:** Kệ thấp dài dáng thanh mảnh bằng **gỗ walnut ấm** đồng tông với vách nan gỗ đầu giường và sàn phòng, đặt sát tường trái với chân mảnh màu đồng tối / đen mờ tinh gọn.
- **Tường & trần:** Tường hoàn thiện sơn vữa mịn màu **warm ivory & soft beige** tạo cảm giác tĩnh tại; trần phẳng màu ngà ấm có khe hắt sáng kiến trúc mảnh và đèn downlight âm trần kín đáo.
- **Sàn phòng:** **Sàn gỗ ván rộng tông walnut / warm oak** bề mặt matte satin đồng nhất tuyệt đối với `Bedroom` và `MASTER_01_SUPERIOR_VB.webp`; **không phủ thảm lớn** che sàn.
- **Kim loại nhấn:** Chi tiết **brushed champagne-gold** cực tiết chế (nếu có nẹp mảnh hoặc chân đèn hắt tinh tế), giữ tổng thể điềm tĩnh, hiện đại và tiết chế.

---

## 5. Ánh sáng (Lighting & Atmosphere)

- **Nhiệt độ màu chủ đạo:** Ánh sáng gián tiếp ấm **`2700K–3000K`** nhất quán hoàn toàn với `Bedroom Detail` và `Floor Overview Version B`.
- **Phân lớp ánh sáng:**
  1. *Soft architectural ceiling cove / recessed wash:* Ánh sáng hắt trần dịu nhẹ phủ đều bề mặt tường vữa ivory, tạo vùng chuyển sáng–tối tinh tế dọc kệ walnut và lưng sofa.
  2. *Focused warm downlight accent:* Nguồn sáng âm trần công suất dịu tạo khối nhẹ cho bề mặt vải bouclé của sofa và vân đá mờ trên bàn trà travertine.
  3. *Depth warm glow from Bedroom:* Ánh sáng gián tiếp từ vách gỗ nan dọc và đèn ngủ của `Bedroom` ở hậu cảnh tạo chiều sâu ấm áp hút mắt, tương phản êm dịu với ánh sáng đô thị ban đêm ngoài kính góc.
- **Bầu không khí:** Ấm cúng, tinh giản, thoáng đãng, sang trọng chuẩn boutique 5 sao vào buổi tối; không chói, không ánh sáng ban ngày trắng lạnh, không tạo hiệu ứng rọi sân khấu kịch tính.

---

## 6. Prompt tiếng Anh hoàn chỉnh (Ready to Paste into Google Flow)

```text
Create ONE ultra-photorealistic 16:9 landscape architectural interior photograph of the central Living Area inside a compact luxury hotel suite ("Master 01 — Superior") for NIKO TOWER HOTEL, styled in Modern Warm Luxury at night.

REFERENCE CONTINUITY INSTRUCTIONS:
- Use the attached Floor Overview image (MASTER_01_SUPERIOR_VB.webp) as the primary spatial, furniture, and material anchor for this exact suite (and if the approved Bedroom Detail image is also attached, lock the exact walnut/warm oak wood flooring tone, warm plaster walls, fluted headboard detail, and 2700K–3000K lighting mood to it).
- Do NOT render an elevated isometric cutaway, missing walls, missing ceiling, or dark studio void. Render a true eye-level interior architectural photograph from inside the real enclosed suite with a finished ceiling.

CAMERA & COMPOSITION:
- True eye-level architectural photography (camera height approximately 1.45m–1.5m), shot on a 24mm–28mm architectural tilt-shift lens with strictly straight vertical lines and calm, undistorted perspective.
- Camera positioned near the Entrance Foyer threshold looking down the open central lounge axis toward the Bedroom in the background.
- Compose the compact ivory/cream sofa and sculpted round light-cream stone coffee table as the central-right focal anchor, balanced by the slim low walnut console along the clean warm ivory plaster wall on the left, with an unobstructed visual sightline directly into the warmly lit Bedroom beyond.
- Keep approximately 25%–35% of the lower foreground cleanly showing the uncluttered wide-plank warm wood floor with generous walking clearance.

LIVING AREA ARCHITECTURE & FURNITURE (LOCKED TO FLOOR OVERVIEW — NO NEW ZONES):
- Sofa: One compact, low-back contemporary lounge sofa with softly rounded arms upholstered in tactile warm ivory/cream bouclé fabric and two matching understated ivory/beige cushions, positioned neatly against the smooth warm ivory right-hand partition wall (the wall enclosing the Bathroom).
- Coffee Table: One low round light-cream matte travertine / limestone coffee table with softly rounded organic edges and a clean architectural stone base, centered naturally in front of the sofa directly on the wood floor (keep tabletop clean and uncluttered).
- Wall Console: One sleek, low-profile warm walnut wood console with slim dark architectural legs positioned flush against the smooth warm ivory plaster wall on the left, matching the walnut wood tones of the Bedroom.
- Visual Connection to Bedroom (Background Depth): Open, partition-free transition into the adjacent Bedroom visible in the deeper background—showing a refined partial view of the vertical fluted walnut headboard wall with warm linear cove glow, the foot/corner of the warm ivory king bed, soft bedside lamp glow, and a subtle glimpse of the dark-bronze panoramic corner glazing with muted nighttime city lights outside.
- Flooring & Ceiling: Continuous wide-plank matte walnut / warm oak wood flooring running seamlessly from the Living Area foreground straight into the Bedroom (NO oversized rug covering the floor). Clean minimalist warm ivory ceiling with subtle recessed architectural lighting and discreet linear warm cove glow (NO heavy chandelier).
- Strict Scope Discipline: Do NOT add any extra functional zones—NO dining table, NO work desk, NO armchair clutter, NO kitchen/bar counter, and NO oversized wall-mounted TV dominating the plaster wall.

LIGHTING & ATMOSPHERE:
- Calm, refined warm indirect architectural lighting strictly at 2700K–3000K: gentle warm ceiling cove wash, soft recessed architectural accents modeling the bouclé sofa texture and matte travertine stone, and inviting warm glow extending from the Bedroom beyond.
- Understated brushed champagne-gold micro-accents only. Authentic matte plaster, fine walnut grain, tactile bouclé weave, and natural soft floor reflections.
```

---

## 7. Negative Prompt (Exclusion Instructions — Ready to Paste)

```text
Do NOT include any text, labels, room names, numbers, dimensions, legends, hotspot pins, UI overlays, watermarks, logos, or star icons. Do NOT include any people, human figures, pets, coffee cups, books, magazines, trays, floral arrangements, potted plants, sculptures, or cluttered props. Do NOT render an isometric view, top-down cutaway, dollhouse view, open ceiling, or dark floating studio background. Do NOT crop or zoom into the Floor Overview image. Do NOT add new functional zones or extra furniture: NO dining table, NO dining chairs, NO office desk, NO extra armchairs, NO ottomans, NO kitchen, NO minibar counter, NO fireplace, NO tall room divider closing off the Bedroom, and NO large wall-mounted TV. Do NOT cover the wood floor with an oversized rug. Do NOT use curved interior walls, glossy black marble, ornate moldings, heavy chandeliers, bright shiny gold panels, or cold daytime lighting. Do NOT distort vertical architectural lines or create wide-angle fisheye bending. Do NOT copy external reference apartment interiors.
```

---

## 8. Checklist nghiệm thu ảnh (QC Checklist — Living Area Detail)

Ảnh `Living Area Detail` chỉ đạt nghiệm thu khi vượt qua toàn bộ **8 tiêu chí** dưới đây:

| # | Hạng mục kiểm tra | Tiêu chuẩn PASS |
| :-: | :--- | :--- |
| **1** | **Đúng phối cảnh nội thất độc lập (`16:9`, `2K`)** | Góc nhìn ngang tầm mắt (`eye-level`) thật bên trong không gian có trần hoàn chỉnh; **không** phải crop/phóng to từ Floor Overview; đường thẳng đứng chuẩn kiến trúc. |
| **2** | **Sofa ivory/cream & bàn trà đá sáng dáng mềm** | Sofa màu ivory/cream dáng gọn mềm mại và bàn trà đá sáng màu (travertine/limestone) hình dáng tròn/bo mềm hiển thị rõ làm tâm điểm chính. |
| **3** | **Kệ console walnut & đồng nhất vật liệu với Bedroom** | Kệ console walnut bên tường trái, sàn gỗ ván rộng tông walnut/warm oak và tường sơn vữa ivory/beige đồng bộ màu sắc – chất liệu với `Bedroom` và `Version B`. |
| **4** | **Kết nối thị giác tự nhiên với Bedroom** | Nhìn thấy sự thông thoáng nối thẳng sang không gian `Bedroom` ở chiều sâu hậu cảnh (vách gỗ nan dọc, góc giường hoặc ánh đèn ấm/cửa kính đêm) mà không có vách ngăn đóng kín sai bố cục. |
| **5** | **Không thêm khu vực chức năng mới** | Hoàn toàn không tự thêm bàn ăn, bàn làm việc, quầy bếp, ghế bành dư thừa hay đồ trang trí lộn xộn. |
| **6** | **Mặt sàn tiền cảnh thoáng (`OD-05` ready)** | Khoảng `~25%–35%` đáy khung hình lộ rõ sàn gỗ thoáng, không phủ thảm lớn che sàn. |
| **7** | **Ánh sáng ấm `2700K–3000K` đồng bộ** | Ánh sáng gián tiếp ấm dịu, cân bằng phơi sáng, không ánh sáng ban ngày trắng lạnh, giữ đúng tinh thần Modern Warm Luxury ban đêm. |
| **8** | **Sạch tuyệt đối theo Negative Prompt** | 0 chữ, 0 nhãn/UI/legend, 0 người, 0 lỗi hình học/méo vật thể, không có watermark/biểu tượng lạ (ghi nhận rõ nếu nền tảng chèn dấu góc). |
