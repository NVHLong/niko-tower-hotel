# MASTER 01 SUPERIOR — ROOM DETAIL GENERATION BRIEF: BATHROOM

> **Dự án:** NIKO TOWER HOTEL *(khách sạn giả định lấy cảm hứng kiến trúc từ NIKO Tower)*  
> **Phân khu:** **Master 01 — Superior · Zone 3: Bathroom (`bathroom`)**  
> **Trạng thái tài liệu:** `Draft v1.0 — [PROPOSED]` *(chờ Project Director phê duyệt trước khi đưa vào Google Flow; **chưa gọi Google Flow và chưa sinh ảnh**)*  
> **Tệp ảnh đầu ra mục tiêu (sau khi sinh & duyệt):** `references/generated/master-01/MASTER_01_BATHROOM_DETAIL_V1.webp` → tích hợp web: `public/media/master-01-zone-bathroom.webp`  
> **Cấu hình Google Flow đề xuất:** `Nano Banana 3` · `Image (i2i / Reference-guided)` · `2K` · `16:9 Landscape` · `Count: 1` · `Thinking: Medium` · `Auto-translate: false`  
> **Nguồn tham chiếu bắt buộc:** [MASTER_01_SUPERIOR_VB.webp](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_VB.webp), [MASTER_01_GEOMETRY_LOCK.md](./MASTER_01_GEOMETRY_LOCK.md), [MASTER_01_HOTSPOT_MAPPING.md](./MASTER_01_HOTSPOT_MAPPING.md), [MASTER_LAYOUT_TEMPLATE.md](./MASTER_LAYOUT_TEMPLATE.md), [MASTER_01_SUPERIOR_LAYOUT.md](./MASTER_01_SUPERIOR_LAYOUT.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md)

---

## 1. Mục tiêu hình ảnh

Tạo **một (01) ảnh phối cảnh kiến trúc nội thất photorealistic tỷ lệ `16:9` (ưu tiên `2K`)** cho khu vực **Bathroom** thuộc **Master 01 — Superior**, dùng làm ảnh **Room Detail** khi người dùng chọn hotspot `Bathroom` trên Floor Overview:

- Trình bày **góc nhìn ngang tầm mắt (eye-level) hoàn toàn độc lập** bên trong phòng tắm khép kín hoàn chỉnh (có đầy đủ tường và trần), **không** phải ảnh crop hoặc phóng to từ Floor Overview cutaway.
- Thể hiện trọn vẹn ngôn ngữ **Modern Warm Luxury** sạch sẽ, tinh tế và cao cấp với toàn bộ tường – sàn ốp **đá travertine / cream stone** vân mịn ấm, điểm nhấn **kim loại brushed champagne-gold tiết chế** và ánh sáng ấm **`2700K–3000K`**.
- Bảo đảm **cả 3 thiết bị chính đều nhìn thấy rõ ràng, tách bạch, không chồng lấn hay bị che khuất**:
  1. **Vanity đá nổi với lavabo và gương có đèn nền** (cùng cặp đèn tường thanh mảnh và kệ gỗ walnut dưới).
  2. **Wall-hung toilet** (bồn cầu treo tường tối giản).
  3. **Walk-in glass rain shower** (buồng tắm mưa vách kính trong).
- Giữ nhất quán tuyệt đối bảng màu, chất liệu đá kem, tông gỗ walnut và nhiệt độ ánh sáng với `Bedroom Detail`, `Living Area Detail` và `MASTER_01_SUPERIOR_VB.webp`.

---

## 2. Quan hệ với Floor Overview Version B & Bộ ảnh tham chiếu

### 2.1. Vị trí & Liên kết không gian với `MASTER_01_SUPERIOR_VB.webp`
- Trong **Floor Overview Version B**, `Bathroom` là phòng khép kín hình chữ nhật ở góc **`foreground-right`** (`bathroom`, anchor `(918, 644)` trên `1600×900`), đi vào từ `Entrance Foyer` qua cánh cửa trắng.
- Khi bước qua cửa phòng tắm nhìn dọc theo chiều sâu không gian (khớp chính xác trình tự tuyến tính trên **Version B**):
  1. **Tiền – trung cảnh bên trái (dọc tường chung với Living Area):** Khối **vanity đá cream travertine treo nổi** nguyên khối kèm chậu lavabo âm bàn màu trắng kem gọn gàng, vòi nước mảnh màu **brushed champagne-gold**, phía dưới là **kệ mở treo gỗ walnut** xếp gọn khăn tắm trắng kem. Phía trên vanity là **gương đứng bo góc mềm viền mảnh champagne-gold có đèn hắt nền ấm (`backlit mirror`)** cùng **hai đèn gắn tường dọc tối giản** đối xứng hai bên.
  2. **Trung cảnh bên trái (tiếp nối vanity):** **Bồn cầu treo tường (wall-hung toilet)** màu trắng mờ tối giản gắn trên bệ tường hộp kỹ thuật thấp ốp đá travertine đồng bộ, kèm nút nhấn xả âm tường màu brushed champagne-gold tinh tế.
  3. **Cuối phòng (tiêu điểm chiều sâu):** **Buồng tắm đứng vách kính trong suốt (walk-in glass rain shower)** có vách & cửa kính cường lực trong suốt không khung dày, bộ **sen tắm mưa trần/tường + tay sen cầm tay + van điều chỉnh màu brushed champagne-gold**, hốc tường âm ốp đá đặt vài chai mỹ phẩm tối giản và thoát sàn dạng thanh mảnh (linear drain) phẳng trên nền đá travertine.
  4. **Bên phải khung nhìn:** Bức tường ốp đá travertine kem sạch liền mạch (tương ứng bức tường ngoại thất cắt cutaway trong Version B, nay được hoàn thiện đủ chiều cao đến trần trong góc nhìn thực tế bên trong phòng).

### 2.2. Bộ ảnh tham chiếu khuyến nghị khi chạy Google Flow
| Thứ tự | Đường dẫn tương đối | Vai trò | Lưu ý áp dụng |
| :-: | :--- | :--- | :--- |
| **1 (Bắt buộc)** | `references/generated/master-01/MASTER_01_SUPERIOR_VB.webp` | **Primary Fixture & Material Anchor** | Khóa đúng trình tự bố trí tuyến tính (`vanity + backlit mirror + walnut shelf` → `wall-hung toilet` → `walk-in glass rain shower`), chất liệu đá travertine kem, tông kim loại champagne-gold tiết chế và ánh sáng ấm. **Không** giữ góc nhìn isometric cutaway hay tường cắt lửng. |
| **2 (Tùy chọn nhẹ)** | `references/niko-tower/architecture/materials/p_37.jpg` | **Cream Stone & Warm Lighting Cue** *(INSPIRATION ONLY)* | Chỉ hỗ trợ độ chân thực vân đá travertine/marble kem và sắc đèn tuyến tính ấm; **tuyệt đối không sao chép** đá marble đen, bố cục bếp/phòng ăn hay bố cục khung ghép brochure. |

---

## 3. Góc máy và bố cục (Camera & Composition)

- **Chiều cao & vị trí đặt máy:** Góc nhìn **ngang tầm mắt (`eye-level`, cao khoảng `1.45m–1.55m`)**, đặt ngay phía trong ngưỡng cửa `Bathroom` nhìn xuôi theo chiều dọc không gian về phía **walk-in glass rain shower** ở cuối phòng.
- **Ống kính & kỷ luật đường thẳng:** Ống kính kiến trúc rộng **`24mm` tilt-shift**, bảo đảm toàn bộ đường đứng (mép gương, cạnh tường đá, khe vách kính buồng tắm, cạnh cửa kính) **thẳng đứng tuyệt đối**, không cong góc rộng hay biến dạng tỷ lệ bồn cầu/lavabo.
- **Tỷ lệ khung hình:** **`16:9` landscape** (độ phân giải mục tiêu **`2K`**).
- **Phân bổ thị giác trong khung hình (đảm bảo cả 3 thiết bị chính đều rõ):**
  - **Tiền – trung cảnh bên trái:** **Vanity đá travertine treo nổi + lavabo + gương đèn nền bo góc + 2 đèn tường dọc + kệ gỗ walnut dưới** là điểm nhấn giàu chi tiết gần nhất.
  - **Trung cảnh giữa–trái:** **Wall-hung toilet** hiển thị đầy đủ, sạch sẽ và tách bạch rõ giữa vanity và vách kính buồng tắm (không bị cạnh bàn đá che mất).
  - **Cuối phòng (trung tâm – phải):** **Walk-in glass rain shower** trong suốt mở sâu toàn bộ không gian, thấy rõ **bát sen mưa, tay sen và hốc tường âm** màu champagne-gold qua lớp kính trong phản xạ nhẹ.
  - **Sàn & trần:** Sàn đá travertine khổ lớn mờ kéo dài thông thoáng ở tiền cảnh; trần phẳng màu warm ivory tối giản có đèn downlight âm trần nhỏ và khe hắt ánh sáng ấm kín đáo.

---

## 4. Nội thất và vật liệu (Fixtures & Materials — Modern Warm Luxury)

- **Đá ốp tường & lát sàn:** **Đá travertine kem / cream limestone khổ lớn bề mặt honed/matte** (vân ngang tự nhiên dịu, mạch ghép siêu mảnh tinh xảo) ốp đồng bộ toàn bộ tường, sàn và khoang tắm — không dùng gạch bóng loáng hay đá đen tương phản gắt.
- **Vanity & lavabo:** Bệ đá travertine nguyên khối treo tường (floating vanity) có **chậu lavabo âm bàn màu trắng kem mờ** tinh gọn, mặt bàn giữ cực sạch (tối đa 1 đĩa xà phòng đá nhỏ và 2 chai dispenser tối giản đồng tông). Bên dưới đặt **kệ mở treo gỗ walnut ấm** đồng tông với gỗ ở Bedroom/Living Area, xếp gọn khăn tắm bông trắng/ngà.
- **Gương & đèn gương:** Gương đứng hình chữ nhật bo góc mềm, viền mảnh **brushed champagne-gold**, tích hợp **đèn LED hắt nền ấm (`backlit halo`)** phía sau gương, đi kèm hai đèn tường ống đứng mảnh bằng thủy tinh mờ + kim loại champagne-gold đối xứng hai bên.
- **Bồn cầu:** **Wall-hung toilet** sứ trắng mờ dáng tối giản hiện đại, gắn trên bệ tường hộp kỹ thuật thấp ốp travertine cùng nút xả âm tường chữ nhật mảnh màu brushed champagne-gold.
- **Buồng tắm mưa vách kính:** **Walk-in glass rain shower** dùng kính cường lực siêu trong (low-iron clear glass) có nẹp mảnh/tay nắm tối giản màu brushed champagne-gold, **bát sen mưa tròn/mảnh gắn tường-trần + tay sen + van trộn màu brushed champagne-gold**, hốc tường âm (recessed niche) gọn gàng và phễu thoát sàn dạng rãnh dài phẳng.
- **Kim loại nhấn:** Toàn bộ vòi nước, sen mưa, nút xả, viền gương và phụ kiện kính đồng nhất chất liệu **brushed champagne-gold (vàng sâm-panh xước mờ)** tiết chế, sang trọng, không chói bóng.
- **Không thêm thiết bị ngoài phạm vi:** Không đặt bồn tắm nằm (freestanding bathtub), không đặt lavabo đôi (double vanity), không đặt tủ quần áo hay cửa sổ ngoài không có trên thiết kế đã khóa.

---

## 5. Ánh sáng (Lighting & Atmosphere)

- **Nhiệt độ màu chủ đạo:** Ánh sáng kiến trúc ấm, sạch và trong trẻo ở dải **`2700K–3000K`** (tạo cảm giác spa 5 sao cao cấp, vừa đủ sáng rõ vật liệu đá kem và thiết bị vệ sinh mà không ngả vàng đục hay trắng lạnh bệnh viện).
- **Hệ lớp ánh sáng:**
  1. *Hero mirror & sconce light:* Vầng sáng gián tiếp ấm (`backlit halo`) tỏa mềm sau gương bo góc kết hợp ánh sáng dịu đều từ cặp đèn tường dọc hai bên.
  2. *Under-vanity & ceiling ambient wash:* Ánh sáng ẩn nhẹ dưới gờ vanity/kệ gỗ walnut và hệ đèn downlight âm trần nhỏ CRI cao làm nổi rõ kết cấu đá travertine mờ và bề mặt kính sạch.
  3. *Shower cove accent:* Ánh sáng ấm mềm dịu từ trần khoang tắm và hốc tường âm giúp đầu sen mưa champagne-gold và các giọt phản xạ tinh tế trên kính trong nổi bật tự nhiên.
- **Cảm xúc tổng thể:** Sạch sẽ tinh tươm, thư giãn chuẩn spa khách sạn hạng sang, giàu chiều sâu vật liệu đá – gỗ – kính – kim loại mờ.

---

## 6. Prompt tiếng Anh hoàn chỉnh (Ready to Paste into Google Flow)

```text
Create ONE ultra-photorealistic 16:9 landscape architectural interior photograph of the enclosed luxury Bathroom inside a compact hotel suite ("Master 01 — Superior") for NIKO TOWER HOTEL, styled in clean, refined Modern Warm Luxury.

REFERENCE CONTINUITY INSTRUCTIONS:
- Use the attached Floor Overview image (MASTER_01_SUPERIOR_VB.webp) as the exact fixture layout, material palette, and warm lighting anchor for this bathroom.
- Do NOT reproduce the elevated isometric cutaway angle, cutaway half-walls, open ceiling, or dark studio void from the Floor Overview. Render a true eye-level architectural interior photograph from inside a fully enclosed, ceilinged five-star hotel bathroom.
- If a secondary stone reference is attached, use it ONLY for subtle honed cream travertine texture realism—NEVER introduce black marble, kitchens, or brochure layouts.

CAMERA & COMPOSITION:
- True eye-level architectural photography (camera height approximately 1.45m–1.55m), shot on a 24mm architectural tilt-shift wide lens with strictly straight vertical lines and natural, undistorted proportions.
- Camera positioned just inside the Bathroom doorway looking lengthwise down the sleek rectangular travertine interior so that ALL THREE main fixtures remain clearly visible, well-separated, and unobstructed:
  1. Left foreground-to-midground: the floating travertine vanity with basin, warm backlit mirror, twin vertical sconces, and lower walnut wood shelf.
  2. Center-left midground: the minimalist wall-hung toilet mounted clearly beside the vanity.
  3. Far end of the room: the walk-in clear-glass rain shower enclosure opening the depth of the composition.

BATHROOM ARCHITECTURE, FIXTURES & MATERIALS (LOCKED TO FLOOR OVERVIEW):
- Stone Surfaces: Floor-to-ceiling large-format honed light-cream travertine / cream limestone slabs with subtle organic horizontal veining and hairline joints across all walls, shower interior, and matte non-slip travertine floor tiles.
- Floating Vanity & Basin: Monolithic floating light-cream travertine stone vanity with a clean integrated rectangular undermount matte-white basin, a slim brushed champagne-gold deck-mounted faucet, restrained minimal spa dispensers, and a floating warm walnut wood open shelf suspended below holding neatly folded crisp ivory hotel towels.
- Backlit Mirror & Wall Sconces: Vertical softly rounded-rectangle mirror framed in slim brushed champagne-gold with a warm indirect LED backlit halo (2700K–3000K) washing gently across the travertine wall, flanked symmetrically by two slender minimalist vertical warm-glow wall sconces in frosted glass and brushed champagne-gold.
- Wall-Hung Toilet: Minimalist matte-white wall-hung toilet mounted cleanly against a low travertine concealed-cistern ledge with a discreet brushed champagne-gold rectangular flush plate, positioned cleanly apart from the vanity and fully visible in the frame.
- Walk-In Glass Rain Shower: Spacious walk-in clear low-iron frameless glass shower enclosure at the far end of the bathroom with slim brushed champagne-gold hinges and pull handle, an overhead brushed champagne-gold rain shower head, matching handheld wand and minimalist mixer valve, a neat recessed travertine wall niche with minimal hotel bottles, and a flush linear floor drain.
- Metal Discipline: All faucets, shower fixtures, mirror trim, flush plate, and hardware finished consistently in understated brushed champagne-gold (matte satin, NEVER gaudy glossy yellow gold).
- Ceiling: Clean flat warm-ivory moisture-resistant minimalist ceiling with discreet recessed warm architectural downlights and a subtle perimeter cove glow.

LIGHTING & ATMOSPHERE:
- Warm, clean, luminous five-star spa lighting strictly in the 2700K–3000K range: glowing mirror backlight, twin warm sconces, gentle under-vanity wash, soft overhead recessed illumination, and a subtle warm glow inside the walk-in shower enclosure.
- Immaculate, uncluttered, serene luxury hospitality photography with authentic honed stone texture, crisp glass reflections, natural shadows, and balanced exposure.
```

---

## 7. Negative Prompt (Exclusion Instructions — Ready to Paste)

```text
Do NOT include any text, labels, room names, numbers, dimensions, legends, hotspot pins, UI overlays, watermarks, logos, or star icons. Do NOT include any people, human figures, reflections of a photographer or camera in the mirror, pets, robes, slippers, laundry baskets, cluttered toiletries, potted plants, or decorative flowers. Do NOT render an isometric view, top-down cutaway, half-height cutaway walls, missing ceiling, or dark studio void. Do NOT crop or upscale the Floor Overview image. Do NOT add a freestanding bathtub, a double vanity with two sinks, a window opening onto the street, dark black marble, glossy ceramic subway tiles, ornate baroque frames, bright shiny mirror-gold metal, or cold sterile blue/white fluorescent lighting. Do NOT obstruct or hide the vanity, wall-hung toilet, or walk-in glass rain shower behind doors, partitions, or awkward angles. Do NOT distort vertical lines or apply fisheye wide-angle warping. Do NOT copy external brochure layouts.
```

---

## 8. Checklist nghiệm thu ảnh (QC Checklist — Bathroom Detail)

Ảnh `Bathroom Detail` chỉ đạt nghiệm thu khi vượt qua toàn bộ **8 tiêu chí** dưới đây:

| # | Hạng mục kiểm tra | Tiêu chuẩn PASS |
| :-: | :--- | :--- |
| **1** | **Đúng phối cảnh nội thất độc lập (`16:9`, `2K`)** | Góc nhìn ngang tầm mắt (`eye-level`) thật bên trong phòng tắm kín có trần hoàn chỉnh; **không** phải crop từ Floor Overview cutaway; đường đứng thẳng tuyệt đối. |
| **2** | **Đá ốp travertine / cream stone đồng bộ** | Toàn bộ tường và sàn dùng đá travertine/cream stone mờ vân tự nhiên ấm áp đồng nhất với Version B; không xuất hiện đá đen hay gạch bóng sai ngôn ngữ. |
| **3** | **Vanity + lavabo + gương đèn nền + kệ walnut** | Thấy rõ bệ đá treo nổi có lavabo, gương bo góc viền mảnh có đèn nền ấm, cặp đèn tường dọc và kệ mở gỗ walnut xếp khăn gọn phía dưới. |
| **4** | **Wall-hung toilet rõ ràng & không bị che** | Bồn cầu treo tường tối giản hiện rõ trọn vẹn ở vị trí trung cảnh, tách bạch sạch sẽ với vanity và vách kính buồng tắm. |
| **5** | **Walk-in glass rain shower rõ thiết bị** | Buồng tắm kính trong ở cuối phòng thấy rõ đầu sen mưa trần/tường, tay sen, van điều chỉnh và hốc tường âm; không tự thêm bồn tắm nằm hay lavabo đôi. |
| **6** | **Kim loại brushed champagne-gold tiết chế** | Toàn bộ vòi, sen, nút xả, viền gương và bản lề kính đồng bộ màu vàng sâm-panh xước mờ tiết chế (không vàng bóng loáng rực mắt). |
| **7** | **Ánh sáng ấm, sạch và cao cấp (`2700K–3000K`)** | Ánh sáng ấm trong trẻo, không bị ám vàng đục hay trắng lạnh bệnh viện; gương không phản chiếu máy ảnh/người lạ. |
| **8** | **Sạch tuyệt đối theo Negative Prompt** | 0 chữ, 0 nhãn/UI/legend, 0 người, 0 lỗi hình học kính/vòi nước, không có watermark/biểu tượng lạ (ghi nhận rõ nếu nền tảng chèn dấu góc). |
