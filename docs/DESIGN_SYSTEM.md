# DESIGN SYSTEM — NIKO TOWER HOTEL

> **Trạng thái tài liệu:** Bản chuẩn hóa sau kiểm định & đồng bộ tiêu chuẩn Floor Selector / Hiệu năng (Draft v1.2 — 2026-12-14; toàn bộ token và quy chuẩn dưới đây ở trạng thái `[PROPOSED]` / `[PENDING OWNER APPROVAL]` trừ các nguyên tắc được đánh dấu `[APPROVED]` riêng)  
> **Cơ sở tham chiếu:** [DESIGN_DIRECTION.md](./DESIGN_DIRECTION.md), [PRODUCT_BLUEPRINT.md](./PRODUCT_BLUEPRINT.md), [MVP_SCOPE.md](./MVP_SCOPE.md), [OPEN_DECISIONS.md](./OPEN_DECISIONS.md)  
> **Quy ước nhãn trạng thái:** `[APPROVED]` · `[PROPOSED]` · `[PENDING OWNER APPROVAL]` · `[OPTIONAL / POST-MVP]`  
> **Lưu ý quản trị:** Định hướng **HYBRID LUXURY** và **Opening Cinematic – Golden Luxury** đã `[APPROVED]`. Toàn bộ mã màu HEX, font chữ, thang cỡ chữ, breakpoint và cấu hình component dưới đây là `[PROPOSED]` — **không phải bảng màu, font hay logo chính thức cho đến khi chủ dự án phê duyệt (`OD-07`, `OD-12`).**

---

## 1. Color Palette & Mã màu HEX `[PROPOSED]` `[PENDING OWNER APPROVAL: OD-07]`

Bảng màu giữ nguyên bản sắc **Golden Luxury** (Obsidian đêm sâu + Champagne Gold sang trọng) đồng thời hiệu chỉnh độ tương phản đạt chuẩn **WCAG 2.1 AA** cho mọi văn bản thường trên toàn bộ bề mặt tối và bề mặt sáng tùy chọn.

### 1.1. Dark Cinematic & Architectural Surfaces *(Chủ đạo `[PROPOSED]`)*

| Token CSS | Tên màu | Mã HEX / RGBA | Vai trò sử dụng |
| :--- | :--- | :--- | :--- |
| `--color-bg-obsidian` | Obsidian Night | `#090B10` | Nền trang chủ đạo (Opening, Hero, Room Stage) |
| `--color-bg-twilight` | Deep Twilight | `#11151E` | Nền panel thông tin tầng, Booking Drawer, thẻ nội dung |
| `--color-bg-elevated` | Architectural Slate | `#181D29` | Bề mặt nổi, trạng thái hover nhẹ, nền swatch bar |
| `--color-surface-glass` | Frosted Obsidian | `rgba(17, 21, 30, 0.78)` | Nút `Skip Intro`, thanh điều hướng khi cuộn (kèm `blur(12px)`) |
| `--color-border-subtle` | Hairline Slate | `#242B3A` | Đường kẻ chia khu vực `1px`, viền input mặc định *(trang trí/viền)* |

### 1.2. Champagne Gold Accent System *(Sợi chỉ Golden Luxury `[PROPOSED]`)*

| Token CSS | Tên màu | Mã HEX / RGBA | Vai trò sử dụng & Giới hạn tương phản |
| :--- | :--- | :--- | :--- |
| `--color-gold-glow` | Champagne Highlight | `#E8D2A6` | Điểm nhấn sáng, nhãn active, focus ring (`13.31:1` trên `#090B10`, `11.39:1` trên `#181D29` — đạt AAA cho văn bản thường) |
| `--color-gold-champagne` | Champagne Gold | `#C9A96E` | Nền nút Primary, viền tầng active, nhãn nhấn trên nền tối (`8.79:1` trên `#090B10`, `8.16:1` trên `#11151E` — đạt AAA cho văn bản thường trên nền tối) |
| `--color-gold-antique` | Brushed Bronze | `#9B7C45` | **Chỉ dùng cho trang trí, đường viền, trạng thái pressed hoặc chữ lớn/UI trên nền tối** — **KHÔNG dùng cho văn bản thường trên nền sáng** |
| `--color-gold-halo` | Champagne Ambient Halo | `rgba(201, 169, 110, 0.16)` | Phủ sáng trang trí cho vùng tầng hover/active *(không dùng đơn lẻ làm chỉ báo duy nhất)* |
| `--color-gold-border` | Champagne Hairline | `rgba(201, 169, 110, 0.38)` | Viền trang trí hairline cho panel glass và nút Ghost |

### 1.3. Typography & Ink trên nền tối `[PROPOSED]`

| Token CSS | Tên màu | Mã HEX | Tương phản trên `#090B10` | Tương phản trên `#11151E` | Tương phản trên `#181D29` | Vai trò sử dụng |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--color-text-primary` | Warm Ivory | `#F5F1E8` | `17.46:1` (AAA) | `16.20:1` (AAA) | `14.94:1` (AAA) | Tiêu đề, nội dung chính, nhãn quan trọng |
| `--color-text-secondary` | Soft Limestone | `#BDB6A8` | `9.77:1` (AAA) | `9.06:1` (AAA) | `8.36:1` (AAA) | Mô tả editorial, thông số phòng |
| `--color-text-tertiary` | Warm Pewter *(đã hiệu chỉnh từ `#858077`)* | `#969187` | `6.28:1` (AA+) | `5.82:1` (AA+) | `5.37:1` (AA+) | Văn bản phụ, caption `12px`, placeholder, disclaimer — **đạt WCAG AA trên mọi bề mặt tối** |
| `--color-text-on-gold` | Deep Ink | `#111318` | `8.30:1` trên `#C9A96E` (AAA) | `12.56:1` trên `#E8D2A6` (AAA) | — | Chữ trên nút Primary nền Champagne Gold |

### 1.4. Optional Warm Editorial Light Accent `[OPTIONAL / POST-MVP]` `[PENDING OWNER APPROVAL: OD-07]`

*(Chỉ sử dụng nếu chủ dự án phê duyệt bổ sung mảng nền sáng cho phần Editorial hoặc thẻ xác nhận.)*

| Token CSS | Tên màu | Mã HEX | Tương phản trên `#F5F0E6` | Vai trò sử dụng |
| :--- | :--- | :--- | :--- | :--- |
| `--color-editorial-paper` | Warm Alabaster | `#F5F0E6` | — | Nền mảng editorial sáng tùy chọn |
| `--color-editorial-stone` | Limestone Mist | `#E8E0D2` | — | Viền/khối phụ trên nền sáng *(trang trí)* |
| `--color-editorial-ink` | Architectural Charcoal | `#1A1917` | `15.47:1` (AAA) | Văn bản chính trên nền sáng |
| `--color-editorial-muted` | Warm Umber | `#5E584E` | `6.20:1` (AA+) | Văn bản phụ trên nền sáng |
| `--color-gold-ink-light` | Deep Antique Bronze *(mới bổ sung)* | `#785E2F` | `5.37:1` (AA+) | Văn bản nhấn ánh đồng trên nền sáng (thay cho `#9B7C45` vốn chỉ đạt `3.45:1`) |

### 1.5. Semantic Status Colors `[PROPOSED]`

| Token CSS | Tên màu | Mã HEX | Tương phản trên `#11151E` / `#181D29` | Vai trò sử dụng |
| :--- | :--- | :--- | :--- | :--- |
| `--color-status-success` | Muted Jade | `#73A68B` | `6.57:1` / `6.06:1` (AA+) | Trạng thái xác nhận Simulated Booking |
| `--color-status-error` | Terracotta Rose | `#CC7D6E` | `5.85:1` / `5.40:1` (AA+) | Thông báo lỗi form Booking Demo |
| `--color-status-info` | Champagne Info | `#D4B47A` | `9.23:1` / `8.51:1` (AAA) | Nhãn `Concept Demo` / thông báo mô phỏng |

### 1.6. Quy tắc phân biệt cấp độ tương phản Accessibility (WCAG 2.1) `[PROPOSED]`
- **Văn bản thường (`< 18pt` / `< 24px`, hoặc `< 14pt bold`):** Bắt buộc đạt **`>= 4.5:1`** (WCAG AA). Chỉ dùng `--color-text-primary`, `--color-text-secondary`, `--color-text-tertiary`, `--color-gold-champagne`/`--color-gold-glow` (trên nền tối), `--color-text-on-gold` (trên vàng), hoặc các màu semantic đã kiểm định.
- **Văn bản lớn (`>= 24px` hoặc `>= 18.66px bold`) & thành phần UI tương tác (viền nút, focus ring, vùng tầng active):** Đạt tối thiểu **`>= 3.0:1`**.
- **Chi tiết trang trí thuần túy (`--color-border-subtle`, `--color-gold-border`, `--color-gold-halo`, `--color-gold-antique` dạng viền):** Miễn yêu cầu tỷ lệ chữ, nhưng **không bao giờ dùng làm dấu hiệu duy nhất** thể hiện trạng thái chọn (phải đi kèm nhãn chữ, viền rõ hoặc `aria-pressed`/`aria-selected`).

---

## 2. Typography & Phân cấp chữ `[PROPOSED]` `[PENDING OWNER APPROVAL: OD-07, OD-12]`

> **Đồng bộ ngôn ngữ (`OD-02` — `[APPROVED]`):** Website MVP chỉ hiển thị **tiếng Anh (English)** và không triển khai language switcher; toàn bộ typography đề xuất chỉ cần tối ưu cho bộ ký tự `latin` (bộ font và phương thức tải vẫn đang chờ duyệt tại `OD-07` và `OD-12`).

### 2.1. Hệ font chữ & Chiến lược tải font `[PROPOSED]`

```css
:root {
  --font-display: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
}
```

- **Display / Editorial Serif (`Cormorant Garamond`):** Đường nét mảnh cao cấp, phù hợp tiêu đề và wordmark tiếng Anh. *(Phương án dự phòng nếu cần nét đậm hơn trên màn hình nhỏ: `Playfair Display`.)*
- **UI & Body Sans-Serif (`Plus Jakarta Sans`):** Hình học rõ nét, hỗ trợ số liệu thẳng hàng (`font-variant-numeric: tabular-nums`). *(Phương án dự phòng: `Inter`.)*
- **Chiến lược tải font (`[PENDING OWNER APPROVAL: OD-12]`):**
  - *Đề xuất ưu tiên:* Tự lưu bộ `.woff2` (subset `latin` cho website tiếng Anh theo `OD-02`, chỉ tải các weight thực dùng: `400`, `500`, `600`) trong `public/fonts/` kèm `font-display: swap` để ổn định tốc độ tải, không phụ thuộc mạng ngoài và hạn chế giật chữ ở wordmark.
  - *Phương án thay thế:* Tải từ Google Fonts CDN trong `index.html` kèm `preconnect` và `display=swap`.

### 2.2. Type Scale & Phân cấp chữ `[PROPOSED]`

| Cấp độ | Token CSS | Font Family | Cỡ chữ (`clamp`) | Line Height | Letter Spacing | Weight | Ứng dụng |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | `--text-display` | Display Serif | `clamp(2.5rem, 5vw, 4.75rem)` (`40px → 76px`) | `1.04` | `+0.04em` | `400–500` | Wordmark kết thúc Opening, tiêu đề Hero |
| **H1 Section** | `--text-h1` | Display Serif | `clamp(2rem, 3.4vw, 3.25rem)` (`32px → 52px`) | `1.12` | `+0.02em` | `500` | Tiêu đề Floor Selector, Room Experience |
| **H2 Feature** | `--text-h2` | Display Serif | `clamp(1.5rem, 2.2vw, 2.25rem)` (`24px → 36px`) | `1.18` | `+0.015em` | `500` | Tên tầng nổi bật, tên hạng phòng |
| **H3 Card / Drawer** | `--text-h3` | Display Serif | `clamp(1.25rem, 1.5vw, 1.5rem)` (`20px → 24px`) | `1.25` | `+0.01em` | `500` | Tiêu đề Booking Demo, tiêu đề phụ |
| **Editorial Lead** | `--text-lead` | UI Sans | `clamp(1rem, 1.2vw, 1.125rem)` (`16px → 18px`) | `1.65` | `0` | `400` | Đoạn dẫn dưới Hero, mô tả phòng |
| **Body** | `--text-body` | UI Sans | `0.9375rem` (`15px`) | `1.65` | `0` | `400` | Nội dung chi tiết, form Booking Demo |
| **Label / Eyebrow** | `--text-eyebrow` | UI Sans | `0.75rem` (`12px`, `UPPERCASE`) | `1.4` | `+0.18em` | `500` | Nhãn mục, tên vật liệu, số tầng |
| **UI Button / Nav** | `--text-ui` | UI Sans | `0.8125rem` (`13px`, `UPPERCASE`) | `1.2` | `+0.14em` | `500` | CTA buttons, Navigation, `Skip Intro` |
| **Caption / Index** | `--text-caption` | UI Sans (`tabular-nums`) | `0.75rem` (`12px`) | `1.5` | `+0.04em` | `400` | Chỉ mục `01 / 04`, disclaimer, ghi chú |

---

## 3. Spacing, Layout Grid & Visual Rules `[PROPOSED]`

### 3.1. Spacing Scale (bội số `4px` / `8px`)
- `--space-1`: `4px` | `--space-2`: `8px` | `--space-3`: `12px` | `--space-4`: `16px`
- `--space-6`: `24px` | `--space-8`: `32px` | `--space-12`: `48px` | `--space-16`: `64px`
- `--space-20`: `80px` | `--space-24`: `96px`
- **Section Rhythm:** Khoảng cách dọc giữa các khu vực chính `80px–112px` (Desktop/Laptop) và `48px–64px` (Tablet/Mobile).

### 3.2. Breakpoints & Grid System (Thống nhất toàn tài liệu)
- `--container-max`: `1440px` (khung ảnh cinematic Opening/Hero cho phép full-bleed `100vw`).
- **Desktop Wide (`>= 1280px`):** `12 cột`, margin `64px`, gutter `24px`.
- **Laptop & Tablet Landscape (`1024px – 1279px`):** `12 cột`, margin `40px`, gutter `20px`. *(Lưu ý: trên **Tablet Landscape `1024px+`** sử dụng màn hình cảm ứng — `hover: none` / `pointer: coarse` — không phụ thuộc tương tác hover và bắt buộc giữ touch target tối thiểu **`>= 44×44px`**.)*
- **Tablet Portrait (`768px – 1023px`):** `8 cột`, margin `32px`, gutter `20px`.
- **Mobile (`<= 767px`):** `4 cột`, margin `20px`, gutter `16px`.

### 3.3. Border Radius & Hairline Rules
- **Hình học kiến trúc:** `--radius-sm: 2px`, `--radius-md: 4px` cho nút chính, panel, khung ảnh, input.
- **Pill / Circle chọn lọc:** `--radius-pill: 9999px` cho `Skip Intro`, badge `Concept Demo` và swatch vật liệu (nếu chọn dạng tròn).
- **Hairlines:** Dùng `1px solid var(--color-border-subtle)` hoặc `1px solid var(--color-gold-border)`; tránh bóng đổ dày nặng.

---

## 4. Core UI Components Specification `[PROPOSED]`

### 4.1. Buttons
- **Primary Champagne (`variant="primary"`):** Nền `--color-gold-champagne`, chữ `--color-text-on-gold`, `min-height: 48px`, `padding: 0 28px`. Hover: nền `--color-gold-glow`.
- **Architectural Ghost (`variant="ghost"`):** Nền trong suốt, viền `1px solid var(--color-gold-border)`, chữ `--color-text-primary`. Hover: nền `--color-gold-halo`, viền `--color-gold-champagne`.
- **Skip Intro Pill (`variant="skip"`):** Nền `--color-surface-glass`, viền `1px solid var(--color-gold-border)`, `backdrop-filter: blur(12px)`, `min-height: 44px`, `padding: 0 20px`, chữ `--color-text-primary`.
- **Focus Visible (Chuẩn WCAG 2.1):** `outline: 2px solid var(--color-gold-glow); outline-offset: 3px;` trên mọi phần tử tương tác.

### 4.2. Floor Selector Controls *(Đồng bộ quy chuẩn Floor Selector kiến trúc `[APPROVED]` tại [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md))*
- **Tower Stage & SVG Coordinate Lock:** Ảnh `exterior-floor-selector.webp` luôn render trong khung khóa tỷ lệ **`aspect-ratio: 16 / 9`** (không crop `object-fit: cover` làm lệch tọa độ) kèm `<svg>` khớp 1:1 `viewBox` với kích thước gốc ảnh nền (`preserveAspectRatio="xMidYMid meet"`) phủ `inset: 0`.
  - **Hình học polygon kiến trúc `[APPROVED]`:** Không dùng các hình chữ nhật đồng kích thước; dùng **polygon bám đường biên & góc bo phối cảnh** của từng dải tầng, hỗ trợ liên kết **2 polygon (mặt đứng chính + mặt bên phải)** theo cùng một nhóm trạng thái `floorId`.
  - **Integrated Highlight (không phủ vàng đục) `[APPROVED]` / Token gợi ý `[PROPOSED]`:**
    - Default region: `fill: transparent; stroke: rgba(201, 169, 110, 0.22); stroke-width: 1;`
    - Hover / Focus region: viền mảnh Champagne Gold chạy sát mép slab (`stroke: #E8D2A6; stroke-width: 1.5;`) kết hợp ánh sáng ấm cực nhẹ (`fill: rgba(201, 169, 110, 0.14);`), **giảm nhẹ độ nổi bật các tầng không được chọn**, tuyệt đối không phủ mảng vàng đục che kiến trúc.
    - Active / Selected region *(Tất cả thiết bị)*: giữ trạng thái phát sáng kiến trúc (`fill: rgba(201, 169, 110, 0.20); stroke: #C9A96E; stroke-width: 2;`), sau đó zoom có định hướng + crossfade sang Floor Overview bằng CSS/React.
- **Synchronized Floor Selection Control:**
  - *Desktop/Laptop (`hover: hover`):* Danh sách tầng dọc (`min-height: 52px` mỗi mục) đồng bộ 2 chiều với SVG polygons.
  - *Tablet Landscape (`1024px+`, cảm ứng `hover: none` / `pointer: coarse`):* Giữ bố cục split ngang nhưng **không phụ thuộc hover**, bảo đảm mọi nút chọn tầng đạt tối thiểu **`44×44px`** và đồng bộ tức thì với SVG highlight.
  - *Tablet Portrait & Mobile (`<= 1023px`):* Thanh chọn tầng cuộn ngang / danh sách chạm (`min-height: 44px`, vùng chạm thoải mái) đóng vai trò điều khiển chọn tầng chính; lớp SVG phía trên hiển thị highlight trực quan cho tầng đang chọn mà không ép người dùng chạm vào dải tầng mỏng trên ảnh.

### 4.3. Floor Material Switcher Swatches
- Nút `<button type="button" aria-pressed={isActive}>`, vùng chạm tối thiểu `44×44px`.
- Hiển thị `swatch-{materialId}.webp` (`36×36px` hoặc `44×44px`) + tên vật liệu rõ ràng.
- Trạng thái active: vòng ngoài `2px solid var(--color-gold-champagne)` cách mẫu texture `3px`, chữ sáng `--color-text-primary`.

### 4.4. Simulated Booking Form Controls
- Input/Select: nền `rgba(255, 255, 255, 0.03)`, viền `1px solid var(--color-border-subtle)`, `min-height: 48px`, chữ `--color-text-primary`, placeholder `--color-text-tertiary` (`#969187`).
- Focus: viền `--color-gold-champagne`.
- Concept Notice Box: viền trái `2px solid var(--color-gold-champagne)`, nền `rgba(201, 169, 110, 0.08)`, ghi rõ đây là mô phỏng frontend, không giao dịch thật.

---

## 5. Responsive Design Specification `[PROPOSED]` `[PENDING OWNER APPROVAL: OD-09]`

| Breakpoint | Khung tham chiếu | Opening Cinematic | Home & Hero | Floor Selector | Room Experience & Material Switcher | Booking Demo |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Desktop Wide** (`>= 1280px`) | `1440×900` | Full-viewport `100svh` (`16:9` cover, Safe Zone trung tâm `35%–65%`); `Skip Intro` góc dưới phải (`32px`) | Full-viewport `100svh`; Editorial block góc dưới trái trên scrim tối; tòa nhà ở trục trung tâm | Split `7/12` Visual (`16:9` + SVG tương tác) + `5/12` Panel tầng đồng bộ | Split `8/12` Stage `16:9` + Material Bar ngay dưới ảnh + `4/12` Editorial Info Rail | Slide-over Drawer phải (`width: 480px`, `100dvh`) |
| **Laptop & Tablet Landscape** (`1024px – 1279px`) | `1280×800` / `1024×768` | Full-viewport `100svh` (như Desktop Wide); `Skip Intro` góc dưới phải (`24px`) | Full-viewport `100svh`; Editorial block gọn góc dưới trái (`5/12`) | Split `7/12` Visual (`16:9` + SVG polygon đồng bộ) + `5/12` Panel tầng (`>= 44×44px`; Tablet Landscape cảm ứng không phụ thuộc hover) | Split `8/12` Stage `16:9` + Material Bar ngay dưới ảnh + `4/12` Info Rail | Slide-over Drawer phải (`width: 440px`, `100dvh`) |
| **Tablet Portrait** (`768px – 1023px`) | `834×1194` / `768×1024` | Full-viewport `100svh`, `object-position: center` giữ tòa nhà trong Safe Zone; `Skip Intro` góc dưới phải (`24px`) | `100svh`; Editorial block góc dưới trái (`6/8` cột) | Xếp dọc gọn: Visual `16:9` không cắt (SVG highlight đồng bộ) + bộ chọn tầng dạng hàng/lưới (`>= 44px`) + thẻ tầng | Stage `16:9` toàn chiều ngang + Material Bar ngay sát dưới ảnh + Info 2 cột phía dưới | Slide-over Drawer (`width: 440px`) hoặc Sheet giữa `max-width: 560px` |
| **Mobile** (`<= 767px`) | `390×844` / `375×812` | `100svh`, `object-fit: cover; object-position: center` (tòa nhà luôn ở trung tâm Safe Zone); `Skip Intro` góc dưới phải tôn trọng `env(safe-area-inset-bottom)` | `100svh`; Nav gọn (wordmark + nút điều hướng gọn); khối tiêu đề + CTA xếp gọn phía dưới trên gradient tối | **Xếp dọc, không phụ thuộc SVG touch:** Ảnh `16:9` giữ nguyên tỷ lệ (SVG chỉ làm highlight trực quan) + **bộ chọn tầng cuộn ngang/danh sách (`>= 44px`)** ngay dưới ảnh + thẻ thông tin tầng | Ảnh phòng giữ rõ vùng sàn (`16:10` neo `object-position: center bottom` hoặc `16:9` nguyên khung) + **Material Switcher cuộn ngang 1 hàng** ngay dưới ảnh + mô tả & nút `Booking Demo` theo luồng cuộn tự nhiên | Full-screen Sheet (`100dvh`), nút xác nhận ở đáy tôn trọng `env(safe-area-inset-bottom)` |

---

## 6. Ghi chú triển khai vào React + Vite & Tham chiếu chuẩn Hiệu năng

- Khi các token được chủ dự án phê duyệt, toàn bộ biến màu, typography và spacing đặt gọn trong `src/styles/tokens.css` (nhập vào `src/styles/global.css`) — không cần cài thêm thư viện UI hay CSS framework ngoài phạm vi tối giản (`[PROPOSED]`).
- Không hard-code mã màu HEX hay cỡ chữ trực tiếp trong component TSX (`[PROPOSED]`).
- **Tham chiếu chéo Tiêu chuẩn Nghiệm thu & Hiệu năng (xem chi tiết tại [MVP_SCOPE.md](./MVP_SCOPE.md) Mục 5):**
  - Ba nhóm nghiệm thu: **Visual Quality**, **Loading Performance**, **Interaction Performance** (gồm 3 tiêu chí Floor Selector `[APPROVED]`: *Architectural Alignment*, *Perspective Continuity*, *Integrated Highlight*).
  - Bốn chỉ số mục tiêu hiệu năng **`[PROPOSED]`** *(cần đo trong môi trường kiểm thử nhất quán)*: `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`, `Initial Load <= 3s` trên mobile 4G mô phỏng.
  - Sáu quy tắc tối ưu tài nguyên có chiến lược **`[APPROVED]`**: ảnh ngoại thất WebP production ưu tiên tải; Floor Overview chỉ tải khi chọn tầng; Room Details lazy-load & preload khi chuẩn bị mở khu vực; Opening Cinematic không chặn UI (có Skip Intro & fallback); SVG Floor Selector phản hồi tức thì; dùng CSS transitions thay video/hiệu ứng nặng.
