# INTERACTION GUIDELINES — NIKO TOWER HOTEL (V2)

> **Trạng thái tài liệu:** Bản chuẩn hóa kiến trúc tương tác Web-Native, quy chuẩn Floor Selector kiến trúc & định hướng 2.5D Hybrid Building (`Draft v2.1 — 2026-12-14`)  
> **Cơ sở tham chiếu:** [PRODUCT_BLUEPRINT.md](./PRODUCT_BLUEPRINT.md), [MVP_SCOPE.md](./MVP_SCOPE.md), [FLOOR_EXPERIENCE_BLUEPRINT.md](./FLOOR_EXPERIENCE_BLUEPRINT.md), [MASTER_LAYOUT_TEMPLATE.md](./MASTER_LAYOUT_TEMPLATE.md), [DESIGN_DIRECTION.md](./DESIGN_DIRECTION.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [OPEN_DECISIONS.md](./OPEN_DECISIONS.md)  
> **Quy ước nhãn trạng thái:** `[APPROVED]` · `[PROPOSED]` · `[PENDING OWNER APPROVAL]` · `[OPTIONAL / POST-MVP]`

---

## 1. Kiến trúc tương tác Web-Native `[APPROVED]`

> **Quyết định đã được chủ dự án phê duyệt:**  
> **Toàn bộ trải nghiệm khám phá tòa nhà, tầng và phòng sử dụng hiệu ứng web. Không sản xuất video riêng cho từng thao tác tương tác.**

### 1.1. Tách biệt Opening Cinematic khỏi Tương tác khám phá
- **Opening Cinematic – Golden Luxury** là một lớp dẫn nhập tách biệt hoàn toàn, được tạo bằng **Remotion hoặc video/keyframe cố định** (`OD-06`).
- **Không dùng Google Flow để tạo video chuyển cảnh tương tác**, và **không sản xuất video riêng cho từng tầng hoặc từng hotspot**.
- Toàn bộ hành trình sau Opening (chọn tầng, zoom vào tầng, mở Floor Overview, chọn hotspot, zoom vào Room Detail, đổi khu vực, đổi vật liệu sàn, quay lại Overview) vận hành thuần túy bằng **React (quản lý trạng thái) + SVG (quản lý vùng chọn) + CSS (quản lý chuyển động)**.

### 1.2. Bảng chuẩn hóa công nghệ cho từng tương tác `[APPROVED]`

| Tương tác | Công nghệ định hướng `[APPROVED]` | Ghi chú triển khai `[PROPOSED]` |
| :--- | :--- | :--- |
| **Opening Cinematic** | **Remotion** hoặc **video / keyframe cố định** | Tách biệt khỏi luồng khám phá; luôn có nút **Skip Intro**. |
| **Floor Selector** | **SVG + React** | Vùng chọn tầng `<svg>` đồng bộ 2 chiều với danh sách tầng trong React state. |
| **Floor Highlight** | **SVG / CSS** | Tô phủ `--color-gold-halo` + viền Champagne Gold khi hover/focus/active. |
| **Zoom vào tầng** | **CSS transform** | Phóng nhẹ có định hướng (`transform: scale(...) translate3d(...)`) vào vùng tầng được chọn. |
| **Mở Floor Overview** | **CSS transition + crossfade** | Kết hợp zoom nhẹ + crossfade (`opacity`) sang ảnh tĩnh `master-{masterId}-overview.webp`. |
| **Chọn hotspot** | **SVG + React** | SVG polygon chuẩn hóa `0–100%` + nút pin đồng bộ; dữ liệu riêng từng tầng, component dùng chung. |
| **Zoom vào Room Detail** | **CSS transform + crossfade** | Zoom nhẹ về phía tọa độ `anchor` của hotspot kết hợp crossfade sang ảnh `master-{masterId}-zone-{zoneId}.webp`. |
| **Đổi khu vực** | **Crossfade hoặc zoom kết hợp thay ảnh** | Chuyển thẳng giữa các Room Detail cùng tầng hoặc qua thanh chọn zone không giật khung. |
| **Quay lại Overview** | **Transition ngược** | Thu nhẹ / crossfade ngược về `master-{masterId}-overview.webp` và khôi phục focus về hotspot vừa chọn. |

### 1.3. Nguyên tắc chuyển cảnh trung thực với ảnh nguồn
- **Không cố giả lập camera 3D bay liên tục** khi ảnh nguồn tĩnh (Floor Overview và Room Detail) không có dữ liệu hình học 3D trung gian; ưu tiên kết hợp **CSS `transform` zoom tiết chế (`1.0 → 1.06`) + `opacity` crossfade** để tạo cảm giác liền mạch, sang trọng và ổn định.
- **Không yêu cầu 3D thật cho từng phòng.**

---

## 2. Định hướng kiến trúc 2.5D Hybrid Building (Phương án B) `[APPROVED]`

> **Quyết định đã được chủ dự án phê duyệt:** **Phương án B — 2.5D Hybrid Building.**

### 2.1. Ranh giới áp dụng 2.5D Hybrid Building
- **Nền hình ảnh chính:** Sử dụng hình ảnh kiến trúc NIKO Tower (do Nano Banana tạo từ bộ `MASTER REFERENCE`) làm nền thị giác chủ đạo.
- **Tương tác tầng & vùng:** **SVG + React** chịu trách nhiệm chính cho Floor Selector, highlight tầng và Room Hotspots.
- **Vai trò giới hạn của Three.js / React Three Fiber:** Chỉ được định hướng để **thử nghiệm (prototype) chiều sâu 2.5D, camera, ánh sáng và hiệu ứng không gian** cho khối tòa nhà ở giai đoạn nghiên cứu phù hợp.
- **Ranh giới cấm mở rộng quá phạm vi:**
  - **Không** dựng toàn bộ tòa nhà thành mô hình 3D thật.
  - **Không** yêu cầu mỗi tầng có một mô hình 3D riêng.
  - **Không** biến Floor Overview thành mô hình 3D bắt buộc.

### 2.2. Bảng phân công công nghệ dự kiến *(Định hướng kiến trúc — CHƯA cài đặt package)*

| Công nghệ | Vai trò định hướng | Trạng thái hiện tại trong repo |
| :--- | :--- | :--- |
| **React** | Giao diện và quản lý trạng thái | Đã cài (`react@19.3.1`) |
| **CSS** | Zoom, crossfade, transition | CSS chuẩn sẵn có (không thêm UI framework) |
| **SVG** | Floor Selector và Hotspot polygons | Chuẩn trình duyệt (không thêm package) |
| **Three.js / React Three Fiber** | Prototype chiều sâu 2.5D *(tùy chọn thử nghiệm)* | **Chưa cài đặt** — chỉ là định hướng kiến trúc |
| **Remotion** | Opening Cinematic *(tùy chọn sản xuất)* | **Chưa cài đặt** — tách biệt khỏi ứng dụng khám phá |
| **Nano Banana** | Tạo ảnh kiến trúc ngoại thất và nội thất | Công cụ sản xuất media ngoài runtime |

*(Lưu ý: Không cài đặt Three.js, React Three Fiber, Remotion hay bất kỳ dependency nào khi chưa có nhiệm vụ triển khai được phê duyệt; giữ nguyên kiến trúc React + TypeScript + Vite hiện tại.)*

---

## 3. Triết lý chuyển động & Motion Tokens `[PROPOSED]`

- **Trọng lượng điện ảnh (Architectural Calm & Cinematic Weight):** Lướt êm, dừng chậm, không dùng hiệu ứng nảy (`no bouncy springs`).
- **Quyền chủ động:** Luôn có **Skip Intro**, hủy chuyển cảnh cũ ngay khi người dùng chọn tầng/hotspot/vật liệu mới (last-click-wins), và hỗ trợ đầy đủ `prefers-reduced-motion`.

```css
:root {
  /* Easing Curves */
  --ease-cinematic: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-architectural: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-subtle: cubic-bezier(0.25, 0.1, 0.25, 1);

  /* Durations */
  --duration-micro: 180ms;         /* Hover nút, đổi viền, focus ring */
  --duration-ui: 300ms;            /* Highlight tầng, mở/đổi thẻ thông tin */
  --duration-material: 340ms;      /* Crossfade thay đổi vật liệu sàn */
  --duration-transition: 420ms;    /* Zoom + crossfade Floor <-> Overview <-> Detail */
  --duration-scene: 600ms;         /* Xuất hiện wordmark, bàn giao Opening -> Hero */
}
```

---

## 4. Kịch bản tương tác theo từng giai đoạn `[PROPOSED]`

### 4.1. Opening Cinematic – Golden Luxury → Hero Handoff `[PENDING OWNER APPROVAL: OD-06]`
- Phát tách biệt bằng **Remotion (xuất video cố định)** hoặc **video/keyframe cố định** kèm ảnh fallback `exterior-topdown-golden.webp` → `exterior-hero-golden.webp`.
- **Đồng nhất trạng thái bàn giao (`scale(1)`):** Frame cuối của Opening và nền Hero ban đầu giữ nguyên tỷ lệ `transform: scale(1) translate3d(0, 0, 0)` cùng `object-fit: cover; object-position: center`, sử dụng cầu nối crossfade `300ms` sang ảnh tĩnh `exterior-hero-golden.webp` để tránh giật khung.
- **Skip Intro `[APPROVED]`:** Kích hoạt bằng chuột, chạm cảm ứng, `Enter` hoặc `Escape` → dừng ngay intro và crossfade `300ms` vào Hero View.
- **Hành vi phiên (`sessionStorage`, `Replay Intro`) & Hero Parallax:** Giữ ở trạng thái `[OPTIONAL / POST-MVP]` (không bắt buộc trong MVP).

### 4.2. Floor Selector → Zoom vào tầng → Mở Floor Overview

#### Quy chuẩn hình học & tương tác Floor Selector kiến trúc `[APPROVED]` *(2026-12-14)*
- **Hình học vùng chọn bám kiến trúc (không dùng hình chữ nhật đồng kích thước):** Tuyệt đối **không** dùng 5 hình chữ nhật đồng kích thước xếp chồng lên mặt đứng tòa nhà. Mỗi vùng tương tác phải là **SVG polygon bám sát đường biên thực tế và góc bo phối cảnh** của từng dải tầng trên ảnh mặt đứng.
- **Liên kết 2 mặt đứng chung một nhóm trạng thái (`floorId`):** Cho phép liên kết **2 polygon riêng biệt (mặt đứng chính + mặt bên phải)** vào cùng một nhóm trạng thái `floorId`, bảo đảm khi hover, focus hoặc chọn ở bất kỳ mặt nào thì cả 2 mặt kiến trúc của tầng đó cùng chuyển trạng thái đồng bộ.
- **Hành vi Hover chuẩn ánh sáng kiến trúc:**
  - Hiển thị đường viền **Champagne Gold** mảnh chạy sát mép slab (mép sàn/ban công).
  - Bổ sung ánh sáng ấm nhẹ trên mặt đứng tầng đang chọn; **các tầng còn lại giảm nhẹ độ nổi bật** để tăng chiều sâu phân cấp thị giác.
  - **Không** phủ lớp vàng đục hoặc mảng tô phẳng che lấp chi tiết kính/ban công của công trình.
- **Hành vi Click & Chuyển cảnh sang Floor Overview:**
  - Giữ trạng thái phát sáng của tầng đang chọn, thực hiện **zoom có định hướng** (`CSS transform: scale(...)` theo vùng tầng) kết hợp **crossfade (`opacity`)** chuyển sang `master-{masterId}-overview.webp` hoàn toàn bằng **CSS + React** (không dùng video).
- **3 Tiêu chí nghiệm thu bắt buộc cho Floor Selector `[APPROVED]`:**
  1. **`Architectural Alignment`:** Mọi polygon bám khít mép slab, đường biên và góc bo phối cảnh thực tế của mặt đứng, không cắt ngang cửa sổ hay tràn sang tầng lân cận.
  2. **`Perspective Continuity`:** Các dải tầng giữ trọn hướng tụ phối cảnh và độ nghiêng liên tục giữa mặt đứng chính và mặt bên phải khi liên kết chung theo `floorId`.
  3. **`Integrated Highlight`:** Hiệu ứng phát sáng Champagne Gold hòa nhập tự nhiên vào chất liệu kiến trúc như ánh sáng thật trên công trình (viền mép slab + glow ấm tiết chế + hạ nhẹ độ nổi bật các tầng khác, không mảng vàng đục).

#### Quy tắc hiển thị theo thiết bị (Desktop / Laptop / Tablet Landscape / Tablet Portrait & Mobile) `[PROPOSED]`
- **Desktop / Laptop có trỏ chuột (`>= 1024px`, `hover: hover`):** Ảnh `exterior-floor-selector.webp` khóa tỷ lệ `16:9` cùng `<svg viewBox="0 0 1600 900"` *(hoặc khớp 1:1 kích thước gốc ảnh nền)* `preserveAspectRatio="xMidYMid meet"`; hover/focus làm sáng vùng tầng (SVG/CSS) đồng bộ 2 chiều với danh sách tầng.
- **Tablet Landscape (`1024px+` trên thiết bị cảm ứng màn hình ngang — `hover: none` / `pointer: coarse`):** Có thể giữ bố cục split ngang như Laptop, nhưng **không phụ thuộc vào trạng thái hover** để truyền đạt thông tin hay mở khóa tương tác; mọi nút chọn tầng và điều khiển phải đạt vùng chạm tối thiểu **`>= 44×44px`** và giữ thanh danh sách chọn tầng đồng bộ bên cạnh ảnh để thao tác chạm chính xác.
- **Tablet Portrait & Mobile (`<= 1023px`):** Dùng **bộ chọn tầng đồng bộ (`>= 44×44px`)** ngay dưới ảnh `16:9`; lớp SVG trên ảnh đóng vai trò highlight trực quan đồng bộ (không ép người dùng chạm vào dải tầng mỏng trên màn hình nhỏ).
- **Chuyển cảnh vào tầng (`CSS transform + crossfade`):** Khi xác nhận mở một tầng, phóng nhẹ có định hướng (`scale(1 → 1.06)` trong `~360ms–420ms`) vào tọa độ tầng đang chọn kết hợp crossfade mượt sang `master-{masterId}-overview.webp`.

### 4.3. Floor Overview (Shared Hotspot System) ↔ Room Detail & Floor Material Switcher
- **Shared Hotspot System (`OD-03 [APPROVED]`):**
  - Cả 5 Master Floors dùng chung 1 bộ React component + `<svg viewBox="0 0 100 100">` đặt khít lên ảnh Floor Overview `16:9` không crop.
  - Dữ liệu `polygonPoints`, `anchor`, số lượng zone (`Bedroom`, `Living Area`, `Bathroom` + optional zones nếu có) quản lý riêng theo từng Master Floor trong `src/data/` và được đánh giá lại sau khi có ảnh cuối cùng.
  - Trên cảm ứng (`<= 1023px`): pin chạm `>= 44×44px` đi kèm danh sách nút chọn zone đồng bộ ngay dưới ảnh.
- **Zoom vào Room Detail & Đổi khu vực (`CSS transform + crossfade`):**
  - Bấm hotspot → phóng nhẹ về tâm `anchor` (`scale(1 → 1.05)`) kết hợp crossfade (`--duration-transition: 420ms`) sang `master-{masterId}-zone-{zoneId}.webp`.
  - Đổi khu vực trực tiếp giữa `Bedroom` / `Living Area` / `Bathroom`: dùng crossfade (`300ms–360ms`) hoặc zoom nhẹ kết hợp thay ảnh.
  - **Quay lại Floor Overview:** Nút `Back to Floor Overview` (hoặc phím `Escape`) thực hiện transition ngược về `master-{masterId}-overview.webp` và khôi phục focus về hotspot vừa mở.
- **Floor Material Switcher (Chờ chốt `OD-05` & PoC):**
  - Xếp 2 lớp `<img>` tuyệt đối, chờ `img.decode()` rồi crossfade lớp trên `opacity: 0 → 1` (`340ms`), tuân thủ last-click-wins.
  - Không cam kết zero-flicker trước khi PoC 1 phòng × 2 vật liệu đạt yêu cầu (kèm Floor-Mask Compositing fallback nếu ảnh AI lệch ngoài vùng sàn).

### 4.4. Booking Demo *(Đặt phòng mô phỏng)*
- *(Thiết kế chi tiết khối Hero Building + Booking Block thuộc nhiệm vụ nghiên cứu riêng ở giai đoạn thiết kế website; giữ nguyên quy tắc tương tác mô phỏng phía client, không backend, hỗ trợ phím `Escape` và focus trap.)*

---

## 5. Chiến lược tải ảnh, Hiệu năng GPU & Accessibility `[PROPOSED]`

### 5.1. Preload có chọn lọc & Lazy-load *(Tham chiếu 6 quy tắc tối ưu tài nguyên `[APPROVED]` & 4 mục tiêu tốc độ `[PROPOSED]` tại [MVP_SCOPE.md](./MVP_SCOPE.md))*
- **Chỉ animate thuộc tính GPU-composited:** `transform`, `opacity`.
- **Ưu tiên tải & tải theo ngữ cảnh:**
  1. *Khi khởi chạy:* Ưu tiên ảnh ngoại thất **WebP production** (`exterior-floor-selector.webp` / `exterior-hero-golden.webp`); **Opening Cinematic** không chặn giao diện chính, luôn có **Skip Intro** và fallback (`exterior-topdown-golden.webp` → `exterior-hero-golden.webp`); **SVG Floor Selector** phản hồi tức thì mà không chờ tải thêm tài nguyên phụ.
  2. *Khi người dùng chọn 1 tầng:* Chỉ tải `master-{masterId}-overview.webp` khi tầng được chọn (không tải trước bộ ảnh của 4 Master Floors còn lại).
  3. *Khi chuẩn bị mở khu vực phòng:* Các ảnh **Room Details** (`master-{masterId}-zone-{zoneId}.webp`) áp dụng **lazy-load** mặc định và chỉ **preload** khi người dùng mở Floor Overview / chuẩn bị vào khu vực tương ứng.
  4. *Biến thể vật liệu sàn:* Không tải trước `-floor-{materialId}.webp` cho đến khi người dùng mở khu vực tương ứng (`OD-05`).

### 5.2. Responsive & Reduced Motion (`@media (prefers-reduced-motion: reduce)`)
- Bỏ qua chuyển động camera Opening Cinematic, fade ngắn `<= 150ms` trực tiếp vào Hero View.
- Tắt toàn bộ hiệu ứng zoom (`scale`), chỉ giữ chuyển cảnh thay ảnh bằng `opacity` ngắn (`<= 150ms`).
- Đầy đủ điều hướng bàn phím (`Tab`, `Enter`/`Space`, `Escape`, `ArrowUp`/`ArrowDown` cho tầng, `ArrowLeft`/`ArrowRight` cho zone/vật liệu) và vùng `aria-live="polite"` thông báo khi đổi tầng, đổi khu vực hoặc đổi vật liệu sàn.
