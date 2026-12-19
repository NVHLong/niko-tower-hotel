# MVP SCOPE — NIKO TOWER HOTEL

> **Trạng thái tài liệu:** Bản cập nhật đồng bộ chuẩn Floor Selector kiến trúc, tiêu chuẩn nghiệm thu 3 nhóm & 6 quy tắc tối ưu tài nguyên (Draft v1.2 — 2026-12-14)  
> **Mục tiêu MVP:** Xây dựng phiên bản web đầu tiên gọn nhẹ, chạy mượt trên React + TypeScript + Vite, tập trung chứng minh trải nghiệm thị giác **Golden Luxury** và luồng tương tác cốt lõi mà không mở rộng vượt phạm vi.

---

## 1. Nguyên tắc phạm vi MVP

- **Tập trung tối đa vào 3 trụ cột tương tác ưu tiên:** Floor Selector, Room Experience và thay đổi vật liệu sàn, kết nối liền mạch sau màn Opening Cinematic – Golden Luxury.
- **Không dựng mô hình 3D thật:** Toàn bộ trải nghiệm hình ảnh tòa nhà và không gian phòng sử dụng ảnh AI kết hợp kỹ thuật 2D giả lập 3D (chuyển lớp, chuyển khung, hiệu ứng phóng/nghiêng/ánh sáng 2D).
- **Booking chỉ là mô phỏng:** Hiển thị luồng đặt phòng giả lập trên frontend để hoàn thiện hành trình trải nghiệm; không kết nối backend hay hệ thống đặt phòng thật.
- **Ngôn ngữ website MVP (`OD-02` — `[APPROVED]`):** Toàn bộ website UI và nội dung hiển thị cho khách dùng **tiếng Anh (English)** làm ngôn ngữ chính duy nhất; giữ nguyên tên thương hiệu **NIKO TOWER HOTEL**; tài liệu nội bộ và trao đổi phát triển vẫn dùng **tiếng Việt**.
- **Không tự phát sinh tính năng ngoài phạm vi:** Mọi ý tưởng mở rộng phải đưa vào danh sách chờ và chỉ thực hiện sau khi có phê duyệt của chủ dự án.

---

## 2. Chức năng trong phạm vi MVP (In-Scope)

### 2.1. Opening Cinematic – Golden Luxury (Đã phê duyệt)
- Màn mở đầu từ góc nhìn top-down thấy tòa nhà và khu vực xung quanh với ánh sáng đô thị dịu.
- Tòa nhà nổi bật bằng ánh vàng champagne, nhấn sáng mái, đường viền kiến trúc và quầng sáng nhẹ quanh khu đất.
- Hiệu ứng 2D giả lập chuyển động camera nghiêng góc, hạ thấp và tiến gần về góc nhìn chủ đạo của tòa nhà.
- Hiển thị nhận diện **NIKO TOWER HOTEL** ở trạng thái kết thúc intro.
- Có nút **Skip Intro** cho phép bỏ qua ngay lập tức để vào giao diện chính.

### 2.2. Floor Selector *(Ưu tiên cốt lõi — đồng bộ `OD-03 [APPROVED]`)*
- Cho phép người dùng chọn từng tầng trên hình chiếu 2D của tòa nhà (kèm bộ chọn đồng bộ trên thiết bị cảm ứng, bao gồm cả Tablet Landscape `1024px+` với touch target `>= 44×44px`).
- **Quy chuẩn Floor Selector kiến trúc `[APPROVED]` *(2026-12-14)*:** Không dùng 5 hình chữ nhật đồng kích thước; mỗi vùng tầng là SVG polygon bám đường biên thực tế và góc bo phối cảnh của mặt đứng, cho phép ghép 2 polygon (mặt đứng chính + mặt bên phải) điều khiển chung theo `floorId`, áp dụng hiệu ứng ánh sáng kiến trúc (không phủ lớp vàng đục) và nghiệm thu theo 3 tiêu chí **Architectural Alignment**, **Perspective Continuity**, **Integrated Highlight** (chi tiết tại [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md)).
- Vận hành theo mô hình **5 Master Floors** (**Superior**, **Deluxe**, **Executive**, **Premium Suite**, **Signature Suite**) và **Derived Floors** tái sử dụng bộ tài nguyên hình ảnh của 1 trong 5 Master Floors.
- Mỗi tầng (Master hay Derived) đều giữ **`floorId`**, **`floorNumber`** *(số tầng cụ thể chờ phê duyệt)* và dữ liệu lựa chọn riêng, tách biệt rõ với bộ tài nguyên hình ảnh Master được tái sử dụng.
- Cho phép chuyển trực tiếp từ tầng đã chọn sang **Room Experience** tương ứng (xem [FLOOR_EXPERIENCE_BLUEPRINT.md](./FLOOR_EXPERIENCE_BLUEPRINT.md)).

### 2.3. Room Experience *(Ưu tiên cốt lõi — đồng bộ `OD-03 [APPROVED]`)*
- Mỗi Master Floor đại diện cho **1 phòng nghỉ hoặc suite duy nhất** (không thiết kế nhiều phòng nghỉ độc lập trên cùng một tầng trong MVP).
- Bắt đầu bằng **Floor Overview** dạng **top-down / isometric cutaway** (ảnh AI 2D kết hợp SVG/HTML/CSS/JS/React hotspots, không dựng 3D thật).
- Áp dụng **Shared Hotspot System** dùng chung trên cả 5 Master Floors (mỗi tầng có tọa độ, số lượng hotspot và nội dung riêng):
  - **Mandatory zones:** `Bedroom`, `Living Area`, `Bathroom`.
  - **Optional zones:** `Work & Dining`, `Walk-in Closet`, `Private Lounge`, `Balcony` *(không bắt buộc mọi tầng có đủ tất cả optional zones)*.
- Khi chọn một hotspot, hiển thị **Zone Detail View** (ảnh chi tiết khu vực được chọn), kèm khả năng **quay lại Floor Overview** bất kỳ lúc nào để khám phá tiếp, quay lại Floor Selector hoặc chuyển sang Simulated Booking.
- *(Lưu ý: Chi tiết mặt bằng, kích thước, nội thất cụ thể và bộ ảnh cuối cùng vẫn đang chờ phê duyệt tại `OD-04`.)*

### 2.4. Thay đổi vật liệu sàn — Floor Material Switcher *(Ưu tiên cốt lõi)*
- Tích hợp trực tiếp trong màn hình Room Experience.
- Cho phép người dùng chọn giữa các phương án vật liệu sàn khác nhau và quan sát sự thay đổi ngay lập tức trên cùng góc nhìn phòng.
- Hiển thị tên/nhãn vật liệu đang chọn một cách rõ ràng, tinh tế.
- *(Danh sách cụ thể các vật liệu sàn chờ chủ dự án chốt tại `OD-05` trong [OPEN_DECISIONS.md](./OPEN_DECISIONS.md).)*

### 2.5. Simulated Booking *(Đặt phòng mô phỏng)*
- Form/giao diện mô phỏng cho phép người dùng chọn hạng phòng (từ phòng đang xem hoặc danh sách MVP), ngày nhận/trả phòng giả định, số khách giả định và xem tóm tắt chi phí ước tính giả lập.
- Khi xác nhận, hiển thị trạng thái **đặt phòng mô phỏng thành công** cùng ghi chú rõ đây là mô phỏng concept (không tạo giao dịch thật, không lưu cơ sở dữ liệu).

---

## 3. Hạng mục ngoài phạm vi MVP (Out-of-Scope)

Các hạng mục sau **không** được xây dựng trong phiên bản MVP:

- **Không xây dựng backend:** Không server API, không cơ sở dữ liệu, không gửi email/SMS thật.
- **Không hệ thống booking thật:** Không kiểm tra phòng trống theo thời gian thực, không tích hợp PMS/Channel Manager, không cổng thanh toán.
- **Không dựng mô hình 3D thật:** Không sử dụng file 3D CAD/BIM, không dựng toàn bộ tòa nhà, từng tầng hay Floor Overview thành mô hình 3D thật. *(Theo định hướng **Phương án B — 2.5D Hybrid Building `[APPROVED]`**, Three.js / React Three Fiber chỉ ở mức định hướng cho prototype chiều sâu 2.5D và chưa được cài đặt trong MVP hiện tại.)*
- **Không sản xuất video chuyển cảnh cho từng thao tác tương tác (`[APPROVED]`):** Toàn bộ khám phá Floor Selector → Floor Overview → Room Detail dùng hiệu ứng web-native (React + SVG + CSS); không dùng Google Flow tạo video tương tác.
- **Không sao chép dữ liệu căn hộ thực tế:** Không nhập dữ liệu thật từ dự án căn hộ vào bất kỳ màn hình nào.
- **Không tạo bộ ảnh riêng cho từng Derived Floor (`OD-03` — `[APPROVED]`):** Các Derived Floors tái sử dụng tài nguyên hình ảnh từ 5 Master Floors.
- **Không thiết kế nhiều phòng nghỉ độc lập trên cùng một tầng trong MVP (`OD-03` — `[APPROVED]`):** Mỗi Master Floor chỉ có 1 phòng/suite đại diện.
- **Không triển khai đa ngôn ngữ (`OD-02` — `[APPROVED]`):** Không xây dựng language switcher hoặc hệ thống đa ngôn ngữ (i18n) trong phiên bản MVP; website chỉ hiển thị tiếng Anh.
- **Không tự thêm tính năng phụ ngoài MVP:** Không xây dựng đăng nhập/tài khoản, CMS quản trị, chatbot, hệ thống đánh giá, blog/tin tức, giỏ hàng nhiều phòng, hay bản đồ tương tác nâng cao.

---

## 4. Nền tảng kỹ thuật & điều kiện hoàn thành MVP

### Nền tảng kỹ thuật hiện có
- Frontend: **React + TypeScript + Vite** (đã khởi tạo tại root repository).
- Dữ liệu MVP: Dữ liệu tĩnh giả định tổ chức tại `src/data/`.
- Media: Hình ảnh AI (và/hoặc lớp 2D tối ưu dung lượng) đặt tại `src/assets/` hoặc `public/` sau khi có tư liệu được duyệt.

### Tiêu chí hoàn thành phiên bản MVP
1. Opening Cinematic – Golden Luxury chạy mượt, đúng kịch bản đã phê duyệt và nút **Skip Intro** hoạt động tức thì.
2. Người dùng chọn được tầng trên **Floor Selector** và đi vào **Room Experience** tương ứng.
3. Tính năng **thay đổi vật liệu sàn** phản hồi nhanh, đúng góc máy, không gây giật/vỡ bố cục.
4. Luồng **Simulated Booking** hoàn tất trơn tru hoàn toàn phía client, hiển thị rõ trạng thái mô phỏng.
5. Bản build production (`npm run build`) không lỗi TypeScript và không lỗi đóng gói Vite.

---

## 5. Tiêu chuẩn nghiệm thu Chất lượng & Hiệu năng (Quality & Performance Standards)

### 5.1. Tiêu chuẩn nghiệm thu 3 nhóm

| Nhóm tiêu chuẩn | Nội dung nghiệm thu cốt lõi |
| :--- | :--- |
| **Visual Quality** | Giữ đúng thẩm mỹ **Hybrid Luxury / Nighttime Golden Luxury**, không lộ watermark, không kéo méo tỷ lệ ảnh `16:9`, ánh sáng champagne gold hòa nhập với vật liệu kiến trúc (không phủ lớp vàng đục, không neon sci-fi), đạt 3 tiêu chí Floor Selector (**Architectural Alignment**, **Perspective Continuity**, **Integrated Highlight**). |
| **Loading Performance** | Tải màn hình đầu tiên nhanh gọn, ưu tiên đúng tài nguyên nhìn thấy trước (above-the-fold exterior), không tải trước toàn bộ ảnh Floor Overview và Room Details của các tầng chưa chọn, tránh layout shift khi nạp ảnh và font. |
| **Interaction Performance** | Phản hồi thao tác hover/tap/click/keyboard tức thì trên Desktop, Tablet Landscape (`1024px+`), Tablet Portrait và Mobile; các chuyển cảnh tầng/phòng mượt nhờ CSS GPU-composited (`transform`, `opacity`), tôn trọng `prefers-reduced-motion` và không gây nghẽn main thread. |

### 5.2. Mục tiêu tốc độ đề xuất `[PROPOSED]`

> **Lưu ý trạng thái:** Bốn chỉ số mục tiêu dưới đây đang ở trạng thái **`[PROPOSED]`** và cần được đo đạc trong **một môi trường kiểm thử nhất quán** (ví dụ Lighthouse / Chrome DevTools throttling **mobile 4G mô phỏng** trên bản `vite build` / `vite preview`) trước khi khóa thành ngưỡng phát hành cứng.

| Chỉ số | Mục tiêu `[PROPOSED]` | Ghi chú đo kiểm |
| :--- | :---: | :--- |
| **LCP** *(Largest Contentful Paint)* | `<= 2.5s` | Đo trên màn hình Building Explorer ban đầu (ưu tiên ảnh ngoại thất WebP production). |
| **INP** *(Interaction to Next Paint)* | `<= 200ms` | Đo độ trễ phản hồi khi chọn tầng trên SVG Floor Selector, chọn hotspot hoặc đổi zone. |
| **CLS** *(Cumulative Layout Shift)* | `<= 0.1` | Cố định tỷ lệ khung `16:9` (`aspect-ratio` / `width` + `height`) cho mọi ảnh và SVG overlay. |
| **Initial Load** *(Mobile 4G mô phỏng)* | `<= 3s` | Thời gian tải và sẵn sàng tương tác ban đầu trên profile mạng mobile 4G mô phỏng. |

### 5.3. 6 quy tắc tối ưu tài nguyên có chiến lược `[APPROVED]` *(2026-12-14)*

Toàn bộ quá trình tích hợp media và tối ưu hiệu năng MVP bắt buộc tuân thủ 6 quy tắc đã phê duyệt sau:

1. **Ảnh ngoại thất xuất WebP production và ưu tiên tải:** Ảnh nền tòa nhà cho Building Explorer phải được xuất định dạng WebP tối ưu cho production (loại bỏ watermark, cân bằng dung lượng/chất lượng) và ưu tiên tải cao nhất (`fetchpriority="high"` / preload phù hợp).
2. **Floor Overview chỉ tải khi chọn tầng:** Không tải trước ảnh Floor Overview của tất cả Master Floors ngay khi vào trang; chỉ nạp ảnh Floor Overview tương ứng khi người dùng chọn tầng.
3. **Room Details lazy-load và preload khi người dùng chuẩn bị mở khu vực:** Ảnh chi tiết từng zone (`Bedroom`, `Living Area`, `Bathroom`, …) được lazy-load theo tầng đang mở và preload nhẹ khi người dùng vào Floor Overview hoặc chuẩn bị mở khu vực để chuyển cảnh mượt mà.
4. **Opening Cinematic không chặn giao diện chính, có Skip Intro và fallback:** Màn mở đầu không khóa luồng tải giao diện chính, luôn hiển thị nút **Skip Intro** phản hồi tức thì và có ảnh tĩnh fallback khi thiết bị hạn chế hiệu năng hoặc bật `prefers-reduced-motion`.
5. **SVG Floor Selector phản hồi ngay, không chờ tải thêm tài nguyên:** Lớp tương tác SVG polygon và bộ chọn tầng đồng bộ phải sẵn sàng phản hồi ngay lập tức theo DOM/React, không phụ thuộc việc tải thêm script/asset bên ngoài.
6. **Dùng CSS transitions thay cho video hoặc hiệu ứng nặng khi chuyển tầng và mở phòng:** Toàn bộ chuyển đổi `Building ↔ Floor Overview ↔ Room Detail` sử dụng CSS transitions (`transform`, `opacity`) kết hợp React state; không dùng video chuyển cảnh hay hiệu ứng nặng gây tụt khung hình.
