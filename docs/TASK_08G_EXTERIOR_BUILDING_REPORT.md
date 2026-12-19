# BÁO CÁO — TASK 08G: GENERATE EXTERIOR BUILDING ASSET

> **Dự án:** NIKO TOWER HOTEL *(khách sạn giả định lấy cảm hứng kiến trúc từ NIKO Tower)*  
> **Nhiệm vụ:** Task 08G — Tạo đúng 01 ảnh AI ngoại thất ban đêm làm nền chính thức cho **2.5D Building Explorer**  
> **Ngày thực hiện:** 2026-12-13  
> **Trạng thái tổng thể:** **`STOPPED AT CREDIT GATE — CHƯA SINH ẢNH (Google Flow hiển thị "Generating will use 0 credits" & yêu cầu Task 08G bị cắt ngang tại Mục 5 mục 4)`**  
> **Xác nhận an toàn:**
> - **KHÔNG** gọi `flow_generate`, **KHÔNG** nhấn `Start generation` (`startGenerationClicked: false`), **KHÔNG** tạo job mới (hàng đợi giữ nguyên `0 running / 19 total`).
> - **Số credits đã tiêu thụ:** **`0 credits`** (số dư live trước và sau đều là **`1050 credits`**).
> - **KHÔNG** sửa Credit Gate/plugin, **KHÔNG** chỉnh sửa bộ asset Master 01 hay mã nguồn website.

---

## 1. Lý do dừng bắt buộc tại Credit Gate (Mục 5)

1. **Báo giá thực tế trên Google Flow UI sau khi cấu hình và upload đủ 3 ảnh tham chiếu:**
   - Nguồn DOM chuyên dụng: `<flow-credit-cost-label class="settings-credit-cost">`
   - **Nguyên văn hiển thị:** **`"Generating will use 0 credits"`** (`quote: 0`, `warningVisible: false`).
   - Theo nguyên tắc Fail-Closed Credit Gate nhất quán xuyên suốt các tác vụ trước (ngoại lệ `0 credits` ở Task 08C-3, 08C-4, 08C-5 chỉ áp dụng riêng cho từng task đó và không tự động kế thừa), hệ thống **dừng trước khi nhấn Generate** để xin phê duyệt riêng cho Task 08G.
2. **Nội dung yêu cầu Task 08G gửi vào bị ngắt ngay dòng 4 Mục 5:**
   - Tin nhắn dừng ở dòng *"4. Đọc chính xác mức credit mà giao diện Flow hiển thị cho cấu hình cuối cùng"*, chưa có phần điều kiện ngân sách/đường dẫn lưu đích và tiêu chí nghiệm thu phía sau. Việc dừng tại Credit Gate giúp Project Director bổ sung đầy đủ yêu cầu còn lại (nếu có) trước khi chạy duy nhất 01 lần sinh ảnh.
3. **Bằng chứng live UI:** [task_08g_preflight_post_upload_quote.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/task_08g_preflight_post_upload_quote.png)

---

## 2. Trạng thái tài khoản, Cấu hình Classic Composer & 3 Ảnh tham chiếu đã kiểm tra

| Hạng mục | Yêu cầu Task 08G | Trạng thái xác minh thực tế | Kết quả |
| :--- | :--- | :--- | :---: |
| **Tài khoản & Active Project** | Đăng nhập hợp lệ | `logged_in` (`nvhlong1807@gmail.com`) · `Tháng 12 09 - 11:41` (`d490b0c8-1881-4dd5-8781-022e9c9e8944`) | **PASS** |
| **Số dư live trước & sau** | Kiểm tra trực tiếp | **`1050 credits`** → **`1050 credits`** (chênh lệch `0 credits`) | **PASS** |
| **Composer Mode** | `Classic` | `classic` | **PASS** |
| **Mode / Model** | `Image` · `Nano Banana 3` | `Image` (`modeImage: true`) · `🍌 Nano Banana 3` (`model: true`) | **PASS** |
| **Resolution / Aspect Ratio** | `2K` · `16:9` | `2k` (`resolution: true`) · `16:9` (`aspectRatio: true`) | **PASS** |
| **Thinking / Count** | `Medium` · `1` | `Medium` (*Balanced depth*, `thinking: true`) · `x1` (`count: true`) | **PASS** |
| **Reference 1** | `references/niko-tower/exterior/facade/p_4.jpg` | Tồn tại (`3,013,669 B`), upload HTTP `200`, chip `0 → 1` | **PASS** |
| **Reference 2** | `references/niko-tower/exterior/facade/p_6.jpg` | Tồn tại (`2,712,748 B`), upload HTTP `200`, chip `1 → 2` | **PASS** |
| **Reference 3** | `references/niko-tower/architecture/details/p_13.jpg` | Tồn tại (`1,387,005 B`), upload HTTP `200`, chip `2 → 3` | **PASS** |
| **Báo giá hậu upload** | Đọc chính xác trên UI | **`"Generating will use 0 credits"`** | **STOPPED (AWAITING APPROVAL)** |

> **Lưu ý quan sát rủi ro chữ brochure từ `p_13.jpg`:** Như thấy rõ trên ảnh chụp màn hình kiểm tra, `p_13.jpg` là trang brochure ghép 3 khung nền kem có dòng tiêu đề tiếng Việt cỡ lớn (*"NƠI KHÔNG GIAN KỂ NÊN CÂU CHUYỆN THỊNH VƯỢNG RIÊNG CỦA BẠN"*), trong khi `p_4.jpg` và `p_6.jpg` là hai phối cảnh toàn khối tràn khung (chỉ có chữ mái và disclaimer nhỏ ở đáy). Project Director có thể chốt giữ **cả 3 ảnh** hoặc chỉ dùng **2 ảnh toàn khối `p_4.jpg` + `p_6.jpg`** để giảm tối đa nguy cơ mô hình bị ảnh hưởng bởi khung ghép brochure.

---

## 3. Prompt tiếng Anh & Negative Prompt đã chuẩn bị sẵn (Chờ Project Director duyệt)

### 3.1. Main Prompt (English — Ready for Google Flow / Nano Banana 3)
```text
Create ONE ultra-photorealistic 16:9 landscape architectural exterior visualization of an independent, fictional flagship luxury high-rise hotel tower at night, styled in refined Nighttime Golden Luxury.

INDEPENDENT ARCHITECTURAL REDESIGN & REFERENCE INSTRUCTIONS:
- Use the attached architectural references strictly for high-level massing inspiration: a slender sculptural high-rise tower with a gently curved/chamfered corner silhouette, rhythmic horizontal bronze-and-stone floor bands, slender dark-bronze vertical mullions, a landscaped multi-level podium base, and a clean contemporary illuminated rooftop pergola crown.
- Reinterpret and redesign this tower as a standalone fictional luxury hotel—do NOT copy any reference photograph verbatim, do NOT reproduce any brochure layout, and NEVER replicate any developer name, building name, rooftop lettering, or ground-floor retail signage from the references.

COMPOSITION & CAMERA (CRITICAL FOR 2.5D BUILDING EXPLORER):
- Landscape 16:9 composition featuring ONE single iconic hotel tower positioned cleanly as the dominant visual centerpiece (centered or gently balanced with generous dark night-sky breathing room on the left and right).
- Three-quarter elevated architectural perspective revealing two primary facades and the rounded/chamfered architectural corner with clear three-dimensional massing depth.
- Full building height strictly visible inside the frame—from the refined landscaped street-level arrival podium at the bottom to the complete illuminated rooftop pergola crown at the top. Do NOT crop the rooftop crown or the base of the tower.
- Keep horizontal floor slabs and facade bands crisp, legible, and architecturally well-spaced so clean interactive SVG Floor Selector bands can later align accurately across the facade.

NIGHTTIME GOLDEN LUXURY LIGHTING & ATMOSPHERE:
- Deep blue-black midnight sky (#090B10 to #0D1626) with subtle atmospheric depth and calm nocturnal mood.
- Restrained, refined warm champagne-gold architectural lighting (2700K–3000K): subtle linear warm edge lighting tracing selected horizontal balcony undersides, the primary vertical corner spine, the landscaped podium terraces, and the sleek rooftop pergola rim.
- Natural, selective interior illumination: warm glowing interior light visible through scattered individual hotel suite windows—keep many suites softly dimmed or dark so the facade reads authentic and editorial (NEVER light all windows uniformly).
- Calm, muted low-rise nocturnal urban surroundings with subtle distant city depth and soft warm street ambiance that frame the base without competing with or overshadowing the hotel tower.
- Authentic five-star architectural photography realism: genuine glass reflections, matte warm limestone/bronze facade textures, refined natural shadows. Strictly realistic contemporary architecture—NO sci-fi neon, NO futuristic laser beams, NO fantasy glow, and NO over-saturated yellow cast.
```

### 3.2. Negative Prompt (English — Exclusion Instructions)
```text
Do NOT include any text, letters, words, logos, watermarks, star icons, building signage, rooftop lettering (strictly NO "HOANG DUONG GROUP", NO "NIKO TOWER"), retail storefronts or signs (strictly NO "Highlands Coffee", "Haidilao", "Circle K", or any shop logo), floor numbers, labels, arrows, UI overlays, or brochure borders/collages. Do NOT copy any reference brochure page verbatim. Do NOT crop the top rooftop crown or the bottom entrance podium out of the frame. Do NOT place tall competing skyscrapers right next to the tower that obscure or overpower its silhouette. Do NOT light every window uniformly like a flat grid. Do NOT render bright daytime sky, harsh midday sunlight, heavy fog obscuring the facade, sci-fi cyberpunk neon, fantasy lighting, or exaggerated fish-eye distortion. Do NOT add arbitrary extra towers, bridges, helipads, or ungrounded ornate domes.
```

---

## 4. Các điểm cần Project Director xác nhận trước khi thực thi 01 lần sinh ảnh

1. **Phê duyệt ngoại lệ Credit Gate `0 credits` cho riêng Task 08G:** Cho phép thực hiện **đúng 01 lần sinh ảnh ngoại thất** khi Google Flow hiển thị chính xác **`Generating will use 0 credits`** (giữ trần an toàn `maxCredits = 100`, không retry tự động).
2. **Xác nhận bộ Reference Images cuối cùng:** Dùng **2 ảnh toàn khối (`p_4.jpg` + `p_6.jpg`)** để tránh rủi ro khung ghép & chữ brochure cỡ lớn từ `p_13.jpg`, hay giữ **đủ 3 ảnh (`p_4.jpg` + `p_6.jpg` + `p_13.jpg`)**?
3. **Xác nhận đường dẫn lưu đích & yêu cầu còn lại của Task 08G (nếu bị cắt ở tin nhắn trước):** Dự kiến lưu bản gốc vào `references/generated/exterior/EXTERIOR_BUILDING_V1.webp` (chưa tích hợp đè lên `BuildingExplorer` cho tới khi Project Director nghiệm thu ảnh).
