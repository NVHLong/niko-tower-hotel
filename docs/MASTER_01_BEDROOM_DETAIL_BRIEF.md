# MASTER 01 SUPERIOR — ROOM DETAIL GENERATION BRIEF: BEDROOM

> **Dự án:** NIKO TOWER HOTEL *(khách sạn giả định lấy cảm hứng kiến trúc từ NIKO Tower)*  
> **Phân khu:** **Master 01 — Superior · Zone 1: Bedroom (`bedroom`)**  
> **Trạng thái tài liệu:** `Draft v1.0 — [PROPOSED]` *(chờ Project Director phê duyệt trước khi đưa vào Google Flow; **chưa gọi Google Flow và chưa sinh ảnh**)*  
> **Tệp ảnh đầu ra mục tiêu (sau khi sinh & duyệt):** `references/generated/master-01/MASTER_01_BEDROOM_DETAIL_V1.webp` → tích hợp web: `public/media/master-01-zone-bedroom.webp`  
> **Cấu hình Google Flow đề xuất:** `Nano Banana 3` · `Image (i2i / Reference-guided)` · `2K` · `16:9 Landscape` · `Count: 1` · `Thinking: Medium` · `Auto-translate: false`  
> **Nguồn tham chiếu bắt buộc:** [MASTER_01_SUPERIOR_VB.webp](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_VB.webp), [MASTER_01_GEOMETRY_LOCK.md](./MASTER_01_GEOMETRY_LOCK.md), [MASTER_01_HOTSPOT_MAPPING.md](./MASTER_01_HOTSPOT_MAPPING.md), [MASTER_LAYOUT_TEMPLATE.md](./MASTER_LAYOUT_TEMPLATE.md), [MASTER_01_SUPERIOR_LAYOUT.md](./MASTER_01_SUPERIOR_LAYOUT.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md)

---

## 1. Mục tiêu hình ảnh

Tạo **một (01) ảnh phối cảnh kiến trúc nội thất photorealistic tỷ lệ `16:9` (ưu tiên `2K`)** cho khu vực **Bedroom** thuộc **Master 01 — Superior**, dùng làm ảnh **Room Detail** khi người dùng chọn hotspot `Bedroom` trên Floor Overview:

- Trình bày một **góc nhìn ngang tầm mắt (eye-level) hoàn toàn độc lập**, giàu cảm giác **riêng tư, yên tĩnh và sang trọng** theo phong cách **Modern Warm Luxury**, **không** phải ảnh crop hoặc phóng to từ ảnh isometric Floor Overview.
- Đặt **King-size bed** làm tâm điểm thị giác kết hợp **mảng đầu giường ốp gỗ nan dọc (fluted walnut/warm oak)**, **ánh sáng gián tiếp ấm `2700K–3000K`** và **cửa kính góc vát nhìn ra thành phố ban đêm (Nighttime Golden Luxury)**.
- Bảo đảm độ nhất quán chặt chẽ về sàn gỗ, tường, vải, đèn ngủ và không khí tổng thể với `MASTER_01_SUPERIOR_VB.webp`, đồng thời đóng vai trò **ảnh neo tông sàn gỗ và ánh sáng** cho ảnh `Living Area Detail` sinh ở bước tiếp theo.
- Giữ khoảng sàn gỗ thoáng ở tiền cảnh (`~25%–35%` đáy khung hình, không phủ thảm lớn) để tương thích cho tính năng **Floor Material Switcher (`OD-05`)** ở giai đoạn sau.

---

## 2. Quan hệ với Floor Overview Version B & Bộ ảnh tham chiếu

### 2.1. Vị trí & Liên kết không gian với `MASTER_01_SUPERIOR_VB.webp`
- Trong **Floor Overview Version B**, `Bedroom` nằm ở đầu cuối phòng phía **`far/rear-right`** (vùng hotspot `bedroom`, anchor `(974, 386)` trên `1600×900`), nối mở trực tiếp từ `Living Area` và ôm sát mặt **kính góc vát 2 mảng phẳng** phía ngoài.
- Các chi tiết khóa trực tiếp từ **Version B** bắt buộc duy trì nhất quán trong ảnh `Bedroom Detail`:
  1. **Giường King-size** tựa vuông góc vào tường đặc bên trái–sau (`back-left solid wall`), bọc khung đệm thấp màu warm ivory/beige, chăn ga linen ngà – be xếp lớp gọn gàng và khăn phủ ngang cuối giường màu warm taupe/beige.
  2. **Mảng tường đầu giường ốp gỗ nan dọc (vertical fluted wood)** tông walnut/warm oak chạy đều phía trên bảng đầu giường bọc nệm kem, có **khe LED hắt sáng ấm `2700K–3000K`** nằm ngang giữa phần đầu giường bọc nệm và mảng nan gỗ phía trên.
  3. **Hai bàn đầu giường (two bedside tables)** tối giản đồng bộ hai bên giường, mỗi bên đặt **một đèn ngủ chân đế gốm/đá tối giản + chao vải kem ấm**.
  4. **Rèm vải xếp ly kịch trần màu warm ivory** vén gọn tại góc giao giữa tường đặc đầu giường và hệ kính ngoại thất.
  5. **Hệ cửa kính góc vát kịch trần gồm các tấm kính phẳng ghép góc** khung đố đứng mảnh màu đồng tối (**dark-bronze / architectural charcoal-bronze mullions**), mở ra nền thành phố đêm dịu *(tuân thủ `MASTER_LAYOUT_TEMPLATE.md` §3.2: giữ ngôn ngữ kính góc vát sạch và thuyết phục về kiến trúc, không ép méo quang học chỉ để mô phỏng chính xác từng độ vát của góc nhìn cutaway)*.
  6. **Sàn gỗ ván rộng hoàn thiện mờ tông walnut / warm oak** chạy liên tục từ biên `Living Area` vào quanh giường và tới sát chân kính góc.

### 2.2. Bộ ảnh tham chiếu khuyến nghị khi chạy Google Flow
| Thứ tự | Đường dẫn tương đối | Vai trò | Lưu ý áp dụng |
| :-: | :--- | :--- | :--- |
| **1 (Bắt buộc)** | `references/generated/master-01/MASTER_01_SUPERIOR_VB.webp` | **Primary Visual & Material Anchor** | Khóa toàn bộ thiết kế giường, mảng gỗ nan dọc đầu giường, hai tab + đèn ngủ, rèm kem, khung kính đố đồng tối, sàn gỗ walnut/warm oak và sắc ánh sáng ấm. **Không** giữ góc nhìn isometric cutaway hay nền đen studio của ảnh này. |
| **2 (Tùy chọn nhẹ)** | `references/niko-tower/architecture/materials/p_27.jpg` | **Material & Texture Realism Cue** *(INSPIRATION ONLY)* | Chỉ bổ sung độ chân thực cho vân gỗ sồi/óc chó, bề mặt vải linen và độ mịn ánh sáng hắt ấm; **tuyệt đối không sao chép** tường gỗ uốn cong hay bố cục căn hộ trong ảnh tham khảo. |

> **Thứ tự sản xuất khuyến nghị:** Sinh và duyệt **Bedroom Detail trước Living Area Detail**, sau đó đính kèm `MASTER_01_SUPERIOR_VB.webp` + `Bedroom Detail` đã duyệt khi sinh `Living Area Detail` để khóa tuyệt đối cùng tông sàn gỗ và ánh sáng giữa hai không gian thông nhau.

---

## 3. Góc máy và bố cục (Camera & Composition)

- **Chiều cao & vị trí đặt máy:** Góc nhìn **ngang tầm mắt người đứng (`eye-level`, cao khoảng `1.45m–1.55m`)**, đặt tại vùng chuyển tiếp giữa **Living Area** và **Bedroom** (chếch nhẹ về phía chân giường bên trái), hướng nhìn chéo tự nhiên vào **King-size bed** và mở sâu ra **góc kính vát ban đêm**.
- **Ống kính & kỷ luật đường thẳng:** Tương đương ống kính kiến trúc **`24mm–28mm` tilt-shift**, toàn bộ các cạnh đứng (mảng nan gỗ, khung rèm, thanh đố kính, góc tường) **thẳng đứng tuyệt đối**, không méo góc rộng, không nghiêng trụ dọc.
- **Tỷ lệ khung hình:** **`16:9` landscape** (độ phân giải mục tiêu **`2K`**).
- **Phân bổ thị giác trong khung hình:**
  - **Trái – Trung tâm (Focal Point):** Giường King-size cùng mảng tường ốp gỗ nan dọc phát sáng hắt ấm, hai tab đầu giường và hai đèn ngủ cân đối.
  - **Phải (Architectural View):** Mảng rèm vải ivory kịch trần chuyển tiếp mượt sang hệ cửa kính góc vát phẳng với đố đồng tối và đường chân trời thành phố ban đêm êm dịu.
  - **Tiền cảnh đáy khung (`~25%–35%` chiều cao ảnh):** Bề mặt **sàn gỗ walnut / warm oak** mở rộng, sạch, không bị thảm lớn hay đồ vật thừa che khuất (phục vụ độ thoáng thị giác và tương thích `OD-05`).
  - **Trần nhà:** Trần phẳng hoàn thiện vữa ấm tối giản có khe hắt rèm kín đáo và đèn downlight âm trần nhỏ tắt/dịu — hoàn toàn kín trần như không gian thật (không để hở kiểu cutaway).

---

## 4. Nội thất và vật liệu (Furniture & Materials — Modern Warm Luxury)

- **Giường ngủ chính:** Giường King-size khung thấp bọc vải dệt warm ivory/beige; đầu giường bọc nệm phẳng tối giản màu kem ấm; bộ chăn ga cotton/linen matte tông warm ivory, 4 gối tựa màu ivory & sand kèm 1 gối nhấn be nhạt và 1 chăn trang trí dệt mịn vắt gọn ngang cuối giường.
- **Tường đầu giường:** Mảng ốp **gỗ nan dọc (vertical fluted wood paneling)** tông walnut ấm / warm oak chạy cao gần chạm trần phía trên phần đầu giường bọc nệm; phần tường liền kề hoàn thiện vữa/sơn mịn màu warm ivory & soft beige.
- **Hai bàn đầu giường:** Hai tab tối giản đồng bộ hai bên giường bằng đá kem mờ hoặc gỗ sáng phủ sơn beige mờ, mặt bàn gọn gàng chỉ đặt đèn ngủ (không bày sách, cốc, khay hay phụ kiện lộn xộn).
- **Đèn ngủ:** Hai đèn bàn thân thấp tối giản chất liệu gốm/đá ấm có chi tiết viền đồng champagne mờ rất tiết chế, chao vải linen kem dịu.
- **Sàn phòng:** Sàn gỗ ván rộng tông **walnut / warm oak** bề mặt mờ tự nhiên (`matte satin`), vân gỗ mịn, hướng lát ván đồng nhất với Floor Overview Version B; **không trải thảm phủ kín sàn**.
- **Hệ cửa kính & rèm:** Cửa kính phẳng toàn chiều cao ghép góc vát với thanh đố mảnh màu **dark bronze**; rèm vải sheer + vải cản sáng mềm màu warm ivory buông thẳng từ khe trần âm.
- **Chi tiết kim loại:** Điểm nhấn **brushed champagne-gold** cực kỳ tiết chế (chân/cổ đèn ngủ, nẹp khe mảnh nếu có), tuyệt đối không lạm dụng bề mặt vàng bóng lớn.

---

## 5. Ánh sáng (Lighting & Atmosphere)

- **Nhiệt độ màu chủ đạo:** Ánh sáng kiến trúc gián tiếp ấm trong dải **`2700K–3000K`**.
- **Hệ lớp ánh sáng:**
  1. *Key indirect architectural light:* Dải LED ẩn dọc gờ ngang giữa đầu giường và mảng ốp gỗ nan dọc, tạo dải sáng mềm lan đều lên từng rãnh gỗ dọc.
  2. *Accent bedside glow:* Ánh sáng ấm dịu tỏa qua chao vải linen từ hai đèn bàn đầu giường, làm nổi bật kết cấu vải chăn ga và gối.
  3. *Subtle perimeter & curtain wash:* Ánh sáng hắt khe rèm cực nhẹ trên trần và ánh đèn âm trần công suất thấp giúp mặt sàn gỗ phản xạ ánh sáng tự nhiên, mềm mại.
  4. *Exterior night contrast:* Ngoài cửa kính góc vát là bầu trời đêm sâu và ánh đèn thành phố cao tầng xa dịu ấm (**Nighttime Golden Luxury**), cân bằng phơi sáng chân thực để nội thất ấm áp nổi bật mà không bị cháy sáng hay phản chiếu rối mắt trên mặt kính.
- **Cảm xúc tổng thể:** Riêng tư, tĩnh lặng, sang trọng, thư thái như một bức ảnh tạp chí kiến trúc khách sạn 5 sao vào buổi tối.

---

## 6. Prompt tiếng Anh hoàn chỉnh (Ready to Paste into Google Flow)

```text
Create ONE ultra-photorealistic 16:9 landscape architectural interior photograph of the Bedroom inside a compact luxury hotel suite ("Master 01 — Superior") for NIKO TOWER HOTEL, styled in refined Modern Warm Luxury at night.

REFERENCE CONTINUITY INSTRUCTIONS:
- Use the attached Floor Overview image (MASTER_01_SUPERIOR_VB.webp) strictly as the spatial, furniture, material, and lighting reference for this exact suite.
- Do NOT reproduce the elevated isometric cutaway angle, cutaway walls, or dark studio void from the Floor Overview. Instead, render a true eye-level interior architectural photograph from inside the fully enclosed suite with a real finished ceiling.
- If a secondary material reference is attached, use it ONLY for subtle realism of wood grain and warm lighting—NEVER copy curved walls or external apartment layouts.

CAMERA & COMPOSITION:
- True eye-level architectural photography (camera height approximately 1.5m), shot on a 24mm–28mm architectural tilt-shift lens with strictly straight vertical lines and natural, undistorted perspective.
- Camera positioned near the open transition from the Living Area, looking diagonally inward toward the king-size bed (primary focal point in the left-to-center frame) and past the bed toward the floor-to-ceiling chamfered corner panoramic glass wall on the right.
- Leave approximately 25%–35% of the lower foreground clearly showing the uncluttered wide-plank warm wood floor with clean circulation space around the bed.

BEDROOM ARCHITECTURE & FURNITURE (LOCKED TO FLOOR OVERVIEW):
- Primary Focal Point: One orthogonal king-size hotel bed anchored flush against the left-rear solid wall, featuring a low upholstered warm ivory platform frame, a clean warm ivory/beige upholstered headboard panel, crisp matte warm ivory linen bedding, neatly layered ivory and soft sand pillows, and a folded warm beige textured throw across the foot of the bed.
- Feature Headboard Wall: Directly above the upholstered headboard, a full-width architectural panel of finely spaced vertical warm walnut / warm oak wood slats (fluted wood paneling) rising neatly to the ceiling, framed by smooth warm ivory and soft beige matte plaster walls.
- Twin Bedside Tables & Lamps: Two matching minimalist warm beige/travertine bedside tables flanking the king bed, each holding one sculptural minimalist bedside table lamp with a warm stone/ceramic base, restrained brushed champagne-gold neck accent, and soft cream linen drum shade.
- Chamfered Panoramic Night Glazing: On the right side of the room, floor-to-ceiling flat panoramic glass panels meeting cleanly at an angled architectural chamfered corner with slim dark-bronze vertical mullions (strictly flat glass panels, NO curved glass). Soft full-height warm ivory pleated drapery hangs neatly from a recessed ceiling curtain cove at the inner edge of the glazing.
- Nighttime City View: Through the dark-bronze corner glass, reveal a calm, refined high-rise nighttime city skyline with muted warm golden bokeh lights against a deep twilight-night sky (Nighttime Golden Luxury mood).
- Flooring & Ceiling: Continuous wide-plank matte warm walnut / warm oak wood flooring with soft natural reflections and NO oversized rug covering the floor. Clean minimalist warm ivory ceiling with discreet recessed architectural lighting and a concealed curtain cove (NO chandelier).

LIGHTING & ATMOSPHERE:
- Warm indirect architectural lighting strictly in the 2700K–3000K range: a soft linear warm LED cove grazing upward along the vertical fluted wood headboard wall, gentle glowing bedside lamps, and subtle warm ambient wash inside the ceiling curtain cove.
- Intimate, tranquil, deeply private five-star hospitality atmosphere with balanced exposure, realistic fabric weave, authentic wood and plaster textures, and calm architectural shadows.
- Zero clutter, zero extra furniture, and zero added functional zones.
```

---

## 7. Negative Prompt (Exclusion Instructions — Ready to Paste)

```text
Do NOT include any text, labels, room names, numbers, dimensions, legends, hotspot pins, UI overlays, watermarks, logos, or star icons. Do NOT include any people, human figures, pets, luggage, food trays, phones, books, magazines, vases, potted plants, or decorative clutter. Do NOT render an isometric view, top-down cutaway, dollhouse view, missing ceiling, or dark floating studio background. Do NOT crop or upscale the Floor Overview image. Do NOT add extra bedrooms, a dining table, an office desk, a TV mounted opposite the bed, a freestanding bathtub, a fireplace, a walk-in closet, or an exterior balcony. Do NOT use curved glass panels, curved interior walls, heavy chandeliers, ornate baroque moldings, bright glossy gold surfaces, or cold blue/white daylight lighting. Do NOT cover the wood floor with a large rug. Do NOT distort vertical architectural lines or apply fisheye wide-angle warping. Do NOT copy any external brochure layout or real apartment design.
```

---

## 8. Checklist nghiệm thu ảnh (QC Checklist — Bedroom Detail)

Ảnh `Bedroom Detail` chỉ đạt nghiệm thu khi vượt qua toàn bộ **8 tiêu chí** dưới đây:

| # | Hạng mục kiểm tra | Tiêu chuẩn PASS |
| :-: | :--- | :--- |
| **1** | **Đúng phối cảnh nội thất độc lập (`16:9`, `2K`)** | Góc nhìn ngang tầm mắt (`eye-level`) thật bên trong phòng có trần hoàn chỉnh; **không** phải crop/phóng to từ ảnh cutaway Floor Overview; đường đứng thẳng tuyệt đối. |
| **2** | **Tâm điểm King-size bed & đầu giường gỗ nan dọc** | Giường King nằm rõ ở vị trí tâm điểm với ga gối warm ivory/beige gọn gàng; phía trên đầu giường có mảng ốp **gỗ nan dọc** đúng tinh thần Version B. |
| **3** | **Hai bàn đầu giường & đèn ngủ** | Đủ 2 tab đầu giường và 2 đèn ngủ tối giản cân xứng hai bên giường, không bày đồ vụn gây rối mắt. |
| **4** | **Cửa kính góc vát & tầm nhìn thành phố đêm** | Có cửa kính kịch trần ghép góc vát phẳng khung đố đồng tối, nhìn thấy cảnh thành phố ban đêm dịu ấm (không ban ngày, không kính cong, không neon chói). |
| **5** | **Nhất quán vật liệu & sàn gỗ với Version B** | Sàn gỗ ván rộng tông walnut/warm oak, tường ivory/beige và rèm kem đồng nhất với Floor Overview; mặt sàn tiền cảnh thoáng (`~25%–35%`), không trải thảm phủ kín. |
| **6** | **Ánh sáng `2700K–3000K` & cảm xúc không gian** | Ánh sáng hắt gián tiếp đầu giường + đèn ngủ ấm dịu, cân bằng phơi sáng, tạo cảm giác riêng tư, yên tĩnh và sang trọng chuẩn Modern Warm Luxury. |
| **7** | **Không thêm công năng ngoài phạm vi** | Không xuất hiện bàn làm việc, bàn ăn, ban công, ghế bành dư thừa hay biến đổi bố cục phòng đã khóa. |
| **8** | **Sạch tuyệt đối theo Negative Prompt** | 0 chữ, 0 nhãn/UI/legend, 0 người, 0 lỗi giải phẫu kiến trúc hay thanh đố kính gãy méo, không có watermark/biểu tượng lạ (nếu nền tảng chèn dấu góc, ghi nhận rõ trước bước chốt media). |
