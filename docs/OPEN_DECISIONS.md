# OPEN DECISIONS — NIKO TOWER HOTEL

> **Trạng thái tài liệu:** Bản cập nhật đồng bộ chuẩn Floor Selector kiến trúc & quy tắc tối ưu tài nguyên (Draft v1.5 — 2026-12-14)  
> **Quy ước nhãn trạng thái:** `[APPROVED]` · `[PROPOSED]` · `[PENDING OWNER APPROVAL]` · `[OPTIONAL / POST-MVP]`  
> **Nguyên tắc quản trị:** Tài liệu này chỉ ghi nhận các quyết định chưa được chủ dự án xác nhận. **Mọi gợi ý hoặc phương án đề xuất (`[PROPOSED]`) trong các tài liệu thiết kế không phải quyết định chính thức** và không được tự ý áp dụng thành yêu cầu cố định khi chưa có phê duyệt của chủ dự án.

---

## 1. Các quyết định đã được phê duyệt `[APPROVED]` (Để đối chiếu)

Các nội dung sau đã được chủ dự án chốt chính thức và không thuộc danh sách mở:

- **Định hướng thiết kế tổng thể `[APPROVED]`:** **HYBRID LUXURY** — kết hợp *Immersive Cinematic Experience* + *Luxury Editorial Design* + *Interactive Architectural Experience*.
- **Tính chất dự án `[APPROVED]`:** NIKO TOWER HOTEL là khách sạn giả định do nhóm sáng tạo; NIKO Tower chỉ là nguồn tham khảo hình ảnh, kiến trúc và cảm hứng thiết kế; không sao chép dữ liệu căn hộ thực tế và không yêu cầu phòng khách sạn giống căn hộ thực tế.
- **Opening Cinematic – Golden Luxury `[APPROVED]`:**
  - Mở đầu góc nhìn top-down thể hiện tòa nhà và khu vực xung quanh.
  - Thành phố ánh sáng dịu; tòa nhà là tâm điểm với ánh vàng champagne.
  - Nhấn sáng phần mái, đường viền kiến trúc và tạo quầng sáng nhẹ quanh khu đất.
  - Camera từ từ nghiêng góc, hạ thấp và tiến gần tòa nhà.
  - Kết thúc ở góc nhìn chủ đạo của tòa nhà, xuất hiện nhận diện NIKO TOWER HOTEL.
  - Có tùy chọn **Skip Intro**.
- **Định hướng kỹ thuật hình ảnh `[APPROVED]`:** Không dựng toàn bộ tòa nhà hay từng phòng thành mô hình 3D thật; ưu tiên ảnh AI (**Nano Banana**) kết hợp kỹ thuật web 2D (**React + SVG + CSS**).
- **Kiến trúc tương tác Web-Native `[APPROVED]` *(2026-12-12)*:**
  - Toàn bộ trải nghiệm khám phá tòa nhà, tầng và phòng sử dụng hiệu ứng web (**React** trạng thái, **SVG** vùng chọn, **CSS** zoom/crossfade/transition); **không** sản xuất video riêng cho từng thao tác tương tác và **không** dùng Google Flow tạo video chuyển cảnh tương tác.
  - **Opening Cinematic** tách biệt hoàn toàn khỏi tương tác khám phá, dùng **Remotion hoặc video/keyframe cố định**.
- **2.5D Hybrid Building — Phương án B `[APPROVED]` *(2026-12-12)*:**
  - Dùng hình ảnh kiến trúc NIKO Tower làm nền chính; SVG/React quản lý tầng và vùng tương tác; **Three.js / React Three Fiber** chỉ định hướng cho **prototype chiều sâu 2.5D, camera, ánh sáng và hiệu ứng không gian** (không dựng toàn bộ tòa nhà, từng tầng hay Floor Overview thành mô hình 3D bắt buộc; **chưa cài đặt package**).
- **Phong cách Master 01 — Superior `[APPROVED]` *(2026-12-12)*:** **Modern Warm Luxury** (warm ivory & beige, walnut hoặc warm oak, cream marble hoặc travertine, champagne-gold accents tiết chế, warm indirect lighting `2700K–3000K`).
- **Trọng tâm MVP `[APPROVED]`:** Ưu tiên Floor Selector, Room Experience, thay đổi vật liệu sàn; Booking chỉ là mô phỏng; không xây dựng backend hoặc hệ thống booking thật.
- **OD-02 — Ngôn ngữ website: ENGLISH `[APPROVED]` *(2026-12-11)*:**
  - Website UI và toàn bộ nội dung hiển thị cho khách dùng **tiếng Anh (English)** làm ngôn ngữ chính duy nhất trong phiên bản MVP.
  - **Không** triển khai language switcher hoặc hệ thống đa ngôn ngữ (i18n) trong MVP.
  - Giữ nguyên tên thương hiệu **NIKO TOWER HOTEL**.
  - Tài liệu nội bộ, báo cáo và trao đổi phát triển vẫn dùng **tiếng Việt**.
- **OD-03 — Master Floor & Room Experience Blueprint `[APPROVED]` *(2026-12-11; chi tiết tại [FLOOR_EXPERIENCE_BLUEPRINT.md](./FLOOR_EXPERIENCE_BLUEPRINT.md))*:**
  - **Master Floor Model:** Đúng **5 Master Floors** trong MVP (tất cả là tầng phòng nghỉ, mỗi Master Floor có 1 phòng nghỉ/suite đại diện). Các tầng còn lại (**Derived Floors**) tái sử dụng bộ ảnh của 1 trong 5 Master Floors, không tạo bộ ảnh riêng cho từng Derived Floor; mỗi tầng vẫn có `floorId`, `floorNumber` và dữ liệu lựa chọn riêng tách biệt với tài nguyên hình ảnh dùng chung.
  - **5 Master Floor Identities (định hướng cá tính thiết kế đã duyệt):** (1) **Master 01 — Superior** *(tinh giản, ấm áp, tối ưu diện tích, gọn gàng tập trung công năng)*; (2) **Master 02 — Deluxe** *(sang trọng hiện đại, bố cục mở, kết hợp đá và gỗ)*; (3) **Master 03 — Executive** *(hiện đại, chuyên nghiệp, có khu làm việc và tiếp khách rõ ràng)*; (4) **Master 04 — Premium Suite** *(phân chia khu nghỉ ngơi và sinh hoạt rõ ràng, có thể có Walk-in Closet)*; (5) **Master 05 — Signature Suite** *(cấp độ cao cấp nhất, có điểm nhấn kiến trúc, vật liệu và tầm nhìn)*.
  - **Room Experience Model:** Mỗi Master Floor gồm 1 **Floor Overview** (top-down/isometric cutaway), 1 phòng/suite đại diện, các hotspot tương tác trên ảnh tổng quan, ảnh chi tiết theo từng khu vực được chọn và khả năng quay lại Floor Overview; không thiết kế nhiều phòng nghỉ độc lập trên cùng một tầng trong MVP.
  - **Shared Hotspot System:** Dùng chung hệ thống component và quy tắc tương tác (SVG/HTML/CSS/JS/React trên ảnh AI, không 3D thật) với cấu hình tọa độ/số lượng/nội dung riêng theo từng Master Floor. **Mandatory zones:** `Bedroom`, `Living Area`, `Bathroom`. **Optional zones:** `Work & Dining`, `Walk-in Closet`, `Private Lounge`, `Balcony` (không bắt buộc mọi tầng có đủ tất cả optional zones).
  - **Các chi tiết thuộc phạm vi tầng/phòng VẪN CHƯA ĐƯỢC PHÊ DUYỆT (`[PENDING OWNER APPROVAL]`):** Số tầng cụ thể (`floorNumber`) & bảng ánh xạ Derived Floors → Master Floors; chi tiết mặt bằng, diện tích/kích thước, nội thất cụ thể và bộ ảnh cuối cùng; phân bổ chính xác optional zones cho từng Master Floor.
- **Quy chuẩn Floor Selector kiến trúc `[APPROVED]` *(2026-12-14; chi tiết tại [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md))*:**
  - Không dùng 5 hình chữ nhật đồng kích thước; mỗi vùng chọn là SVG polygon bám đường biên thực tế và góc bo phối cảnh của từng dải tầng trên mặt đứng tòa nhà.
  - Cho phép liên kết 2 polygon (mặt đứng chính + mặt bên phải) điều khiển chung theo nhóm trạng thái `floorId`.
  - Hiệu ứng hover/click theo chuẩn ánh sáng kiến trúc (viền champagne gold sát mép slab, ánh sáng ấm nhẹ trên mặt đứng chọn, giảm nhẹ độ nổi bật các tầng khác, không phủ lớp vàng đục; click giữ sáng + zoom định hướng + chuyển sang Floor Overview bằng CSS/React, không dùng video).
  - Áp dụng 3 tiêu chí nghiệm thu bắt buộc: **Architectural Alignment**, **Perspective Continuity**, **Integrated Highlight**.
- **6 quy tắc tối ưu tài nguyên có chiến lược `[APPROVED]` *(2026-12-14; chi tiết tại [MVP_SCOPE.md](./MVP_SCOPE.md))*:**
  - Ảnh ngoại thất xuất WebP production và ưu tiên tải; Floor Overview chỉ tải khi chọn tầng; Room Details lazy-load và preload khi chuẩn bị mở khu vực; Opening Cinematic không chặn giao diện chính (có Skip Intro và fallback); SVG Floor Selector phản hồi ngay không chờ tải thêm tài nguyên; dùng CSS transitions thay cho video/hiệu ứng nặng khi chuyển tầng và mở phòng.
  - *(Ghi chú: 4 chỉ số mục tiêu tốc độ `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`, `Initial Load <= 3s` trên mobile 4G mô phỏng hiện ở trạng thái **`[PROPOSED]`**, cần đo trong môi trường kiểm thử nhất quán — chưa khóa làm quyết định cứng.)*

---

## 2. Danh sách quyết định mở `[PENDING OWNER APPROVAL]`

| Mã | Hạng mục cần quyết định | Câu hỏi cần chủ dự án xác nhận | Tác động nếu chưa chốt | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| **OD-01** | **Bộ ảnh tham khảo NIKO Tower chuẩn** | Chủ dự án sẽ cung cấp những ảnh tham khảo nào của NIKO Tower (góc top-down/tổng thể, mặt đứng chính, phần mái) để làm chuẩn tạo ảnh AI? | Chưa thể hoàn thiện phân tích chi tiết trong `REFERENCE_ANALYSIS.md` và chưa thể sản xuất ảnh AI đồng nhất ngoại thất. | `PENDING OWNER APPROVAL` |
| **OD-02** | **Ngôn ngữ hiển thị của website MVP** | **Đã chốt (2026-12-11): ENGLISH.** Toàn bộ website UI & nội dung hiển thị cho khách dùng tiếng Anh duy nhất; không triển khai language switcher/đa ngôn ngữ trong MVP; giữ nguyên tên thương hiệu **NIKO TOWER HOTEL**; tài liệu nội bộ & trao đổi phát triển vẫn dùng tiếng Việt. | Đã xác nhận — áp dụng cho toàn bộ copywriting UI và `src/data/` tiếng Anh. | `APPROVED` |
| **OD-03** | **Mô hình tầng & Master Floor Experience Blueprint** | **Đã chốt (2026-12-11):** Đúng **5 Master Floors** (Superior, Deluxe, Executive, Premium Suite, Signature Suite), mỗi Master Floor 1 phòng/suite đại diện; Derived Floors tái sử dụng bộ ảnh Master nhưng giữ `floorId`/`floorNumber`/dữ liệu chọn riêng; Room Experience dùng Floor Overview (top-down/isometric cutaway) + Shared Hotspot System (Mandatory: `Bedroom`, `Living Area`, `Bathroom`; Optional: `Work & Dining`, `Walk-in Closet`, `Private Lounge`, `Balcony`) → Zone Detail View ↔ quay lại Overview (xem [FLOOR_EXPERIENCE_BLUEPRINT.md](./FLOOR_EXPERIENCE_BLUEPRINT.md)). **Vẫn chưa chốt:** `floorNumber` cụ thể & ánh xạ Derived Floors, mặt bằng/kích thước/nội thất/ảnh chi tiết và danh sách optional zones chính xác từng tầng. | Đã khóa kiến trúc 5 Master Floors & hệ hotspot dùng chung; các chi tiết số tầng, bố cục/ảnh cụ thể vẫn chờ phê duyệt trước khi sản xuất ảnh hàng loạt. | `APPROVED` |
| **OD-04** | **Chi tiết mặt bằng, phong cách nội thất các Master Floors còn lại, optional zones & bộ ảnh phòng** | Dựa trên `OD-03` và khung hiệu chỉnh `MASTER_LAYOUT_TEMPLATE.md` v2 (Master 01 đã chốt phong cách **Modern Warm Luxury**), cần phê duyệt bố cục góc vát & tỷ lệ tương đối của Master 01 (`MASTER_01_SUPERIOR_LAYOUT.md` v2), phong cách/optional zones cho 4 Master Floors còn lại, bộ ảnh phòng cuối cùng, cùng `floorNumber` / bảng ánh xạ Derived Floors. | Quyết định trực tiếp kịch bản tạo ảnh Floor Overview cutaway và Room Detail cho Master 01 và 4 Master Floors còn lại. | `PENDING OWNER APPROVAL` |
| **OD-05** | **Danh sách vật liệu sàn cho tính năng đổi vật liệu** | Cần bao nhiêu tùy chọn vật liệu sàn và chính xác là những loại nào? | Mỗi tùy chọn cần biến thể ảnh khớp góc máy (kèm Floor-Mask Fallback nếu cần) và ảnh swatch tương ứng. | `PENDING OWNER APPROVAL` |
| **OD-06** | **Hình thức media & thời lượng Opening Cinematic** | Tách biệt khỏi tương tác khám phá web-native: chủ dự án chọn **Remotion** (xuất video cố định) hay **video/keyframe cố định** khác cho Opening Cinematic? Thời lượng mục tiêu là bao nhiêu giây? | Quyết định quy trình sản xuất Opening Cinematic (không áp dụng cho các chuyển cảnh tương tác Floor/Room). | `PENDING OWNER APPROVAL` |
| **OD-07** | **Nhận diện thương hiệu, bảng màu & typography** | Chủ dự án phê duyệt bảng màu Obsidian + Champagne Gold (chỉ nền tối hay có thêm mảng sáng Warm Alabaster), cặp font đề xuất (`Cormorant Garamond` + `Plus Jakarta Sans`) trong `DESIGN_SYSTEM.md`, và hướng thiết kế logo/wordmark NIKO TOWER HOTEL hay cần điều chỉnh? | Ảnh hưởng trực tiếp đến khung hình kết thúc Opening Cinematic và toàn bộ hệ thống giao diện. | `PENDING OWNER APPROVAL` |
| **OD-08** | **Chi tiết luồng Simulated Booking** | Form đặt phòng mô phỏng cần những trường thông tin nào, có hiển thị giá giả định/đơn vị tiền tệ không, và có đưa thêm tiện ích `[OPTIONAL / POST-MVP]` (ghi nhận vật liệu sàn vừa chọn, tên khách mô phỏng) vào MVP không? | Xác định cấu trúc dữ liệu mô phỏng và phạm vi giao diện booking. | `PENDING OWNER APPROVAL` |
| **OD-09** | **Phạm vi ưu tiên thiết bị & tương tác Mobile** | Phiên bản MVP ưu tiên trình diễn trên Desktop trước hay hoàn thiện đồng đều Mobile/Tablet? Xác nhận hướng dùng bộ chọn tầng đồng bộ (`>= 44px`) thay cho SVG touch hotspots trên Mobile để giữ đơn giản và ổn định. | Ảnh hưởng đến quy chuẩn responsive và mức độ kiểm thử thiết bị di động. | `PENDING OWNER APPROVAL` |
| **OD-10** | **Thông điệp miễn trừ trách nhiệm (Concept Disclaimer)** | Có cần hiển thị ghi chú nhỏ nêu rõ NIKO TOWER HOTEL là dự án khách sạn giả định lấy cảm hứng từ NIKO Tower không, đặt ở đâu và câu chữ mong muốn là gì? | Đảm bảo minh bạch rằng đây là sản phẩm sáng tạo giả định, không gây nhầm lẫn với công trình thực tế. | `PENDING OWNER APPROVAL` |
| **OD-11** | **Phê duyệt bố cục mặc định & các tiện ích `[OPTIONAL / POST-MVP]`** | Xác nhận bố cục mặc định đề xuất trong `DESIGN_DIRECTION.md` (Floor Selector split `7/12 + 5/12`; Material Switcher đặt dưới ảnh phòng; Booking Demo dạng Drawer/Sheet) và quyết định giữ ngoài MVP hay bổ sung các tiện ích tùy chọn (`Replay Intro`, `sessionStorage`, `Preview Suite`, Hero parallax, trạng thái chờ `450ms` ở Booking). | Tránh mở rộng phạm vi ngoài `MVP_SCOPE.md` và tránh sửa lại bố cục khi lập trình React. | `PENDING OWNER APPROVAL` |
| **OD-12** | **Phương thức tải font chữ web** | Ưu tiên tự lưu font `.woff2` trong `public/fonts/` (đề xuất `[PROPOSED]`) hay tải từ Google Fonts CDN? | Ảnh hưởng cấu hình `index.html`, hiệu năng tải font web (subset `latin` cho website tiếng Anh theo `OD-02`) và khả năng chạy offline. | `PENDING OWNER APPROVAL` |

---

## 3. Quy trình cập nhật quyết định

1. Chủ dự án xem xét từng mã `OD-xx` và xác nhận lựa chọn chính thức.
2. Sau khi được phê duyệt, quyết định sẽ được chuyển sang mục **Đã phê duyệt** (ghi rõ ngày chốt) và cập nhật đồng bộ vào `PRODUCT_BLUEPRINT.md`, `REFERENCE_ANALYSIS.md` hoặc `MVP_SCOPE.md` tương ứng.
3. Không triển khai sản xuất hình ảnh AI hoặc thiết kế giao diện cuối cùng cho các hạng mục còn ở trạng thái `[PENDING OWNER APPROVAL]` khi chưa có xác nhận.
