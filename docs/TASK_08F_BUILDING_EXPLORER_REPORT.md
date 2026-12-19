# BÁO CÁO NGHIỆM THU — TASK 08F: 2.5D BUILDING & FLOOR SELECTOR PROTOTYPE

> **Dự án:** NIKO TOWER HOTEL *(khách sạn giả định lấy cảm hứng kiến trúc từ NIKO Tower)*  
> **Repository:** `D:\Hotel web\niko-tower-hotel` (branch `main`)  
> **Ngày hoàn thành:** 2026-12-13  
> **Kết luận tổng thể:** **`PASS (kèm WARN minh bạch ở Tiêu chí 1 về việc chưa có ảnh AI ngoại thất tòa nhà sạch thương hiệu trong repository)`**  
> **Luồng đã kiểm chứng thực tế trên trình duyệt:** **`Building Explorer (2.5D Prototype) → Select Master 01 → Master 01 Floor Overview → Bedroom / Living Area / Bathroom Detail → Overview → Building View`** (`0` reload trang, `0` lỗi TypeScript/build/console).

---

## 1. Kết quả kiểm tra hình ảnh nền ngoại thất (Giai đoạn A — Phát hiện thiếu Asset)

Đã kiểm kê toàn bộ tệp hình ảnh trong `references/generated/`, `references/niko-tower/`, `public/media/` và `src/assets/`:

- **Ảnh kiến trúc AI ngoại thất trong dự án (`exterior-hero-golden.webp` / `exterior-floor-selector.webp`):** **CHƯA TỒN TẠI** trong repository *(hiện mới có bộ 4 ảnh nội thất của `master-01`)*.
- **Toàn bộ `35` ảnh gốc trong `references/niko-tower/`:** Đều thuộc kho tài liệu brochure/marketing NIKO Tower thực tế (kể cả ảnh ban đêm `935832215_1720617346517234_3180555644573668766_n.jpg` có chữ phát sáng `HOANG DUONG GROUP` trên mái và `NIKO TOWER` dọc cạnh tháp, hay `p_4.jpg`/`p_1.jpg` có biển bán lẻ & văn bản brochure).
- **Xử lý tuân thủ chặt Mục 3A:**
  - **Tuyệt đối không dùng** ảnh brochure/logo thương hiệu NIKO Tower làm nền website.
  - **Không sinh ảnh mới** trong Task 08F và **không dựng hình ảnh giả** thay thế ảnh tòa nhà hoàn chỉnh.
  - Thiết kế `BuildingExplorer` ở chế độ **image-ready**: khai báo `backgroundImageSrc: null` trong [buildingPrototype.ts](file:///D:/Hotel%20web/niko-tower-hotel/src/data/buildingPrototype.ts) (trỏ sẵn đích chuẩn `/media/exterior-floor-selector.webp`), hiển thị khung kỹ thuật **Prototype Elevation** trung thực kèm thanh ghi chú rõ `"Prototype Elevation · Awaiting Exterior Asset (/media/exterior-floor-selector.webp)"` ở chân khung `16:9`. Ngay khi ảnh AI ngoại thất được phê duyệt và đưa vào `public/media/`, chỉ cần gán đường dẫn vào `backgroundImageSrc` và hiệu chỉnh tọa độ SVG mà không cần sửa kiến trúc component.

---

## 2. Danh sách file đã tạo và chỉnh sửa

| Đường dẫn | Thao tác | Vai trò |
| :--- | :---: | :--- |
| [src/types/building.ts](file:///D:/Hotel%20web/niko-tower-hotel/src/types/building.ts) | **Tạo mới** | Định nghĩa kiểu dữ liệu dùng chung cho `BuildingExplorerConfig`, `BuildingFloorBand` và `MasterFloorStatus` (`'available' | 'coming-soon'`). |
| [src/data/buildingPrototype.ts](file:///D:/Hotel%20web/niko-tower-hotel/src/data/buildingPrototype.ts) | **Tạo mới** | Dữ liệu prototype `NIKO_BUILDING_PROTOTYPE`: 5 dải tầng mẫu đại diện đúng 5 Master Floor identities đã duyệt (`OD-03`), **không gán số tầng thực tế**, **không tạo Derived Floor mapping**; chỉ `master-01` ở trạng thái `available`, `master-02`–`master-05` ở trạng thái `coming-soon` (`disabled`). |
| [src/components/BuildingExplorer.tsx](file:///D:/Hotel%20web/niko-tower-hotel/src/components/BuildingExplorer.tsx) | **Tạo mới** | Component 2.5D Hybrid Building Explorer độc lập, tái sử dụng: sân khấu `16:9` khóa tỷ lệ có chiều sâu parallax nhẹ 2.5D (tắt trên touch và `prefers-reduced-motion`), lớp `<svg viewBox="0 0 1600 900">` với 5 dải tầng mẫu, highlight **Golden Champagne** phân biệt rõ `default / hover / selected / focus-visible / disabled`, và thanh Floor Selector đồng bộ 2 chiều (`>= 44×44 px`). |
| [src/components/BuildingExplorer.css](file:///D:/Hotel%20web/niko-tower-hotel/src/components/BuildingExplorer.css) | **Tạo mới** | CSS Hybrid Luxury / Golden Champagne cho 2.5D Building stage, parallax 2 lớp, hiệu ứng zoom có kiểm soát về tâm `anchor` của tầng khi chuyển sang Floor Overview, responsive Desktop/Tablet/Mobile và hỗ trợ `prefers-reduced-motion`. |
| [src/components/FloorOverviewExplorer.tsx](file:///D:/Hotel%20web/niko-tower-hotel/src/components/FloorOverviewExplorer.tsx) | **Chỉnh sửa nhẹ** | Bổ sung prop tùy chọn `onBackToBuilding?: () => void` hiển thị nút `← Building View` (`min-height: 44px`) trên thanh tiêu đề; **không thay đổi bất kỳ logic Overview, SVG Hotspot hay Room Detail nào của Task 08E**. |
| [src/components/FloorOverviewExplorer.css](file:///D:/Hotel%20web/niko-tower-hotel/src/components/FloorOverviewExplorer.css) | **Chỉnh sửa nhẹ** | Bổ sung style cho `.floor-explorer__header-actions` và `.floor-explorer__building-back`. |
| [src/pages/HomePage.tsx](file:///D:/Hotel%20web/niko-tower-hotel/src/pages/HomePage.tsx) | **Chỉnh sửa** | Kết nối luồng `BuildingExplorer ↔ FloorOverviewExplorer` bằng React state (`activeScreen`, `selectedMasterId`, `isTransitioningToFloor`, `buildingFocusRestoreTick`), tái sử dụng nguyên vẹn `FloorOverviewExplorer` + `MASTER_01_SUPERIOR` (không tạo bản sao Room Detail Viewer). |
| [src/styles/global.css](file:///D:/Hotel%20web/niko-tower-hotel/src/styles/global.css) | **Chỉnh sửa nhẹ** | Bổ sung animation `.floor-screen-enter` (`360ms`, giảm về opacity-only `120ms` ở `prefers-reduced-motion`). |

---

## 3. Bảng nghiệm thu 12 Acceptance Criteria (Mục 6)

Kiểm thử trực tiếp trên bản production build (`vite preview` + Microsoft Edge headless qua `verify_08f_building_explorer.mjs`):

| # | Acceptance Criterion | Kết quả | Bằng chứng kiểm chứng trực tiếp |
| :-: | :--- | :---: | :--- |
| **1** | Building Explorer hiển thị hình ảnh nền phù hợp hoặc báo rõ nếu thiếu asset | **WARN (Đạt điều kiện báo rõ thiếu asset)** | Repository chưa có ảnh AI ngoại thất sạch thương hiệu (`/media/exterior-floor-selector.webp`). Không dùng brochure NIKO Tower; hiển thị khung Prototype Elevation trung thực kèm thông báo thiếu asset rõ ràng và sẵn sàng nạp ảnh khi có. |
| **2** | Có vùng tương tác tầng bằng SVG/React overlay | **PASS** | `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet">` chứa đủ 5 polygon tầng mẫu (`band-master-05` → `band-master-01`). |
| **3** | Hover, selected và keyboard focus có trạng thái phân biệt | **PASS** | Đo trực tiếp trên `#building-floor-master-01`: `default` (`fill: rgba(201,169,110,0.12)`, `stroke-width: 2px`) → `hover` (`fill: rgba(232,210,166,0.24)`, `stroke: #E8D2A6`, `2.75px`) → `selected` (`fill: rgba(201,169,110,0.36)`, `stroke: #F5E6C4`, `3.25px`) + `:focus-visible` (`stroke: #F5F1E8`, `3.5px`). |
| **4** | Golden Champagne highlight đúng định hướng thiết kế | **PASS** | Sử dụng bảng màu Champagne Gold (`#C9A96E` / `#E8D2A6` / `#F5E6C4`) tiết chế trên nền `#090B10`, không dùng ánh sáng sci-fi. |
| **5** | Chọn Master 01 chuyển được sang Floor Overview | **PASS** | Click dải SVG `Master 01` hoặc nút `Master 01 Superior` chạy zoom 2.5D về tâm `(820, 552)` + crossfade sang `data-active-screen="floor"`, `data-floor-id="master-01"`. |
| **6** | Floor Overview tiếp tục hiển thị đúng ảnh Version B & hotspot | **PASS** | Hiển thị chính xác `/media/master-01-overview.webp` (`1600×900`) với đúng 3 polygon SVG khóa từ Task 08C-2.7 (`bedroom`, `living-area`, `bathroom`). |
| **7** | Cả 3 Room Detail hoạt động bình thường sau khi đi qua Building Explorer | **PASS** | Kiểm chứng trực tiếp lần lượt mở `Bedroom`, `Living Area`, `Bathroom` ngay sau khi đi từ Building Explorer → cả 3 tải `loaded` đúng ảnh `/media/master-01-zone-*.webp`. |
| **8** | Có thể quay lại Building View không reload trang & không mất trạng thái | **PASS** | Click `← Building View` giữ nguyên `window.__navMarker` (`no-reload-08f`), giữ `Master 01` ở trạng thái `selected` (`aria-pressed="true"`) và khôi phục focus bàn phím về `#building-floor-master-01`. |
| **9** | Responsive đạt trên Desktop, Tablet và Mobile | **PASS** | Desktop `1440×900` (split 2 cột gọn trong 1 màn hình), Tablet `768×1024` (nút Master 01 `686×89px`, stage `1.7778`), Mobile `390×844` (nút Master 01 `324×105px`, stage `1.7778`, hoàn thành trọn vòng chạm `Building → Overview → Bathroom → Overview → Building` không reload). |
| **10** | Không tự gán số tầng thực tế hoặc Derived Floor mapping | **PASS** | Kiểm tra regex toàn trang không có bất kỳ số tầng giả (`Floor N`, `NF`, `Level N`) hay Derived Floor nào; chỉ dùng 5 nhãn `Master 01`–`Master 05`. |
| **11** | Không lỗi TypeScript, build hoặc console nghiêm trọng | **PASS** | `npm run typecheck` (`0` lỗi), `npm run build` (`26 modules`, `181ms`), `0` console errors và `0` page errors trên mọi viewport & reduced-motion. |
| **12** | Không làm thay đổi các asset đã nghiệm thu ở Task 08D và 08E | **PASS** | Không chạm hoặc ghi đè bất kỳ file nào trong `references/generated/master-01/` và `public/media/`. |

---

## 4. Ảnh chụp Website thực tế (Desktop, Tablet & Mobile)

- **Desktop `1440×900` — Building Explorer (Hover Golden Champagne trên Master 01):** [task_08f_01_building_desktop_hover.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/task_08f_01_building_desktop_hover.png)
- **Desktop `1440×900` — Building Explorer sau khi quay lại từ Overview (Master 01 Selected):** [task_08f_02_building_desktop_selected.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/task_08f_02_building_desktop_selected.png)
- **Desktop `1440×900` — Master 01 Floor Overview có nút `← Building View`:** [task_08f_03_overview_with_building_back.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/task_08f_03_overview_with_building_back.png)
- **Tablet `768×1024` — Building Explorer:** [task_08f_04_building_tablet.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/task_08f_04_building_tablet.png)
- **Mobile `390×844` — Building Explorer:** [task_08f_05_building_mobile.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/task_08f_05_building_mobile.png)

---

## 5. Giới hạn còn tồn tại & Các quyết định cần Project Director phê duyệt

1. **Thiếu ảnh nền AI ngoại thất tòa nhà (`/media/exterior-floor-selector.webp` / `/media/exterior-hero-golden.webp`):**
   - Hiện là giới hạn lớn nhất của Building View. Cần một task riêng để tạo và duyệt ảnh kiến trúc ngoại thất ban đêm **Nighttime Golden Luxury** khung `16:9` không chứa chữ/logo chủ đầu tư (`HOANG DUONG GROUP`, biển bán lẻ), sau đó hiệu chỉnh lại tọa độ các dải SVG tầng khớp với ảnh ngoại thất thực tế.
2. **Sơ đồ số tầng thực tế & Derived Floor mapping (`OD-03` pending):**
   - Hiện prototype chỉ đặt 5 dải mẫu `Master 01`–`Master 05` (chưa có số tầng thật và chưa có Derived Floors). Cần Project Director phê duyệt tổng số tầng hiển thị của khách sạn giả định và bảng ánh xạ Derived Floor → Master Floor trước khi mở rộng Floor Selector.
3. **Đề xuất bố cục Homepage Hero tích hợp Booking Block (Ghi nhận theo Mục 3E — chưa tự mở rộng):**
   - Theo định hướng đã duyệt, màn hình Hero đầu tiên sau Opening Cinematic sẽ gồm đồng thời **Building + Floor Selector + Booking Block** (Simulated Booking). Ở bước thiết kế Homepage chính thức tiếp theo, đề xuất giữ cột trái (`7/12`) cho sân khấu 2.5D Building và chia cột phải (`5/12`) thành 2 khối xếp dọc gọn (Floor Selector ở trên + Compact Simulated Booking Block/CTA mở Booking Drawer ở dưới) để giữ trọn trải nghiệm trên 1 màn hình Desktop mà không che tòa nhà.
4. **Master 02–05 chưa triển khai:** Giữ trạng thái `Coming Later` (`disabled`) đúng phạm vi Task 08F; sẵn sàng mở khóa từng tầng ngay khi có bộ ảnh Floor Overview + Room Details tương ứng đăng ký vào `MASTER_FLOOR_REGISTRY`.

---

**Xác nhận ranh giới:** Không cài thêm dependency (`package.json` giữ nguyên), không dùng Three.js/Remotion/video, không mở rộng Master 02–05, không tạo ảnh mới, không chỉnh sửa asset Master 01, không commit/push/deploy.
