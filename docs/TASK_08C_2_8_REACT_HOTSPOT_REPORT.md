# BÁO CÁO TRIỂN KHAI — TASK 08C-2.8: MASTER 01 REACT HOTSPOT IMPLEMENTATION

> **Dự án:** NIKO TOWER HOTEL  
> **Nhiệm vụ:** Task 08C-2.8 — Tích hợp 3 SVG Hotspot Master 01 Superior vào ứng dụng React  
> **Ngày hoàn thành:** 2026-12-13  
> **Nguồn đầu vào đã khóa:**
> - Ảnh nền gốc (giữ nguyên không chỉnh sửa): [MASTER_01_SUPERIOR_VB.webp](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_VB.webp) (`1600 × 900`, `SHA-256: 8B4D4BA1C7B1B1FC13B48888980FD64B2D9E082B562B8CC84FA962BF89EBCB2F`)
> - Tọa độ SVG đã hiệu chỉnh: [MASTER_01_SUPERIOR_HOTSPOTS.svg](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_HOTSPOTS.svg)
> - Tài liệu hình học & mapping (giữ nguyên): [MASTER_01_GEOMETRY_LOCK.md](file:///D:/Hotel%20web/niko-tower-hotel/docs/MASTER_01_GEOMETRY_LOCK.md), [MASTER_01_HOTSPOT_MAPPING.md](file:///D:/Hotel%20web/niko-tower-hotel/docs/MASTER_01_HOTSPOT_MAPPING.md)

---

## 1. Danh sách file đã tạo và chỉnh sửa

### 1.1. Asset tĩnh tích hợp vào ứng dụng
| Đường dẫn | Thao tác | Ghi chú |
| :--- | :---: | :--- |
| [public/media/master-01-overview.webp](file:///D:/Hotel%20web/niko-tower-hotel/public/media/master-01-overview.webp) | Tạo mới (bản sao nguyên vẹn) | Sao chép nhị phân từ `MASTER_01_SUPERIOR_VB.webp`, đối chiếu trùng khớp `SHA-256: 8B4D4BA1...EBCB2F`. Không chỉnh sửa ảnh nguồn, không nhúng legend hay nhãn của bản Preview. |

### 1.2. Mã nguồn TypeScript / React / CSS
| Đường dẫn | Thao tác | Vai trò |
| :--- | :---: | :--- |
| [src/types/floor.ts](file:///D:/Hotel%20web/niko-tower-hotel/src/types/floor.ts) | Tạo mới | Định nghĩa kiểu dữ liệu dùng chung (`MasterFloorOverviewConfig`, `FloorHotspotZone`, `HotspotAnchor`, `ZoneRequirement`) hỗ trợ cả zone `mandatory`/`optional` và trạng thái `disabled` cho Master 01–05. |
| [src/data/masterFloors.ts](file:///D:/Hotel%20web/niko-tower-hotel/src/data/masterFloors.ts) | Tạo mới | Cấu hình `MASTER_01_SUPERIOR` khóa 1:1 theo `viewBox="0 0 1600 900"` với đúng 3 hotspot bắt buộc (`bedroom`, `living-area`, `bathroom`). Không đưa `entrance-foyer` vào danh sách hotspot tương tác. |
| [src/components/FloorOverviewHotspots.tsx](file:///D:/Hotel%20web/niko-tower-hotel/src/components/FloorOverviewHotspots.tsx) | Tạo mới | Component SVG overlay + khung ảnh khóa tỷ lệ `16:9` dùng chung. Render `<polygon>` tương tác kèm anchor marker đồng bộ, đầy đủ trạng thái `default`, `hover`, `selected`, `focus-visible`, `disabled` và điều hướng bàn phím. |
| [src/components/FloorZoneSelector.tsx](file:///D:/Hotel%20web/niko-tower-hotel/src/components/FloorZoneSelector.tsx) | Tạo mới | Component thanh chọn zone đồng bộ 2 chiều (touch target `>= 44 × 44 px`), nút `Clear selection`, khối hiển thị thông tin zone đang chọn/hover và vùng `aria-live="polite"`. |
| [src/components/FloorOverviewExplorer.tsx](file:///D:/Hotel%20web/niko-tower-hotel/src/components/FloorOverviewExplorer.tsx) | Tạo mới | Component chứa luồng tương tác hoàn chỉnh cho một Master Floor, nắm giữ nguồn state duy nhất và kết hợp `FloorOverviewHotspots` + `FloorZoneSelector`. |
| [src/components/FloorOverviewExplorer.css](file:///D:/Hotel%20web/niko-tower-hotel/src/components/FloorOverviewExplorer.css) | Tạo mới | CSS kiến trúc Hybrid Luxury / Golden Luxury, khóa khung `16:9`, dùng `vector-effect: non-scaling-stroke` giữ nét viền sắc nét ở mọi độ rộng, responsive Desktop/Tablet/Mobile và hỗ trợ `prefers-reduced-motion`. |
| [src/styles/tokens.css](file:///D:/Hotel%20web/niko-tower-hotel/src/styles/tokens.css) | Tạo mới | Hệ biến CSS (màu Obsidian/Champagne Gold, font scale, spacing, radii, motion tokens) đồng bộ với `DESIGN_SYSTEM.md` & `INTERACTION_GUIDELINES.md`. |
| [src/styles/global.css](file:///D:/Hotel%20web/niko-tower-hotel/src/styles/global.css) | Chỉnh sửa | Chuyển nền ứng dụng sang `#090B10` (Obsidian Night), import `tokens.css`, bổ sung `.app-shell`, `.sr-only` và quy chuẩn `:focus-visible`. |
| [src/pages/HomePage.tsx](file:///D:/Hotel%20web/niko-tower-hotel/src/pages/HomePage.tsx) | Chỉnh sửa | Thay trang placeholder bằng `<FloorOverviewExplorer floor={MASTER_01_SUPERIOR} />` (giao diện tiếng Anh theo `OD-02`). |
| [index.html](file:///D:/Hotel%20web/niko-tower-hotel/index.html) | Chỉnh sửa | Bổ sung inline SVG favicon data URI nhằm loại bỏ lỗi console `404 /favicon.ico` trên trình duyệt. |

### 1.3. Xác nhận không vi phạm phạm vi cấm
- `package.json` và `package-lock.json`: **không thay đổi** (0 dependency mới; không cài Three.js, Remotion hay thư viện UI).
- `references/generated/master-01/*` và `docs/MASTER_01_GEOMETRY_LOCK.md`, `docs/MASTER_01_HOTSPOT_MAPPING.md`: **không thay đổi**.
- Không tạo Master 02–05, không triển khai 2.5D Building, không có camera zoom / Room Detail transition, không có Booking, không gọi Google Flow, không commit/push Git.

---

## 2. Cấu trúc Component & Khả năng tái sử dụng cho Master 02–05

```text
HomePage
 └── FloorOverviewExplorer (Single Source of Truth: selectedZoneId, hoveredZoneId)
      ├── FloorOverviewHotspots (Controlled — 16:9 locked <img> + <svg viewBox>)
      │    └── <g.floor-hotspot> × N zones (polygon tương tác + anchor marker)
      └── FloorZoneSelector (Controlled — nút chọn zone >= 44×44px + active readout + aria-live)
```

- **Tách biệt hoàn toàn dữ liệu và giao diện:** `FloorOverviewExplorer`, `FloorOverviewHotspots` và `FloorZoneSelector` không hard-code số lượng zone, tên zone hay tọa độ Master 01. Để triển khai Master 02–05 ở giai đoạn sau, chỉ cần khai báo thêm các cấu hình `MasterFloorOverviewConfig` (có thể bao gồm optional zones như `work-dining`, `walk-in-closet`, `private-lounge`, `balcony`, hoặc zone `disabled`) trong `src/data/masterFloors.ts` và truyền vào `<FloorOverviewExplorer floor={...} />`.
- **Khóa tọa độ ảnh – SVG chính xác tuyệt đối:** Viền `1px` đặt trên khung ngoài `.floor-stage-frame`, còn khối bên trong `.floor-stage` không có border/padding và khóa cứng `aspectRatio: "${viewBoxWidth} / ${viewBoxHeight}"` (`16 / 9`), kết hợp `<img>` (`width: 100%; height: 100%`) và `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet">` phủ tuyệt đối `inset: 0`. Nhờ đó kích thước nội dung ảnh và hệ tọa độ SVG luôn trùng khớp tuyệt đối ở mọi kích thước khung nhìn.
- **Phân tách rõ 5 trạng thái trực quan của hotspot:**
  - `default`: tô nhẹ `rgba(201, 169, 110, 0.04)`, viền nét đứt `rgba(201, 169, 110, 0.38)` (`1.5px`).
  - `hovered`: tô `rgba(232, 210, 166, 0.18)`, viền liền Champagne Glow `#E8D2A6` (`2.25px`).
  - `selected`: tô đậm hơn `rgba(201, 169, 110, 0.30)`, viền liền sáng `#F5E6C4` (`2.75px`), anchor chuyển lõi ngà `#F5F1E8`.
  - `focus-visible`: viền nổi độ tương phản cao `#F5F1E8` (`3.25px`) kèm `drop-shadow` ánh vàng dễ nhận diện khi điều hướng bằng bàn phím.
  - `disabled`: `tabIndex={-1}`, `aria-disabled="true"`, `cursor: not-allowed`, làm mờ và không nhận hover/click.

---

## 3. Cơ chế đồng bộ State (Single Source of Truth)

- Toàn bộ trạng thái tương tác nằm tại duy nhất một chỗ trong `FloorOverviewExplorer`:
  - `selectedZoneId: string | null`
  - `hoveredZoneId: string | null`
- Cả `FloorOverviewHotspots` và `FloorZoneSelector` đều là **controlled components** nhận chung props `(selectedZoneId, hoveredZoneId, onSelectZone, onHoverZone)`:
  - Click/Enter/Space trên SVG polygon `bedroom` → cập nhật `selectedZoneId = 'bedroom'` → polygon `bedroom`, nút `01 Bedroom` (`aria-pressed="true"`), khung mô tả `Selected Zone` và thông báo `aria-live="polite"` cùng đồng bộ tức thì.
  - Click/Tap trên nút `02 Living Area` hoặc `03 Bathroom` trong Zone Selector → cập nhật `selectedZoneId` → polygon tương ứng trên SVG sáng trạng thái `selected`, zone cũ tự động bỏ chọn.
  - Hover bằng chuột (lọc `pointerType !== 'touch'` để tránh dính hover trên màn hình cảm ứng) đồng bộ 2 chiều giữa polygon SVG và nút Zone Selector.
  - Nhấn `Escape` hoặc nút `Clear selection` đưa `selectedZoneId` về `null`.

---

## 4. Kết quả Responsive & Touch Targets

Đo trực tiếp trên trình duyệt thật (Microsoft Edge headless qua `playwright-core`, phục vụ bản build production `dist/` bằng `vite preview`):

| Khung nhìn | Kích thước Stage (`<img>` / `<svg>`) | Tỷ lệ thực tế | Sai lệch tọa độ tối đa (`img` vs `svg` & anchor) | Ghi chú bố cục |
| :--- | :---: | :---: | :---: | :--- |
| **Desktop (`1440 × 900`)** | `1058.0 × 595.1 px` | `1.7778` (`16:9`) | `0.00003 px` | Toàn bộ tiêu đề, ảnh Floor Overview và thanh Zone Selector + Readout 2 cột nằm gọn trong 1 màn hình. |
| **Laptop (`1024 × 768`)** | `958.0 × 538.9 px` | `1.7778` (`16:9`) | `0.00003 px` | Giữ 2 cột điều khiển gọn dưới ảnh, không biến dạng polygon. |
| **Tablet (`768 × 1024`)** | `718.0 × 403.9 px` | `1.7778` (`16:9`) | `0.00001 px` | Xếp dọc thanh Zone Selector 3 nút ngang + thẻ mô tả phía dưới. |
| **Mobile (`390 × 844`, `hasTouch: true`)** | `356.0 × 200.3 px` | `1.7778` (`16:9`) | `0.00001 px` | Zone Selector xếp 1 cột toàn chiều ngang: mỗi nút (`Bedroom`, `Living Area`, `Bathroom`) đạt **`324 × 48 px`** (vượt xa ngưỡng tối thiểu `44 × 44 px`), nút `Clear selection` đạt **`140 × 44 px`**. Chọn `Bathroom` thuận tiện bằng 1 chạm; đồng thời chạm trực tiếp lên polygon SVG vẫn hoạt động. |

---

## 5. Kết quả Kiểm thử & Build (Đầy đủ 9 tiêu chí Mục 5)

### 5.1. TypeScript & Production Build
- `npm run typecheck` (`tsc -b`): **PASS** (`0` lỗi).
- `npm run build` (`tsc -b && vite build`): **PASS** (`22 modules transformed`, hoàn tất trong `182ms`).
  - `dist/index.html`: `0.83 kB`
  - `dist/assets/index-D1emUbQW.css`: `11.25 kB`
  - `dist/assets/index-CtV0FkJH.js`: `227.65 kB`

### 5.2. Kiểm thử tương tác tự động & trực quan (E2E trên `vite preview`)
| # | Tiêu chí kiểm thử (Mục 5) | Kết quả | Bằng chứng đo đạc |
| :-: | :--- | :---: | :--- |
| 1 | Ba hotspot render đúng vị trí | **PASS** | Đúng 3 polygon (`bedroom`, `living-area`, `bathroom`), từng chuỗi `points` khớp 100% ký tự với `MASTER_01_SUPERIOR_HOTSPOTS.svg`; ảnh nạp đúng `1600 × 900`; `entrance-foyer` không xuất hiện làm hotspot tương tác. |
| 2 | Polygon không lệch khi resize | **PASS** | Đo trên 4 khung nhìn (`1440×900`, `1024×768`, `768×1024`, `390×844`): sai lệch giữa `<img>`, `<svg>` và phép chiếu `getScreenCTM()` cho cả 3 anchor `< 0.0001 px`, tỷ lệ giữ chuẩn `1.7778`. |
| 3 | Hover hoạt động & phân biệt rõ | **PASS** | Hover `living-area`: `data-hovered="true"` trên cả polygon và nút selector; computed style chuyển rõ từ default (`fill: rgba(201,169,110,0.04)`, `stroke-width: 1.5px`) sang hover (`fill: rgba(232,210,166,0.18)`, `stroke: rgb(232,210,166)`, `stroke-width: 2.25px`). |
| 4 | Selected state được giữ sau khi rời chuột | **PASS** | Click `bedroom` rồi di chuột ra `(10, 10)`: `bedroom` giữ nguyên `data-selected="true"`, `aria-pressed="true"`, `fill: rgba(201,169,110,0.3)`, `stroke: rgb(245,230,196)`, `stroke-width: 2.75px` — phân biệt rõ với cả default và hover. |
| 5 | Zone selector đồng bộ hai chiều | **PASS** | Chuyển chọn qua lại giữa polygon và selector cho cả `Bedroom`, `Living Area`, `Bathroom`: `data-selected`, `aria-pressed` và khung `Selected Zone` luôn đồng nhất tuyệt đối. |
| 6 | Bathroom chọn được dễ dàng trên mobile | **PASS** | Ngữ cảnh mobile `390×844` (`hasTouch: true`): tap nút `Bathroom` (`324 × 48 px`) đồng bộ chọn polygon `bathroom` và hiển thị thông tin `Bathroom`; tap trực tiếp polygon `living-area` trên SVG cũng đồng bộ ngược về selector. |
| 7 | Keyboard navigation hoạt động | **PASS** | Kiểm chứng `Focus` → `ArrowRight` → `Enter` (chọn `Living Area`) → `ArrowRight` → `Space` (chọn `Bathroom`) → `Escape` (xóa chọn), kèm cập nhật nội dung vùng `aria-live="polite"`. |
| 8 | `prefers-reduced-motion` được tôn trọng | **PASS** | Với `reducedMotion: 'reduce'`: `matchMedia('(prefers-reduced-motion: reduce)').matches === true`, `transitionDuration` của `.floor-hotspot__polygon`, `.floor-hotspot__anchor-ring` và `.zone-selector__button` đều là `0s`. |
| 9 | Không có lỗi TypeScript, build hoặc console | **PASS** | `0` lỗi TypeScript, `0` lỗi Vite build, `0` console error và `0` uncaught page error trên toàn bộ kịch bản Desktop, Mobile và Reduced Motion. |

---

## 6. Các giới hạn còn tồn tại (Trong phạm vi Task 08C-2.8)

1. **Chưa có bước chuyển sang Room Detail / Zoom Transition:** Việc chọn một hotspot hiện chỉ dừng ở highlight vùng, đồng bộ Zone Selector và hiển thị mô tả ngắn của zone theo đúng ranh giới phạm vi Task 08C-2.8 (chưa tạo ảnh Room Detail và chưa triển khai camera zoom).
2. **Dấu ngôi sao góc dưới-phải của ảnh gốc Version B:** Theo yêu cầu tuyệt đối không chỉnh sửa ảnh nguồn `MASTER_01_SUPERIOR_VB.webp`, bản tích hợp giữ nguyên nhị phân file gốc nên vẫn còn biểu tượng ngôi sao nhỏ góc dưới-phải do Google Flow xuất ra (không nằm trong vùng tương tác hotspot; sẽ xử lý khi chuẩn hóa master media ở bước hậu kỳ nếu được Owner phê duyệt).
3. **Font chữ đang dùng hệ fallback cục bộ:** Do chiến lược tải font `OD-12` (`Cormorant Garamond` / `Plus Jakarta Sans` self-hosted `.woff2` hay CDN) chưa được chốt và không được thêm tài nguyên mạng/dependency ngoài phạm vi, ứng dụng đang khai báo stack ưu tiên trong `tokens.css` kèm fallback an toàn (`Georgia` / `system-ui`).
4. **Dải sàn `Bathroom` mảnh trên màn hình rất nhỏ (`390px`):** Chạm trực tiếp vào dải polygon `bathroom` trên mobile vẫn hẹp do bản chất góc nhìn cutaway, vì vậy thanh `Zone Selector` đồng bộ (`324 × 48 px` mỗi nút) đóng vai trò phương thức chọn chính, bảo đảm trải nghiệm chạm tin cậy trên di động.
