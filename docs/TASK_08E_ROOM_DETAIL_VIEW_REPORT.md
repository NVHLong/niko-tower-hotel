# BÁO CÁO NGHIỆM THU — TASK 08E: MASTER 01 ROOM DETAIL VIEW & CSS TRANSITIONS

> **Dự án:** NIKO TOWER HOTEL *(khách sạn giả định lấy cảm hứng kiến trúc từ NIKO Tower)*  
> **Repository:** `D:\Hotel web\niko-tower-hotel` (branch `main`)  
> **Phạm vi:** **Master 01 — Superior** (`Bedroom`, `Living Area`, `Bathroom`)  
> **Ngày hoàn thành:** 2026-12-13  
> **Kết luận tổng thể:** **`PASS`** *(Trải nghiệm tương tác web-native `Floor Overview ↔ Room Detail` và chuyển giữa 3 khu vực đã hoạt động ổn định trên trình duyệt thực tế ở Desktop, Tablet và Mobile; 12/12 Acceptance Criteria đạt, 0 lỗi TypeScript/build/console)*

---

## 1. Tóm tắt triển khai

Triển khai luồng tương tác hoàn chỉnh **Floor Overview ↔ Room Detail** cho **Master 01 — Superior** thuần **React + TypeScript + CSS** (không video, không Three.js/Remotion, không cài thêm dependency):

- Người dùng nhấn vào bất kỳ SVG hotspot nào trên Floor Overview (`Bedroom`, `Living Area`, `Bathroom`) hoặc chọn trực tiếp trên thanh Zone Selector → khung sân khấu `16:9` thực hiện **hiệu ứng zoom định hướng (`scale(1 → 1.06)`) vào đúng tọa độ `anchor` của khu vực kết hợp crossfade mượt (`420ms`)** sang ảnh Room Detail tương ứng.
- Khi đang ở Room Detail, người dùng có thể:
  - **Chuyển thẳng sang Zone khác** (`Bedroom` ↔ `Living Area` ↔ `Bathroom`) thông qua Zone Selector đồng bộ với cơ chế **decode-before-reveal crossfade (`img.decode()` + last-click-wins)** không nhấp nháy, không reload trang.
  - **Quay lại Floor Overview** bằng nút `← Back to Overview` (glass pill tinh gọn trên Desktop/Tablet), nút `← Floor Overview` ngay dưới khung ảnh (trên mọi thiết bị, đặc biệt tối ưu `44px+` cho Mobile), hoặc phím **`Escape`** — thực hiện **transition ngược (zoom-out + crossfade)** và khôi phục focus bàn phím về đúng SVG hotspot vừa khám phá.
- Hỗ trợ sẵn **selective preloading** cho các ảnh Room Detail của Master Floor đang mở, trạng thái **loading**, **error fallback** (có `Retry` & `Back to Overview`), và chế độ **`prefers-reduced-motion`** (tắt hoàn toàn zoom `scale`, chỉ giữ opacity fade ngắn `120ms`).

---

## 2. Danh sách file đã tạo và chỉnh sửa

| Đường dẫn | Thao tác | Nội dung thay đổi |
| :--- | :---: | :--- |
| [src/components/RoomDetailView.tsx](file:///D:/Hotel%20web/niko-tower-hotel/src/components/RoomDetailView.tsx) | **Tạo mới** | Component hiển thị Room Detail tái sử dụng cho Master 01–05: nhận hoàn toàn dữ liệu từ `MasterFloorOverviewConfig` / `FloorHotspotZone` (`detailImageSrc`, `detailImageAlt`), decode-before-reveal crossfade (`last-click-wins`), nút `Back to Overview`, trạng thái loading và architectural error fallback (`Retry` + `Back to Overview`). Không hardcode bất kỳ đường dẫn ảnh nào. |
| [src/components/FloorOverviewExplorer.tsx](file:///D:/Hotel%20web/niko-tower-hotel/src/components/FloorOverviewExplorer.tsx) | **Chỉnh sửa** | Quản lý nguồn state duy nhất (`viewMode: 'overview' | 'detail'`, `selectedZoneId`, `hoveredZoneId`, `zoomOrigin`, `focusRestoreTick`), xếp chồng `FloorOverviewHotspots` và `RoomDetailView` trong cùng khung `16:9` `.floor-stage`, selective preload ảnh detail của tầng đang mở, bắt phím `Escape` toàn cục khi xem Detail, và bảo toàn trạng thái an toàn theo `floor.id`. |
| [src/components/FloorOverviewHotspots.tsx](file:///D:/Hotel%20web/niko-tower-hotel/src/components/FloorOverviewHotspots.tsx) | **Chỉnh sửa** | Chuyển sang lớp `.floor-overview-layer` đặt trong khung `16:9` dùng chung, áp dụng `transformOrigin` theo tọa độ `anchor` của zone được chọn, dùng `inert={!isVisible}` ngăn focus lạc khi đang xem Detail và khôi phục focus về `#hotspot-polygon-${selectedZoneId}` khi nhấn Back. **Không thay đổi bất kỳ tọa độ polygon hay anchor nào.** |
| [src/components/FloorZoneSelector.tsx](file:///D:/Hotel%20web/niko-tower-hotel/src/components/FloorZoneSelector.tsx) | **Chỉnh sửa** | Đồng bộ ngữ cảnh theo `viewMode`: hiển thị `Explore Other Zones` + nút `← Floor Overview` (`>= 44×44 px`) khi ở Detail mode; cập nhật nhãn `Room Detail View` / `Last Explored Zone` và thông báo `aria-live="polite"`. |
| [src/components/FloorOverviewExplorer.css](file:///D:/Hotel%20web/niko-tower-hotel/src/components/FloorOverviewExplorer.css) | **Chỉnh sửa** | Bổ sung GPU-composited transition (`transform` + `opacity`) cho Overview ↔ Detail, animation crossfade giữa các Zone, glass pill `Back to Overview` (tự động ẩn trên Mobile `<= 767px` để ảnh nội thất không bị che, nhường quyền điều khiển cho nút `← Floor Overview` ngay dưới ảnh), style loading/fallback và `@media (prefers-reduced-motion: reduce)`. |
| [src/styles/tokens.css](file:///D:/Hotel%20web/niko-tower-hotel/src/styles/tokens.css) | **Chỉnh sửa** | Bổ sung 2 motion token từ `INTERACTION_GUIDELINES.md`: `--duration-crossfade: 340ms` và `--duration-transition: 420ms` (rút gọn còn `120ms` ở `prefers-reduced-motion: reduce`). |

---

## 3. Cấu trúc Component & Luồng State

```text
HomePage
 └── FloorOverviewExplorer (Single Source of Truth: viewMode, selectedZoneId, hoveredZoneId, zoomOrigin)
      ├── Header (hiển thị Master 01 · Superior Floor Overview hoặc Superior — {ZoneName})
      ├── .floor-stage-frame > .floor-stage (khóa cứng aspect-ratio: 16 / 9)
      │    ├── FloorOverviewHotspots (.floor-overview-layer, zoomOrigin = zone.anchor)
      │    └── RoomDetailView (.room-detail, decode-before-reveal 2-layer crossfade + Back + Loading/Fallback)
      └── FloorZoneSelector (Zone buttons đồng bộ 2 chiều + ← Floor Overview + Readout + aria-live)
```

- **Khả năng tái sử dụng cho Master 02–05:** Mọi đường dẫn ảnh, `alt` text, tọa độ polygon, anchor và số lượng zone đều truyền qua prop `floor: MasterFloorOverviewConfig` từ `src/data/masterFloors.ts`. Không có hardcode riêng cho Master 01 trong bất kỳ component nào.
- **Bảo toàn trạng thái Floor Selector:** Khi nhấn Back từ Room Detail, chỉ đổi `viewMode` từ `'detail'` về `'overview'` và giữ nguyên `floor.id` (`master-01`) cùng `selectedZoneId` để người dùng định vị ngay khu vực vừa xem (không reset trang, không mất trạng thái tầng đang chọn). Nếu một Floor Selector cấp trên thay đổi `floor.id` trong tương lai, `useEffect([floor.id])` sẽ chuyển ngữ cảnh sạch sẽ mà không phát sinh lỗi hay stale image.

---

## 4. Mô tả Transition đã triển khai (Web-Native GPU-Composited)

1. **Overview → Room Detail (`420ms`, `--ease-cinematic: cubic-bezier(0.22, 1, 0.36, 1)`):**
   - `.floor-overview-layer` đặt `transform-origin` tại đúng tỷ lệ phần trăm tọa độ `anchor` của zone được chọn (`Bedroom: 60.88% 42.89%`, `Living Area: 47.13% 54.67%`, `Bathroom: 57.38% 71.56%`) và chuyển `scale(1) → scale(1.06)` kết hợp `opacity: 1 → 0`.
   - `.room-detail` đồng thời crossfade `opacity: 0 → 1` kèm `scale(1.02) → scale(1)` trên đúng khung `16:9` cố định (trung thực với ảnh tĩnh, không giả lập camera 3D).
2. **Room Detail → Floor Overview (`420ms`, `--ease-cinematic`):**
   - Thực hiện ngược lại mượt mà: Detail fade-out (`opacity: 1 → 0`, `scale(1 → 1.02)`), Overview zoom-out từ đúng `anchor` vừa xem (`scale(1.06) → scale(1)`, `opacity: 0 → 1`) và trả focus về `#hotspot-polygon-${selectedZoneId}`.
3. **Chuyển giữa các Zone trong Detail (`340ms`, `--ease-architectural`):**
   - Giữ ảnh zone cũ ở lớp dưới (`.room-detail__image--previous`), chờ `new Image().decode()` cho ảnh zone mới (theo cơ chế `last-click-wins` chống race condition khi bấm nhanh), sau đó mới đặt ảnh mới lên lớp trên (`.room-detail__image--entering`) chạy crossfade `opacity: 0 → 1` + `scale(1.015 → 1)` — loại bỏ hoàn toàn hiện tượng chớp nền đen hay hiển thị sai ảnh cũ.
4. **Chế độ `prefers-reduced-motion: reduce`:**
   - Tắt hoàn toàn mọi phép biến đổi `scale` (`transform: none`) trên Overview, Detail và zone crossfade; chỉ giữ hiệu ứng chuyển độ mờ ngắn `opacity` trong `120ms` (`<= 150ms` theo `INTERACTION_GUIDELINES.md` §5.2).

---

## 5. Kết quả Kiểm thử từng Acceptance Criteria (12/12 PASS)

Kiểm thử tự động & trực quan trực tiếp trên bản production build (`vite preview`) bằng **Microsoft Edge headless** (`verify_08e_room_detail.mjs`):

| # | Acceptance Criterion (Mục 7) | Trạng thái | Bằng chứng kiểm thử thực tế |
| :-: | :--- | :---: | :--- |
| **1** | Bedroom Detail hiển thị đúng | **PASS** | Click hotspot `Bedroom` tại `(974, 386)` → hiển thị `/media/master-01-zone-bedroom.webp` (`1600×900`, tỷ lệ `1.7778`, `loadStatus: loaded`, `alt` khớp `detailImageAlt`). |
| **2** | Living Area Detail hiển thị đúng | **PASS** | Click hotspot `Living Area` tại `(754, 492)` → hiển thị `/media/master-01-zone-living-area.webp` (`1600×900`, tỷ lệ `1.7778`, `loadStatus: loaded`). |
| **3** | Bathroom Detail hiển thị đúng | **PASS** | Chuyển từ `Living Area` sang `Bathroom` → hiển thị `/media/master-01-zone-bathroom.webp` (`1600×900`, tỷ lệ `1.7778`, `loadStatus: loaded`). |
| **4** | Overview → Detail có zoom + crossfade phù hợp | **PASS** | Đo trực tiếp DOM: `overviewTransformOrigin = "60.88% 42.89%"`, `overviewComputedTransform = "matrix(1.06, 0, 0, 1.06, 0, 0)"`, `overviewOpacity = "0"`, `detailOpacity = "1"`. |
| **5** | Detail → Overview hoạt động đúng | **PASS** | Kiểm chứng cả nút `Back to Overview`, nút `← Floor Overview` và phím `Escape`: `viewMode` về `'overview'`, `window.__navMarker` giữ nguyên (**không reload trang**), focus khôi phục về `#hotspot-polygon-bedroom` / `#hotspot-polygon-bathroom`. |
| **6** | Chuyển đổi giữa các Zone hoạt động đúng | **PASS** | Chuyển trực tiếp `Living Area → Bathroom` bằng Zone Selector: `aria-pressed` đồng bộ tức thì (`bathroom: true`, `living-area: false`), lớp ảnh cũ dọn sạch (`previousImgRemaining: 0`), 0 reload, 0 nhấp nháy. |
| **7** | Trạng thái Floor Selector không bị reset | **PASS** | `data-floor-id="master-01"` giữ nguyên xuyên suốt vòng lặp Overview ↔ Detail; ghi nhận ứng dụng hiện mới triển khai Master 01 (chưa mở Floor Selector Master 02–05 theo đúng ranh giới Mục 5). |
| **8** | Responsive hoạt động (Desktop / Tablet / Mobile) | **PASS** | Đã kiểm thử `1440×900` (Desktop), `768×1024` (Tablet, Back `199×44px`) và `390×844` (Mobile touch, `← Floor Overview` `155×44px`, ảnh `16:9` giữ chuẩn `1.7778` và không bị nút nổi che khuất). |
| **9** | Reduced-motion được hỗ trợ | **PASS** | Emulate `reducedMotion: 'reduce'`: `overviewTransform === "none"`, `detailTransform === "none"`, `transitionDuration === "0.12s"` (`<= 150ms`). |
| **10** | Không thay đổi asset gốc và production | **PASS** | Toàn bộ 4 file gốc trong `references/generated/master-01/` và 4 bản production trong `production/` & `public/media/` không chỉnh sửa, không ghi đè. |
| **11** | TypeScript và build PASS | **PASS** | `npm run typecheck` (`tsc -b`): `0` lỗi; `npm run build` (`vite build`): `23 modules`, `177ms`, thành công sạch sẽ. |
| **12** | Không có lỗi console/page nghiêm trọng | **PASS** | `0` console errors, `0` uncaught page errors trên tất cả kịch bản Desktop, Tablet, Mobile và Reduced Motion; kịch bản giả lập lỗi mạng (`route.abort()`) hiển thị đúng `role="alert"` fallback (`Retry` + `Back to Overview`) với `0` page errors. |

---

## 6. Ảnh chụp Website thực tế (Overview & 3 Room Detail)

- **Desktop `1440×900` — Floor Overview:** [task_08e_01_overview_desktop.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/task_08e_01_overview_desktop.png)
- **Desktop `1440×900` — Bedroom Detail:** [task_08e_02_bedroom_detail_desktop.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/task_08e_02_bedroom_detail_desktop.png)
- **Desktop `1440×900` — Living Area Detail:** [task_08e_03_living_detail_desktop.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/task_08e_03_living_detail_desktop.png)
- **Desktop `1440×900` — Bathroom Detail:** [task_08e_04_bathroom_detail_desktop.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/task_08e_04_bathroom_detail_desktop.png)
- **Mobile `390×844` — Bathroom Detail (ảnh 16:9 thông thoáng hoàn toàn):** [task_08e_05_bathroom_detail_mobile.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/task_08e_05_bathroom_detail_mobile.png)

---

## 7. Lỗi còn tồn tại hoặc điểm lưu ý

- **Không có lỗi chức năng hay console error.**
- **Ghi chú bước kiểm thử số 7 (Chọn Floor khác rồi quay lại Master 01):** Vì Floor Selector nhiều tầng và Master 02–05 chưa được triển khai trong ứng dụng hiện tại (và thuộc phạm vi cấm Mục 5), bước kiểm thử chuyển tầng thực tế chưa áp dụng trên UI hiện tại; tuy nhiên `FloorOverviewExplorer` đã được viết theo kiến trúc độc lập theo `floor.id` (`useEffect([floor.id])`) để sẵn sàng kết nối ngay khi Floor Selector được triển khai ở giai đoạn sau.

---

## 8. Xác nhận tuân thủ phạm vi (Mục 5)

- Không triển khai Master 02–05; không thiết kế lại Homepage hay tạo Floor Selector mới.
- Không sinh ảnh mới, không xử lý lại watermark, không nén/thay thế 4 ảnh gốc và production.
- Không thay đổi tọa độ SVG polygon/anchor đã khóa.
- Không cài thêm package (`package.json` giữ nguyên); không sử dụng Remotion, Google Flow hay Three.js.
- Không commit, push hay deploy Git.
