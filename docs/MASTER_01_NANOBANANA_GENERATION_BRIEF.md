# MASTER 01 SUPERIOR — NANO BANANA VISUAL GENERATION BRIEF (FLOOR OVERVIEW)

> **Dự án:** NIKO TOWER HOTEL *(khách sạn giả định lấy cảm hứng kiến trúc từ NIKO Tower)*  
> **Đối tượng sinh ảnh:** **DUY NHẤT 01 ẢNH** — `Floor Overview` cho **Master 01 — Superior** (đích dự kiến sau khi duyệt: `public/media/master-01-overview.webp`)  
> **Trạng thái tài liệu:** `Draft v1.1 — [PROPOSED]` *(sẵn sàng để chủ dự án rà soát trước đợt sinh ảnh Nano Banana đầu tiên; **chưa sinh ảnh và chưa tuyên bố hình học đã được kiểm chứng**)*  
> **Phân tách trạng thái trong tài liệu:**  
> - `[APPROVED — Trước đây]`: 5 Master Floors (`OD-03`), 3 zone bắt buộc (`Bedroom`, `Living Area`, `Bathroom`), định danh Master 01 Superior, lõi công năng vuông góc, phong cách **Modern Warm Luxury**, Hybrid Luxury + Golden Luxury, tiếng Anh (`OD-02`), Web-Native Interaction Architecture và tách biệt Opening Cinematic.  
> - `[APPROVED — Mới ở v1.1]`: **Camera Orientation Standard** (camera đặt ngoài phòng ở phía `front-left`, nhìn chéo vào trong hướng về `rear-right`, góc chiếu axonometric / near-orthographic nghiêng xuống `~40°–45°`, không đảo gương).  
> - `[PROPOSED — Chờ kiểm chứng bằng ảnh]`: Giả định **1 góc vát ngoại thất duy nhất**, **2 tấm kính phẳng ghép góc**, tỷ lệ khởi điểm **`~1:1.55`** và bố trí chi tiết vật thể/cutaway của đợt chạy thử nghiệm này.  
> **Nguồn tham chiếu chuẩn:** [MASTER_LAYOUT_TEMPLATE.md](./MASTER_LAYOUT_TEMPLATE.md) (v2.1), [MASTER_01_SUPERIOR_LAYOUT.md](./MASTER_01_SUPERIOR_LAYOUT.md) (v2.1), [ARCHITECTURAL_MASTER_REFERENCES.md](./ARCHITECTURAL_MASTER_REFERENCES.md), [DESIGN_DIRECTION.md](./DESIGN_DIRECTION.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md), [FLOOR_EXPERIENCE_BLUEPRINT.md](./FLOOR_EXPERIENCE_BLUEPRINT.md), [PRODUCT_BLUEPRINT.md](./PRODUCT_BLUEPRINT.md), [MVP_SCOPE.md](./MVP_SCOPE.md), [OPEN_DECISIONS.md](./OPEN_DECISIONS.md)

---

## 1. Mục tiêu sinh ảnh chính xác (Image-Generation Objective)

Tạo **một (01) ảnh duy nhất** là **Floor Overview — Master 01 Superior** (ảnh tĩnh tỷ lệ `16:9`, góc chiếu architectural axonometric / near-orthographic cutaway tuân thủ **Camera Orientation Standard**) nhằm kiểm chứng trực quan trước khi tạo bất kỳ ảnh **Room Detail** nào hoặc nhân rộng sang Master 02–05:

- Kiểm chứng tính thuyết phục kiến trúc của **1 khối mặt bằng khép kín đồng nhất** có **duy nhất 1 góc vát ngoại thất (chamfered exterior corner)** ở phía `far/rear-right` (Bedroom), đóng bởi **2 tấm kính phẳng riêng biệt** ghép góc sắc nét (không thêm góc vát phụ, không kính cong).
- Kiểm chứng sự hài hòa giữa **Building Geometry** (đường bao ngoài vát góc) và **Room Geometry** (lõi công năng bên trong vuông góc `90°`, đơn giản).
- Kiểm chứng khả năng đọc rõ **Entrance Foyer** cùng **3 zone bắt buộc** (`Bathroom`, `Living Area`, `Bedroom`) theo đúng **Camera Orientation Standard** ở tỷ lệ `16:9`, đặc biệt đảm bảo đọc rõ đầy đủ thiết bị `Bathroom`, cửa vào từ hành lang ngoài ở `Entrance`, và mặt sàn sạch để gắn **SVG polygon hotspots** sau này.
- **Không** tạo ảnh Room Detail, **không** thêm optional zones (`Work & Dining`, `Walk-in Closet`, `Private Lounge`, `Balcony`) và **không** sao chép mặt bằng căn hộ thực tế.

---

## 2. Bộ ảnh tham khảo được tuyển chọn & vai trò từng ảnh (Selected Reference Images)

> **Lưu ý quan trọng:** Không có ảnh tham khảo nào dưới đây chứng minh hình học mặt bằng sàn thực tế của khách sạn; toàn bộ chỉ đóng vai trò dẫn hướng **ngôn ngữ góc kiến trúc, hệ kính, chất liệu nội thất và bầu không khí ánh sáng**. Khi đính kèm vào **Nano Banana**, khuyến nghị đính kèm **Bộ chính (4 ảnh)** để tránh nhiễu từ bố cục brochure ghép nhiều khung, chỉ đính kèm thêm **Bộ bổ trợ (2 ảnh)** nếu cần tăng độ rõ cho ánh sáng đêm hoặc chất liệu gỗ tối.

### 2.1. Bộ ảnh đính kèm chính khuyến nghị (Primary Attach Set — 4 ảnh)

| # | Đường dẫn tương đối chính xác | Phân cấp nguồn | Hạng mục đóng góp | Yếu tố cần trích xuất vs. cần bỏ qua |
| :-: | :--- | :---: | :--- | :--- |
| **1** | `references/niko-tower/exterior/facade/p_4.jpg` | `MASTER REFERENCE` | **Building corner & façade geometry; Window mullions** | **Lấy:** Tỷ lệ góc bo/vát mặt đứng NIKO Tower, nhịp chia thanh đố kính mảnh màu đồng tối và cảm giác kính toàn chiều cao.<br>**Bỏ qua:** Ánh sáng ban ngày, cây xanh rủ khối đế, chữ `HOANG DUONG GROUP`, biển `Highlands Coffee` và dòng disclaimer. |
| **2** | `references/niko-tower/exterior/top-down/935832215_1720617346517234_3180555644573668766_n.jpg` | `MASTER REFERENCE` | **Overall architectural atmosphere (Nighttime Golden Luxury)** | **Lấy:** Không khí đô thị ban đêm tối dịu ở ngoài cửa sổ và sắc ánh vàng champagne ấm của công trình (ảnh sạch, không chữ brochure).<br>**Bỏ qua:** Độ bão hòa vàng quá mạnh trên mặt đứng ngoài, vệt sáng xe phơi sáng và chữ mái `HOANG DUONG GROUP`. |
| **3** | `references/niko-tower/architecture/materials/p_27.jpg` | `INSPIRATION ONLY` | **Interior materials & warm indirect lighting (Bedroom & Flooring)** | **Lấy:** Tông đầu giường vải kem/be ấm, sàn gỗ sồi tự nhiên bề mặt mờ và ánh sáng hắt khe `2700K–3000K`.<br>**Bỏ qua:** Tường gỗ uốn cong trong ảnh gốc (Master 01 giữ lõi nội thất vuông góc `90°`), bố cục trang brochure ghép 2 khung và viền nền kem. |
| **4** | `references/niko-tower/architecture/materials/p_37.jpg` | `INSPIRATION ONLY` | **Interior materials (Cream marble/travertine, fluted wood, champagne accents)** | **Lấy:** Chất liệu đá marble kem/travertine vân ấm, mảng gỗ nan dọc tinh tế và điểm nhấn đèn tuyến tính ấm tiết chế.<br>**Bỏ qua:** Sàn đá marble đen, bố cục bếp/phòng ăn căn hộ gia đình, hoa trang trí lớn và khung ghép 4 ảnh brochure. |

### 2.2. Ảnh bổ trợ tùy chọn (Optional Secondary References — chỉ dùng nếu cần nhấn thêm)

| # | Đường dẫn tương đối chính xác | Phân cấp nguồn | Hạng mục đóng góp | Ghi chú sử dụng |
| :-: | :--- | :---: | :--- | :--- |
| **5** | `references/niko-tower/architecture/details/p_13.jpg` | `MASTER REFERENCE` | **Window glazing & nocturnal facade corner detail** | Chỉ tham khảo khung ảnh đêm lớn bên phải về nền trời đêm xanh sâu và hệ kính khung đồng; bỏ qua hoàn toàn phần chữ brochure lớn phía trên. |
| **6** | `references/niko-tower/architecture/materials/p_26.jpg` | `INSPIRATION ONLY` | **Walnut/oak cabinetry & dark-bronze glass framing** | Chỉ tham khảo tông tủ gỗ ấm, khung kính đồng tối và ánh sáng hắt tủ cho khu Entrance/Bedroom; bỏ qua chữ brochure và bố cục phòng thay đồ riêng. |

---

## 3. Main Generation Prompt (English — Ready to Paste into Nano Banana)

> **Hướng dẫn sử dụng:** Sao chép nguyên khối prompt tiếng Anh dưới đây vào **Nano Banana** kèm 4 ảnh ở Mục 2.1 (và tùy chọn ảnh Mục 2.2). Không thêm yêu cầu chữ/nhãn hoặc optional zones trong lần chạy kiểm chứng đầu tiên.

```text
Create ONE ultra-clean, high-resolution 16:9 landscape architectural axonometric / near-orthographic cutaway visualization of a fictional compact luxury hotel suite ("Master 01 — Superior") for NIKO TOWER HOTEL, floating cleanly on a smooth, uniform deep obsidian dark charcoal studio background (#090B10) with only a very subtle soft ground contact shadow beneath the floor slab.

REFERENCE USAGE INSTRUCTIONS:
- Use the attached exterior references strictly for the architectural spirit of the tower's corner geometry, slim dark-bronze window mullions, and muted nighttime twilight city atmosphere outside the glass. Do NOT copy daylight lighting, exterior balconies, rooftop signage, retail logos, or brochure layouts.
- Use the attached interior inspiration references strictly for Modern Warm Luxury material tones (warm oak or light walnut wood flooring, warm ivory and beige walls, cream marble/travertine stone, restrained brushed champagne-gold trim, and 2700K–3000K warm indirect lighting). Do NOT copy curved interior walls, black marble floors, apartment kitchens, or brochure collage frames.

CAMERA ORIENTATION STANDARD (STRICT — DO NOT CHANGE OR MIRROR):
- Camera Position & Direction: Place the camera outside the suite at the FRONT-LEFT side, looking diagonally inward toward the REAR-RIGHT side of the suite.
- Do NOT mirror, horizontally flip, rotate, or independently choose any other viewing direction.
- Projection & Elevation: Architectural axonometric / near-orthographic cutaway looking downward at approximately 40 to 45 degrees below the horizontal. Avoid strong perspective convergence and keep all vertical architectural lines strictly straight and parallel.
- Required Spatial Composition in the 16:9 Frame:
  • Entrance Foyer: foreground, left side.
  • Bathroom: foreground, right side.
  • Living Area: central area.
  • Bedroom: far end, toward the rear/right.
  • Chamfered panoramic corner glazing: far/rear-right area.

EXTERIOR BUILDING GEOMETRY vs. INTERIOR ROOM GEOMETRY (CRITICAL):
- Single Closed Footprint & Slab Perimeter: Define ONE single, closed, coherent architectural suite footprint with a clean, continuous outer floor slab perimeter and crisp architectural edges (approximate starting width-to-depth proportion around 1:1.55 as a visual starting point, compact and never overly long or corridor-like).
- Exactly ONE Chamfered Exterior Corner: Keep three main exterior sides strictly straight and orthogonal, with EXACTLY ONE chamfered exterior corner located solely at the far/rear-right bedroom end. Do NOT add any extra chamfers, jogs, cut-ins, balconies, or curved glazing anywhere else on the perimeter.
- Two-Panel Flat Corner Glazing: At the far/rear-right bedroom corner, place TWO separate flat floor-to-ceiling panoramic glass panels meeting cleanly at a crisp architectural corner mullion (strictly flat glass panels — NO curved glass). Frame the glazing in slim dark-bronze vertical mullions revealing a soft, muted dark twilight city skyline outside.
- Orthogonal Interior Functional Core: Keep all interior walls, partitions, and primary furniture strictly orthogonal (90-degree alignment). Do NOT force interior walls, bed, sofa, or bathroom to curve. Let the open wood floor perimeter near the chamfered far/rear-right window corner naturally absorb the single angled exterior edge with clean circulation space.

SPATIAL ORGANIZATION — ENTRANCE + THREE MANDATORY ZONES ONLY (NO OPTIONAL ZONES):

1. Entrance Foyer (Foreground, Left Side — access zone, clearly readable):
   - One clearly identifiable warm wood hotel entrance door opening inward from the external corridor side on the foreground-left edge.
   - A small, clean entry transition/foyer with a sleek recessed warm-wood wardrobe and compact luggage niche flush against the back-left solid wall.
   - A direct, completely unobstructed walking path leading straight from the entrance foyer into the central living area.

2. Zone 1 — Bathroom (Foreground, Right Side — mandatory zone, fully readable fixtures):
   - A separate, enclosed rectangular bathroom positioned at the foreground-right adjacent to the entrance foyer, with a clean interior doorway connecting from the foyer.
   - Use crisp 90-degree partition walls cut cleanly so they clearly preserve privacy cues of an enclosed bathroom while leaving the entire bathroom interior and every fixture unobstructed from the 40°–45° front-left camera angle.
   - Light cream travertine / cream marble matte flooring and wall finishes.
   - Arrange all three fixtures cleanly separated with zero overlap and zero visual obstruction from walls or furniture:
     (a) one floating cream stone vanity with a warm backlit mirror in slim brushed champagne-gold trim,
     (b) one minimalist wall-hung white toilet placed cleanly apart from the vanity, and
     (c) one clear-glass walk-in rain shower enclosure with understated champagne-gold hardware.

3. Zone 2 — Living Area (Center of Suite — mandatory zone):
   - Open central lounge bridging the entrance/bathroom and the bedroom, with NO tall partition blocking sightlines to the bedroom or exterior corner glazing.
   - Minimal, well-scaled anchor furniture only: one compact low-back ivory/warm-beige bouclé sofa, one round cream travertine/marble coffee table, and one slim low walnut/oak console flush against the back-left wall.
   - Keep the warm wood plank floor open, uncluttered, and clearly visible across zone transitions (NO oversized rug covering the floor).

4. Zone 3 — Bedroom (Far End, Toward Rear/Right — mandatory zone):
   - Positioned at the far rear-right end directly beside the two-panel flat chamfered panoramic corner glazing.
   - One orthogonal king-size bed (primary focal point) with crisp warm ivory and beige linen bedding and an understated upholstered headboard anchored flush against the full-height back-left solid wall (subtle fluted warm wood paneling and warm indirect cove lighting), oriented toward the open rear-right corner cityscape view.
   - Two minimal bedside tables with warm soft-glow lamps.
   - Clean, generous unobstructed warm wood flooring around the bed and between the bed and the chamfered glass corner.

INTERIOR DESIGN — MODERN WARM LUXURY:
- Palette: Warm ivory and soft beige plaster wall finishes, warm natural oak or light walnut matte wide-plank wood flooring across foyer/living/bedroom, light cream marble or travertine in the bathroom and coffee table, soft linen and bouclé fabrics, and restrained brushed champagne-gold metal accents.
- Lighting: Refined warm indirect architectural lighting (2700K–3000K) from headboard cove, bathroom mirror backlight, foyer wardrobe niche, and bedside lamps. Balanced, realistic exposure with soft natural reflections and calm architectural shadows. No excessive gold surfaces, no flashy dramatic spotlights.

CUTAWAY RULES, FRAMING & HOTSPOT READINESS:
- Cut away the near-facing foreground-left and foreground-right outer walls down cleanly to reveal the entrance door, bathroom fixtures, living area, and all floor boundaries without any visual obstruction.
- Keep the far back-left solid wall and the far/rear-right two-panel flat corner glazing at full height where they frame the architecture cleanly without obstructing any spatial information or zone boundary.
- No ceiling slab, beams, or roof obstructing the overview.
- Fit the entire floating suite cutaway comfortably inside the 16:9 frame with generous uniform dark obsidian margins (~10%–14% on all four sides).
- Prioritize crystal-clear zone boundaries and clean, unobstructed floor surfaces so interactive SVG polygon hotspots can be calibrated accurately later in web development. Do NOT draw any hotspot markers, lines, labels, or UI inside the image.
```

---

## 4. Negative Prompt / Exclusion Instructions (Ready to Paste)

```text
Do NOT include any text, room labels, letters, numbers, dimensions, scale bars, compass icons, arrows, callout lines, hotspot pins, UI overlays, buttons, watermarks, logos, or brochure borders. Do NOT mirror or horizontally flip the layout, and do NOT reverse or alter the front-left-to-rear-right camera orientation. Do NOT create inconsistent, broken, stepped, or jagged exterior footprint edges or mismatched floor slab perimeters. Do NOT add extra chamfered corners, diagonal interior partitions, curved interior walls, curved beds, curved sofas, or curved glass panels. Do NOT use excessive wide-angle perspective distortion, tilting vertical lines, or converging camera verticals. Do NOT obscure, overlap, or hide any bathroom fixtures (vanity, toilet, or shower enclosure) behind high cutaway walls, doors, or furniture. Do NOT include people, human figures, pets, or cluttered decorative props (no scattered books, vases, trays, plants, or wall art obscuring zone boundaries). Do NOT generate multiple bedrooms, multiple bathrooms, a kitchen, a dining table, a dedicated office desk, a walk-in closet, a private lounge, or an exterior balcony. Do NOT cover the wood floor with oversized rugs. Do NOT generate a roof, ceiling slab, chandelier, or tall partition wall obstructing the elevated cutaway view into the suite. Do NOT render as a flat 2D CAD floor plan, a wall-less bird's-eye plan, or a bright daytime white-background render. Do NOT copy any real apartment layout or signage from the reference brochure pages.
```

---

## 5. Hướng dẫn bố cục & Camera (Tuân thủ Camera Orientation Standard `[APPROVED]`)

- **Tỷ lệ khung hình:** Ngang **`16:9`** (`1920×1080` đích cuối hoặc bản nguồn tỷ lệ chuẩn `16:9` ≥ `1344×756` để kiểm chứng đợt 1).
- **Camera Orientation Standard (`[APPROVED]` cho toàn bộ Master 01–05):**
  - **Vị trí & hướng nhìn:** Camera đặt ngoài suite ở phía **`front-left`**, nhìn chéo vào trong hướng về phía **`rear-right`**. Cấm đảo gương (no mirroring) và không để Nano Banana tự chọn góc máy khác.
  - **Phép chiếu & góc nghiêng:** **Architectural axonometric / near-orthographic cutaway**, góc nghiêng xuống khoảng **`40°–45°`** so với phương ngang; tránh tụ phối cảnh mạnh, giữ thẳng các đường kiến trúc đứng; **không** ép con số azimuth cứng nhắc.
  - **Bố cục chuẩn trong khung `16:9`:**
    - `Entrance Foyer`: **foreground, left side**
    - `Bathroom`: **foreground, right side**
    - `Living Area`: **central area**
    - `Bedroom`: **far end, toward rear/right**
    - `Chamfered panoramic corner glazing`: **far/rear-right area**
- **Quy tắc cắt vách (Cutaway Rules):**
  - Các tường gần camera (`front-left` & `front-right`): cắt thấp đủ sâu (gợi ý `~15%–20%`) để lộ rõ cửa vào, lối đi, mặt sàn và ranh giới zone.
  - Tường xa (`back-left`) & 2 mảng kính góc (`rear-right`): giữ **Full-Height** tại các đoạn không che khuất thông tin không gian trọng yếu.
  - Vách ngăn `Bathroom`: giữ dấu hiệu không gian riêng tư (gợi ý `~35%–40%`) đồng thời nhìn thấy rõ cả 3 thiết bị (`vanity`, `toilet`, `glass shower`) không chồng lấn và không che `Living Area`.
  - Tuyệt đối không có sàn trần hay mái che góc nhìn tổng quan.
- **Vùng an toàn (Safe Area):** Toàn bộ khối sàn và đỉnh tường nằm gọn trong vùng giữa ảnh, chừa biên nền tối `#090B10` đồng đều tối thiểu `10%–14%` ở cả 4 cạnh.

---

## 6. Yêu cầu hình học, sắp xếp khu vực & Sẵn sàng cho Hotspot

- **Building Geometry (`[PROPOSED]` — giả định chờ kiểm chứng):**
  - **Một khối mặt bằng khép kín đồng nhất** với mép sàn ngoại thất sạch, liền mạch (tỷ lệ khởi điểm `~1 : 1.55` là điểm xuất phát đề xuất, **không** phải thông số kiến trúc xác nhận).
  - **Duy nhất 1 góc vát ngoại thất** nằm tại đầu `far/rear-right` (Bedroom), đóng kín bằng **2 tấm kính phẳng riêng biệt** ghép góc sắc nét khung đồng tối — **không** thêm góc vát phụ và **không** dùng kính cong.
- **Room Geometry (`[APPROVED: Orthogonal Core]` / `[PROPOSED: Detailing]`):**
  - `Entrance Foyer` *(foreground-left, access zone)*: Cửa vào nhận diện rõ mở từ phía hành lang ngoài, có khoảng đệm chuyển tiếp gọn (entry transition/foyer) và lối đi thẳng hoàn toàn thông thoáng vào `Living Area`.
  - `Bathroom` *(foreground-right, Mandatory Zone 1)*: Phòng khép kín vuông góc gần Entrance, thấy rõ đầy đủ **vanity + gương đèn ấm, toilet, và glass shower enclosure** tách bạch không chồng lấn, không bị tường hay nội thất che khuất.
  - `Living Area` *(center, Mandatory Zone 2)*: Không gian trung tâm mở, sofa gọn lưng thấp + bàn trà tròn đá + console mảnh, sàn gỗ thoáng.
  - `Bedroom` *(far/rear-right, Mandatory Zone 3)*: Đầu cuối phòng hướng ra góc kính vát 2 mặt phẳng, giường King tựa tường đặc `back-left` + 2 tab đèn ngủ, lối đi quanh giường thông thoáng.
- **Không thêm Optional Zones** (`Work & Dining`, `Walk-in Closet`, `Private Lounge`, `Balcony`) trong lần kiểm chứng đầu tiên.
- **Sẵn sàng cho SVG Hotspot (Hotspot Readiness):**
  - Ưu tiên ranh giới giữa các zone rõ ràng và mặt sàn thông thoáng, không che khuất.
  - Tuyệt đối **không** sinh pin hotspot, khung vẽ hay nhãn UI trong ảnh.
  - **Quy tắc hiệu chỉnh tọa độ:** Toàn bộ tọa độ **SVG polygon** chỉ được đo đạc và hiệu chỉnh chính thức **sau khi ảnh Floor Overview cuối cùng được chọn** (`Post-Selection Calibration`), không khóa cứng tọa độ trước khi có ảnh đạt chuẩn.

---

## 7. Tiêu chí đánh giá chất lượng hình ảnh (Visual Quality Criteria — QC Checklist)

### 7.1. Điều kiện Đạt bắt buộc cho Floor Overview (Mandatory Pass Criteria — 6 tiêu chí)
Ảnh đầu ra chỉ được đánh giá **Đạt (Pass)** cho bước kiểm chứng Floor Overview khi thỏa mãn đồng thời cả **6 tiêu chí bắt buộc** sau:

1. **Hình học ngoại thất & góc vát mạch lạc:** Một khối mặt bằng khép kín đồng nhất, mép sàn liền mạch; **duy nhất 1 góc vát ngoại thất** ở `far/rear-right` với **2 tấm kính phẳng riêng biệt** ghép góc sắc nét; không có góc vát thừa, không có kính cong.
2. **Tuân thủ tuyệt đối Camera Orientation Standard & Cutaway:** Đúng hướng `front-left` nhìn chéo về `rear-right`, góc nghiêng xuống `~40°–45°`, chiếu axonometric / near-orthographic (đường thẳng đứng không nghiêng tụ mạnh), không đảo gương; không trần/mái che khuất.
3. **Tổ chức công năng, độ rõ Entrance & Bathroom:** Lõi nội thất vuông góc `90°` ăn khớp tự nhiên; phân biệt ngay `Entrance Foyer` (foreground-left, cửa vào từ hành lang ngoài rõ ràng, lối đi thẳng vào Living Area), `Bathroom` (foreground-right, thấy rõ riêng biệt cả `vanity`, `toilet`, `glass shower` không chồng lấn/bị che), `Living Area` (center) và `Bedroom` (far/rear-right).
4. **Độ sạch bề mặt sàn & ranh giới cho SVG Hotspot:** Sàn gỗ (`Living Area`, `Bedroom`) và sàn đá (`Bathroom`) lộ rõ, không bị thảm lớn, đồ trang trí vụn hay tường cắt che ranh giới vùng tương tác; khung `16:9` có khoảng thở nền tối đều 4 cạnh.
5. **Đúng tinh thần Modern Warm Luxury & Golden Luxury:** Bảng màu warm ivory/beige, gỗ sồi/óc chó ấm, đá kem travertine/marble, chi tiết vàng champagne tiết chế, ánh sáng ấm `2700K–3000K`, cảnh đêm dịu ngoài kính và nền tối `#090B10` sạch.
6. **Tuân thủ tuyệt đối Negative Constraints:** 0 chữ/số/nhãn/UI/hotspot/watermark/logo, 0 người, 0 phòng thừa hay optional zone, 0 sai lệch hướng máy/lật gương/méo phối cảnh.

### 7.2. Đánh giá sơ bộ — KHÔNG phải điều kiện Pass bắt buộc (Preliminary Assessment Only)
- **Đánh giá sơ bộ khả năng làm nền tham chiếu cho Room Detail (Room Detail Anchor-Readiness — Preliminary Only):** Ghi nhận sơ bộ xem ngôn ngữ vật liệu (gỗ, đá, vải, ánh sáng ấm `2700K–3000K`) và hình khối nội thất có đủ rõ để tham khảo tiếp cho giai đoạn sau hay không. **Tiêu chí này chỉ mang tính đánh giá sơ bộ, không dùng để loại hoặc khẳng định đạt tuyệt đối; tính nhất quán thực sự với Room Detail bắt buộc phải được kiểm chứng sau này bằng chính các ảnh Room Detail được sinh ra.**

---

## 8. Ảnh đầu ra bắt buộc phải chứng minh điều gì? *(Tóm tắt kiểm chứng tiếng Việt)*

Ảnh **Floor Overview — Master 01 Superior** tạo từ brief `v1.1` là **bài kiểm chứng thị giác đầu tiên**, chưa phải kết quả cuối cùng, và bắt buộc phải chứng minh được **6 câu hỏi cốt lõi** trước khi sản xuất bất kỳ ảnh Room Detail hay nhân rộng sang Master 02–05:

1. **Góc vát ngoại thất duy nhất (chamfered corner) trên khối sàn khép kín có tự nhiên và thuyết phục về mặt kiến trúc hay không?** — Có thực sự gợi cảm giác căn phòng thuộc về hình khối góc của tòa tháp NIKO Tower mà không bị méo mép sàn hay sinh góc vát thừa hay không.
2. **Hai tấm kính phẳng riêng biệt ghép góc có tạo thành góc nhìn toàn cảnh mạch lạc hay không?** — Có giữ được độ thẳng sắc nét trong AI render mà không cần kính cong phức tạp hay không.
3. **Lõi công năng vuông góc có nằm gọn tự nhiên bên trong đường bao vát góc theo đúng Camera Orientation Standard (`front-left` → `rear-right`, `40°–45°`) hay không?** — Có đảm bảo lối đi từ cửa hành lang vào thông suốt, không tạo góc chết và không bị đảo gương hay không.
4. **Cả 3 khu vực bắt buộc (`Bathroom`, `Living Area`, `Bedroom`) cùng `Entrance Foyer` có tách bạch và đọc rõ chi tiết cốt lõi hay không?** — Đặc biệt cửa vào từ hành lang ngoài ở `Entrance` và cả 3 thiết bị (`vanity`, `toilet`, `shower`) trong `Bathroom` có đọc rõ mà không cần chữ chú thích hay không.
5. **Tổng thể bố cục có cân đối, thẳng trục đứng (near-orthographic) và đọc rõ ở tỷ lệ `16:9` trên nền tối dự án hay không?** — Khoảng thở 4 cạnh có đủ sạch cho giao diện Hybrid Luxury hay không.
6. **Bề mặt sàn và ranh giới từng khu vực có đủ sạch để tiến hành hiệu chỉnh tọa độ SVG polygon hotspots sau khi chọn ảnh cuối cùng hay không?** — Nếu bất kỳ zone nào bị tường cắt hoặc nội thất che khuất ranh giới, phải hiệu chỉnh lại Floor Overview trước khi chuyển sang sinh ảnh Room Detail.

---

## 9. Lịch sử thay đổi (Changelog)

| Phiên bản | Trạng thái | Tóm tắt thay đổi chính |
| :--- | :---: | :--- |
| **v1.0** | Historical | Bản Generation Brief đầu tiên sau Task 08B (`pitch ~38°–42°, azimuth ~35°–40°`; 7 tiêu chí QC pass bắt buộc bao gồm cả Room Detail anchor-readiness). |
| **v1.1** | Current (`Draft v1.1 — [PROPOSED]`) | Áp dụng **Camera Orientation Standard (`[APPROVED]`)** (`front-left` nhìn chéo về `rear-right`, `~40°–45°`, axonometric / near-orthographic, bỏ azimuth cứng, cấm đảo gương); siết chặt đặc tả 1 khối mặt bằng khép kín + duy nhất 1 góc vát 2 tấm kính phẳng; bổ sung tiêu chuẩn đọc rõ `Bathroom` (3 thiết bị tách bạch không bị che) và `Entrance` (cửa mở từ phía hành lang ngoài, lối đi thông thoáng); nêu rõ SVG chỉ hiệu chỉnh sau khi chọn ảnh cuối; hạ tiêu chí Room Detail anchor-readiness từ điều kiện Pass bắt buộc sang **Preliminary Assessment Only**; mở rộng Negative Prompt chống lật gương, ngược hướng máy, méo phối cảnh, mép sàn lỗi, góc vát thừa, kính cong và che khuất thiết bị phòng tắm. |
