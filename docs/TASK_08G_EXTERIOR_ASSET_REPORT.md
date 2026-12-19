# BÁO CÁO NGHIỆM THU — TASK 08G: EXTERIOR BUILDING ASSET GENERATION

> **Dự án:** NIKO TOWER HOTEL *(khách sạn giả định lấy cảm hứng kiến trúc từ NIKO Tower)*  
> **Nhiệm vụ:** Task 08G — Sinh đúng **01 ảnh ngoại thất ban đêm** làm nguồn cho **2.5D Building Explorer**  
> **Ngày hoàn thành:** 2026-12-13  
> **Trạng thái:** **`GENERATED — PENDING PROJECT DIRECTOR REVIEW`** *(Đã tạo, đồng bộ và lưu bản gốc vào `references/generated/exterior/EXTERIOR_BUILDING_V1.webp`; chưa tạo bản production, chưa tích hợp `public/media/` hay chỉnh sửa `BuildingExplorer` theo đúng ranh giới Mục 4 & 6)*

---

## 1. Kết quả Generation, Đường dẫn, Kích thước & SHA-256

| Hạng mục | Giá trị thực tế |
| :--- | :--- |
| **Submit Job ID** | `flow_mxlr2re7_a5c092` *(submit duy nhất lúc `2026-12-13T11:18:15Z`)* |
| **Lỗi RPC phía plugin (nếu có)** | `[GENERATION_TIMEOUT] 点击 Start generation 后未捕获到生成 RPC 响应` — *hiện tượng timeout bắt RPC quen thuộc của plugin; máy chủ Google Flow vẫn hoàn tất render bình thường. Đã **tuyệt đối không retry / không tạo job thứ hai**, gọi `flow_sync_project_media({ limit: 15 })` để đồng bộ trực tiếp ảnh hoàn tất.* |
| **Synced Media Job ID** | `sync_85900e1ea55e` (`status: completed`, `2026-12-13T11:20:34Z`) |
| **Đường dẫn gốc trên plugin** | [sync_d490b0c8_85900e1ea55e.webp](file:///C:/Users/ADMIN/.gemini/antigravity/plugin_data/google-flow/outputs/sync_d490b0c8_85900e1ea55e.webp) |
| **Đường dẫn lưu trong dự án** | [EXTERIOR_BUILDING_V1.webp](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/exterior/EXTERIOR_BUILDING_V1.webp) |
| **Định dạng & Kích thước** | `WebP Lossless (VP8L)` · **`1600 × 900`** (`16:9`) · **`1,908,816 bytes`** (`1.82 MB`) |
| **SHA-256** | `85900E1EA55E42FCF6554DF8AD96CFF79987623D1D5609412D20EED4C24BF450` *(trùng khớp bit-by-bit với bản gốc từ Google Flow; mở đọc trực tiếp thành công)* |

---

## 2. Cấu hình, Reference Files & Credit Verification

| Hạng mục | Yêu cầu được phê duyệt | Xác minh thực tế |
| :--- | :--- | :--- |
| **Tài khoản & Active Project** | Đăng nhập hợp lệ | `logged_in` (`nvhlong1807@gmail.com`) · `Tháng 12 09 - 11:41` (`d490b0c8-1881-4dd5-8781-022e9c9e8944`) |
| **Composer / Mode / Model** | `Classic` · `Image` · `Nano Banana 3` | `classic` · `image` · `Nano Banana 3` |
| **Resolution / Ratio / Thinking / Count** | `2K` · `16:9` · `Medium` · `x1` | `2k` *(output `1600 × 900`)* · `16:9` · `medium` · `1` |
| **Reference Images (Đúng 2 ảnh)** | 1. `references/niko-tower/exterior/facade/p_4.jpg`<br>2. `references/niko-tower/exterior/facade/p_6.jpg`<br>*(Loại bỏ hoàn toàn `p_13.jpg`)* | Đã xác minh đúng 2 reference chips (`0 → 1 → 2`, `finalChips: 2`), **không** upload `p_13.jpg` |
| **Báo giá live ngay trước generation** | Phải khớp chính xác `"Generating will use 0 credits"`, `warningVisible: false` | **`"Generating will use 0 credits"`** (`exactZeroQuoteVerified: true`, `warningVisible: false`, xác minh lúc `11:17:25Z` ngay trước khi submit) |
| **Số dư Credit trước generation** | `flow_get_account_status({ refresh: true })` | **`1050 credits`** *(hàng đợi: `0 running / 19 total`)* |
| **Số dư Credit sau generation & sync** | `flow_get_account_status({ refresh: true })` | **`1050 credits`** *(hàng đợi: `0 running / 24 total`)* |
| **Credits bị trừ thực tế** | Đối chiếu trực tiếp trước – sau | **`0 credits`** |

---

## 3. Final Prompt & Negative Prompt đã sử dụng

### 3.1. Main Prompt (English)
```text
Create ONE ultra-photorealistic 16:9 landscape architectural exterior visualization of an independent, fictional flagship luxury high-rise hotel tower at night, styled in refined Nighttime Golden Luxury.

INDEPENDENT ARCHITECTURAL REDESIGN & REFERENCE INSTRUCTIONS:
- Use the attached architectural elevation references (p_4.jpg and p_6.jpg) strictly for high-level massing, proportion, and facade language inspiration: a tall, graceful multi-story luxury high-rise tower with a gently curved/chamfered corner silhouette, clear continuous rhythmic horizontal bronze-and-stone floor bands, slender dark-bronze vertical mullions, a refined multi-level arrival podium base, and a clean contemporary illuminated rooftop pergola crown.
- Maintain authentic multi-story high-rise proportions—do NOT compress or force the tower into only five physical floors; keep natural, realistic tall hotel tower story rhythm with clear, continuous, consistently spaced horizontal floor bands across the facade.
- Reinterpret and redesign this tower as a standalone fictional luxury hotel—do NOT copy any reference photograph verbatim, do NOT reproduce any brochure layout, and NEVER replicate any building name, developer name, rooftop lettering, or ground-floor retail signage from the references.

COMPOSITION, LEGIBILITY & CAMERA (CRITICAL FOR 2.5D BUILDING EXPLORER):
- Landscape 16:9 composition featuring ONE single iconic hotel tower rendered LARGE and clearly legible as the unmistakable visual centerpiece, filling most of the vertical frame while preserving clean breathing margins at top and bottom.
- Three-quarter elevated architectural perspective keeping BOTH the primary facade and the signature curved/chamfered architectural corner clearly visible with strong, readable three-dimensional massing depth.
- Preserve the COMPLETE building height strictly inside the 16:9 frame—from the entire street-level arrival podium at the bottom to the complete illuminated rooftop pergola crown at the top. Do NOT crop the crown or the base.
- Keep horizontal floor slabs and facade bands crisp, continuous, consistently spaced, and unobstructed across the tower so interactive SVG Floor Selector bands can later align accurately on the facade.
- Avoid excessive cascading trees, dense foliage, heavy dark shadows, deep darkness, or blinding light flares that obscure most of the facade—keep the architectural geometry and horizontal floor rhythm cleanly readable across the entire main elevation.

NIGHTTIME GOLDEN LUXURY LIGHTING & ATMOSPHERE:
- Deep blue-black midnight sky (#090B10 to #0D1626) with subtle atmospheric depth and calm nocturnal mood.
- Restrained, refined warm champagne-gold architectural lighting (2700K–3000K): crisp, controlled linear warm edge lighting tracing horizontal floor slab edges, the primary vertical corner spine, the arrival podium perimeter, and the sleek rooftop pergola crown.
- Natural, selective interior illumination: warm glowing interior light visible through scattered individual hotel suite windows—keep many suites softly dimmed or dark so the facade reads authentic and editorial (NEVER light all windows uniformly).
- Calm, muted low-rise nocturnal urban surroundings with subtle distant city depth and gentle street ambiance that anchor the base without competing with or overshadowing the hotel tower.
- Authentic five-star architectural visualization realism: genuine glass reflections, matte warm limestone and brushed dark-bronze facade materials, balanced natural exposure, and crisp architectural sharpness. Strictly realistic contemporary architecture—NO sci-fi neon, NO laser beams, NO fantasy glow, and NO over-saturated yellow cast.
```

### 3.2. Negative Prompt (English)
```text
Do NOT include any text, letters, words, logos, watermarks, star icons, building signage, rooftop lettering (strictly NO "HOANG DUONG GROUP", NO "NIKO TOWER"), retail storefronts or signs (strictly NO "Highlands Coffee", "Haidilao", "Circle K", or any shop logo), floor numbers, labels, arrows, UI overlays, or brochure borders/collages. Do NOT copy any reference brochure page verbatim. Do NOT crop the top rooftop crown or the bottom street-level podium out of the frame. Do NOT obscure the facade with oversized overhanging trees, dense greenery covering the floors, heavy blackness, glare, or tall competing buildings right next to the tower. Do NOT compress the building into a five-story low-rise. Do NOT light every window uniformly like a flat grid. Do NOT render bright daytime sky, harsh midday sunlight, heavy fog obscuring the facade, sci-fi cyberpunk neon, fantasy lighting, or exaggerated fish-eye distortion. Do NOT add arbitrary extra towers, skybridges, helipads, or ungrounded ornate domes.
```

---

## 4. Đánh giá trực quan sơ bộ ảnh `EXTERIOR_BUILDING_V1.webp` (Chờ Project Director nghiệm thu)

- **Bố cục & Độ rõ mặt đứng (`16:9`):** Một tòa tháp khách sạn duy nhất nằm lớn và rõ ngay trung tâm khung hình, giữ trọn vẹn **từ khối đế sảnh đón mặt phố đến đỉnh mái pergola phát sáng** (không cắt đỉnh, không cắt chân), hai biên trái–phải thoáng rộng trời đêm sâu rất thuận lợi cho giao diện **2.5D Building Explorer**.
- **Nhịp tầng ngang & Sẵn sàng cho SVG Floor Selector:** Toàn bộ mặt đứng chính và góc bo/vát thể hiện **các dải tầng ngang liên tục, rõ ràng, đều nhịp**, không bị cây rủ lớn, bóng tối hay chói sáng che khuất mặt đứng; giữ đúng tỷ lệ cao tầng thực tế (không ép còn 5 tầng vật lý).
- **Định hướng Nighttime Golden Luxury:** Bầu trời đêm xanh đen sâu, ánh sáng vàng champagne ấm tiết chế chạy dọc viền mái, gờ tầng và khối đế; các cửa sổ sáng ấm xen kẽ tự nhiên (không sáng đồng loạt), đô thị thấp tầng ven sông xung quanh êm dịu không lấn át tòa tháp; phong cách chân thực (không sci-fi/fantasy).
- **Sạch nhận diện thương hiệu:** **0 chữ, 0 logo, 0 `HOANG DUONG GROUP`, 0 `NIKO TOWER`, 0 biển hiệu bán lẻ (`Highlands Coffee`, v.v.), 0 viền brochure.**
- **Điểm lưu ý duy nhất cần ghi nhận:** Biểu tượng ngôi sao 4 cánh watermark nền tảng của Google Flow xuất hiện tại góc dưới bên phải (nằm trên mái nhà thấp tầng nền xa, **hoàn toàn ngoài khối tòa tháp** — hiện giữ nguyên file gốc theo đúng yêu cầu chưa tạo bản production derivative ở Mục 4; có thể xử lý sạch bằng reverse alpha-blending như Task 08D ở bước tích hợp sau khi Project Director phê duyệt ảnh).

---

## 5. Xác nhận tuân thủ ranh giới (Mục 4 & 6)

- Không ghi đè bất kỳ file nào đã tồn tại; chỉ tạo mới file gốc `references/generated/exterior/EXTERIOR_BUILDING_V1.webp`.
- Không tạo production derivative, không sửa `public/media/`, `BuildingExplorer`, tọa độ SVG tầng hay bất kỳ asset Master 01 nào.
- Không sửa mã nguồn plugin, parser, `flow-driver.mjs` hoặc `maxCredits`; không cài dependency mới; không commit/push/deploy.
- **Điểm dừng:** Dừng tại đây chờ Project Director nghiệm thu `EXTERIOR_BUILDING_V1.webp` trước khi thực hiện bước xử lý watermark và tích hợp vào `BuildingExplorer`.
