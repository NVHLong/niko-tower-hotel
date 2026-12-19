# DESIGN DIRECTION — NIKO TOWER HOTEL

> **Trạng thái tài liệu:** Bản cập nhật đồng bộ kiến trúc Task 08B (`Draft v1.2`)  
> **Cơ sở tham chiếu:** [PRODUCT_BLUEPRINT.md](./PRODUCT_BLUEPRINT.md), [REFERENCE_ANALYSIS.md](./REFERENCE_ANALYSIS.md), [MVP_SCOPE.md](./MVP_SCOPE.md), [OPEN_DECISIONS.md](./OPEN_DECISIONS.md), [FLOOR_EXPERIENCE_BLUEPRINT.md](./FLOOR_EXPERIENCE_BLUEPRINT.md), [MASTER_LAYOUT_TEMPLATE.md](./MASTER_LAYOUT_TEMPLATE.md)  
> **Quy ước nhãn trạng thái trong tài liệu:**
> - `[APPROVED]` — Đã được chủ dự án phê duyệt chính thức.
> - `[PROPOSED]` — Đề xuất chuyên môn, chưa phải quyết định chính thức.
> - `[PENDING OWNER APPROVAL]` — Hạng mục mở bắt buộc chờ chủ dự án xác nhận trước khi sản xuất media hoặc lập trình giao diện cuối cùng.
> - `[OPTIONAL / POST-MVP]` — Tiện ích mở rộng nằm ngoài phạm vi MVP bắt buộc.

---

## 0. Ranh giới quyết định đã duyệt và hạng mục đề xuất

### `[APPROVED]` Quyết định cố định từ chủ dự án
- **Định hướng thiết kế tổng thể:** **HYBRID LUXURY** — kết hợp *Immersive Cinematic Experience* + *Luxury Editorial Design* + *Interactive Architectural Experience*.
- **Opening Cinematic – Golden Luxury:**
  - Mở đầu bằng góc nhìn top-down từ trên cao, thể hiện tòa nhà và khu vực xung quanh.
  - Thành phố có ánh sáng dịu; tòa nhà là tâm điểm với ánh vàng champagne.
  - Nhấn sáng phần mái, đường viền kiến trúc và tạo quầng sáng nhẹ quanh khu đất.
  - Camera từ từ nghiêng góc, hạ thấp và tiến gần tòa nhà.
  - Kết thúc bằng góc nhìn chủ đạo của tòa nhà, xuất hiện nhận diện **NIKO TOWER HOTEL**.
  - Có tùy chọn **Skip Intro**.
- **Ranh giới sáng tạo & kỹ thuật:**
  - NIKO TOWER HOTEL là khách sạn giả định do nhóm sáng tạo; NIKO Tower chỉ là nguồn tham khảo hình ảnh, kiến trúc và cảm hứng thiết kế bên ngoài.
  - Nội thất khách sạn được sáng tạo độc lập, không yêu cầu giống căn hộ thực tế và không sao chép dữ liệu căn hộ thực tế.
  - Không dựng mô hình 3D thật; ưu tiên AI-generated assets kết hợp kỹ thuật 2D.
  - MVP ưu tiên **Floor Selector**, **Room Experience**, **thay đổi vật liệu sàn**; **Booking** chỉ là mô phỏng trên frontend, không xây dựng backend hay hệ thống booking thật.
  - **OD-02 (Ngôn ngữ website):** Website UI và toàn bộ nội dung hiển thị dùng **tiếng Anh (English)** duy nhất trong MVP (không language switcher).
  - **OD-03 (Master Floor & Room Experience Blueprint — xem [FLOOR_EXPERIENCE_BLUEPRINT.md](./FLOOR_EXPERIENCE_BLUEPRINT.md)):** Đúng **5 Master Floors** phòng nghỉ (**Superior**, **Deluxe**, **Executive**, **Premium Suite**, **Signature Suite**), mỗi tầng 1 phòng/suite đại diện; Derived Floors tái sử dụng ảnh Master (giữ `floorId`/`floorNumber`/dữ liệu chọn riêng); Room Experience gồm **Floor Overview** (top-down/isometric cutaway) + **Shared Hotspot System** (Mandatory: `Bedroom`, `Living Area`, `Bathroom`; Optional: `Work & Dining`, `Walk-in Closet`, `Private Lounge`, `Balcony`) → **Zone Detail View** ↔ quay lại Floor Overview.
  - **Web-Native Interaction Architecture:** Toàn bộ trải nghiệm khám phá tòa nhà, tầng và phòng sử dụng hiệu ứng web (**React + SVG + CSS**); không sản xuất video riêng cho từng thao tác tương tác và không dùng Google Flow cho video chuyển cảnh tương tác; **Opening Cinematic** tách biệt bằng **Remotion hoặc video/keyframe cố định**.
  - **2.5D Hybrid Building (Phương án B):** Lấy hình ảnh kiến trúc NIKO Tower làm nền chính; SVG/React quản lý tầng và vùng tương tác; Three.js / React Three Fiber chỉ định hướng cho **prototype chiều sâu 2.5D** (không dựng tòa nhà hay từng tầng/Floor Overview thành mô hình 3D thật; chưa cài đặt package).

### `[PROPOSED]` / `[PENDING OWNER APPROVAL]` Phạm vi của tài liệu này
- Toàn bộ thông số cụ thể về thẩm mỹ chi tiết, bố cục mặc định, quy chuẩn tạo ảnh/media (**Nano Banana** cho ảnh, **Remotion** hoặc video/keyframe cố định cho Opening Cinematic), quy ước tên file và cấu trúc từng màn hình dưới đây đều là **đề xuất kỹ thuật**, không tự động trở thành quyết định chính thức khi chưa được chủ dự án phê duyệt.

---

## 1. Art Direction tổng thể — HYBRID LUXURY

### 1.1. Tuyên ngôn thị giác `[PROPOSED]`
**NIKO TOWER HOTEL** hướng tới cảm giác của một ấn phẩm kiến trúc hạng sang đặt trong không gian trình chiếu điện ảnh tối giản và kết nối với tương tác kiến trúc 2D chính xác. Sự sang trọng đến từ **ánh sáng vàng champagne tiết chế**, **tỷ lệ khoảng thở rộng**, **đường nét kiến trúc sắc sảo** và **nhịp chuyển cảnh trầm tĩnh** — không phô trương hiệu ứng nặng nề.

### 1.2. Cách kết hợp 3 trụ cột HYBRID LUXURY

| Trụ cột `[APPROVED]` | Vai trò trong trải nghiệm | Biểu hiện thị giác `[PROPOSED]` |
| :--- | :--- | :--- |
| **1. Immersive Cinematic Experience** | Dẫn nhập cảm xúc, tôn vinh hình khối tòa nhà và không gian phòng | Khung hình mở rộng toàn khung nhìn, bảng nền tối đêm chạng vạng, ánh sáng vàng champagne tập trung vào chủ thể, chuyển động máy quay chậm có trọng lượng. |
| **2. Luxury Editorial Design** | Tạo chiều sâu thương hiệu, cảm giác tạp chí kiến trúc và sự rõ ràng khi đọc | Phân cấp rõ bằng Serif mảnh kết hợp Sans-serif hiện đại, bố cục bất đối xứng giàu khoảng thở, đường kẻ hairline `1px`, chỉ mục kiểu ấn phẩm (`01 / 04`) và chú thích kiến trúc súc tích. |
| **3. Interactive Architectural Experience** | Cho phép người xem khám phá tòa nhà theo tầng và tùy biến không gian | Chọn tầng trực tiếp trên hình chiếu 2D tòa nhà (Desktop) kết hợp bộ chọn tầng đồng bộ (Desktop & Mobile); đổi vật liệu sàn trực quan trên cùng góc máy phòng; mô phỏng đặt phòng liền mạch. |

### 1.3. Nhất quán giữa Golden Luxury và Hybrid Luxury `[PROPOSED]` `[PENDING OWNER APPROVAL: OD-07]`
- **Nền mặc định đề xuất (Dark Atmospheric Editorial):** Opening Cinematic diễn ra trong ánh sáng chạng vạng dịu và ánh vàng champagne. Để tránh gãy nhịp thị giác khi rời intro, toàn bộ website MVP được đề xuất giữ nền tối kiến trúc (**Obsidian / Deep Twilight**) làm chủ đạo, kết hợp chữ **Warm Ivory** và điểm nhấn **Champagne Gold**.
- **Biểu hiện Editorial trên nền tối:** Trụ cột *Luxury Editorial* được thể hiện qua tỷ lệ khoảng trống lớn, đường kẻ khung hairline, cột chú thích tách biệt ảnh và phân cấp chữ Serif/Sans — không bắt buộc phải đổi sang nền trắng.
- **Tùy chọn mảng Editorial sáng (`Warm Alabaster`):** Nếu chủ dự án muốn tăng tương phản tạp chí ở `OD-07`, màu nền sáng ấm chỉ nên dùng giới hạn cho khối thẻ thông tin mô tả phụ hoặc thẻ xác nhận Booking Demo (không dùng ở Opening Cinematic, Hero hay Room Stage để tránh cắt gãy không khí Golden Luxury).
- **Sợi chỉ ánh sáng vàng champagne xuyên suốt 3 lớp:**
  1. *Ngoại thất:* Nhấn sáng mái, đường viền kiến trúc, quầng sáng dịu quanh khu đất.
  2. *Giao diện tương tác:* Vùng sáng tầng đang chọn, viền active của swatch vật liệu sàn, nút hành động chính.
  3. *Nội thất phòng:* Ánh sáng hắt kiến trúc ấm (`2700K–3000K`) và chi tiết kim loại vàng champagne mờ.

---

## 2. Quy tắc hình ảnh ngoại thất & nội thất (AI Asset Guidelines) `[PROPOSED]`

Tài nguyên hình ảnh kiến trúc ngoại thất và nội thất được định hướng sản xuất bằng **Nano Banana**; riêng **Opening Cinematic** tách biệt hoàn toàn và sử dụng **Remotion hoặc video/keyframe cố định** (`OD-06`), **không** dùng Google Flow để tạo video chuyển cảnh tương tác.

### 2.1. Quy tắc hình ảnh ngoại thất (Exterior Assets) `[PROPOSED]`
- **Nguồn tham khảo bắt buộc (`[PENDING OWNER APPROVAL: OD-01]`):** Chỉ tham khảo hình khối tổng thể, phần mái và nhịp mặt đứng từ bộ ảnh NIKO Tower do chủ dự án chốt.
- **Điều kiện loại trừ bắt buộc (Negative Constraints):** Không hiển thị biển hiệu, chữ quảng cáo hay logo của dự án căn hộ thực tế; không để xe cộ/đám đông lộn xộn ở tiền cảnh; không tạo hiệu ứng lens flare quá đà hoặc biến dạng khung cửa sổ.
- **Bối cảnh thời gian & ánh sáng `[PROPOSED]`:**
  - *Late Blue Hour / Early Night*: bầu trời xanh đêm trầm, độ bão hòa thấp.
  - Thành phố xung quanh sáng dịu, độ tương phản thấp để làm nền.
  - Tòa nhà trung tâm nổi bật bằng ánh vàng champagne ấm ở phần mái, đường viền kiến trúc và quầng sáng nhẹ quanh khu đất.
- **Khung hình & Safe Zone thống nhất Desktop ↔ Mobile (Giải quyết xung đột cắt khung):**
  - Nguồn gốc chuẩn `16:9` (`1920×1080` cho MVP; có thể sinh gốc `2560×1440` rồi nén xuống `1920×1080`).
  - **Central Architectural Safe Zone:** Khối tòa nhà luôn nằm trong **vùng trung tâm `35%–65%` theo chiều ngang** ở cả `exterior-topdown-golden.webp` và `exterior-hero-golden.webp` (không đẩy tòa nhà lệch hẳn sang `55%–70%`).
  - Nhờ giữ tòa nhà ở trục trung tâm:
    - Trên **Desktop**, khối chữ Editorial Hero đặt gọn ở góc trái dưới (trên lớp gradient tối dịu) mà không che mất thân tháp.
    - Trên **Mobile** (khi dùng `object-fit: cover; object-position: center` cho Opening và Hero), tòa nhà luôn giữ đúng tâm khung hình từ đầu đến cuối mà **không cần tạo thêm bộ ảnh ngoại thất dọc riêng cho MVP**.
- **Quy trình Opening Cinematic (`[PROPOSED — Chờ OD-06]`):**
  - Opening Cinematic được tách biệt khỏi các tương tác khám phá (chọn tầng/phòng dùng CSS/SVG thuần).
  - Tạo trước `exterior-hero-golden.webp` (góc nhìn chủ đạo) và `exterior-topdown-golden.webp` bằng **Nano Banana** từ bộ `MASTER REFERENCE` trong [ARCHITECTURAL_MASTER_REFERENCES.md](./ARCHITECTURAL_MASTER_REFERENCES.md).
  - Biên tập Opening Cinematic bằng **Remotion** (kết hợp keyframe/hiệu ứng đồ họa chủ động, kiểm soát tuyệt đối frame cuối `exterior-hero-golden.webp`) **hoặc** phương án **video/keyframe cố định** theo quyết định tại `OD-06`; luôn có ảnh tĩnh fallback và nút **Skip Intro**.
- **Tính nhất quán ánh sáng cho `Floor Selector` `[PROPOSED]`:**
  - `exterior-floor-selector.webp` giữ đúng bối cảnh **Golden Luxury chạng vạng** đồng bộ với Hero.
  - **Đề xuất tối giản MVP:** Nếu góc nhìn của `exterior-hero-golden.webp` đã hiển thị đủ rõ các dải tầng, có thể **tái sử dụng trực tiếp `exterior-hero-golden.webp`** làm ảnh nền Floor Selector để giảm số lượng ảnh AI và đảm bảo liền mạch tuyệt đối; chỉ tạo ảnh mặt đứng 3/4 riêng khi góc Hero quá nghiêng không thể phân vùng tầng rõ ràng.

### 2.2. Quy tắc hình ảnh nội thất (Floor Overview & Room Detail — Nano Banana) `[PROPOSED]`
- **Phân tách Building Geometry vs. Room Geometry (xem [MASTER_LAYOUT_TEMPLATE.md](./MASTER_LAYOUT_TEMPLATE.md)):**
  - *Floor Overview (`16:9` isometric cutaway):* Đường bao ngoài thích ứng với kiến trúc NIKO Tower (góc vát ghép 2–3 mặt kính phẳng, góc bo mềm hoặc mặt đứng phẳng tùy tầng; không bắt buộc kính cong thật), trong khi lõi công năng bên trong giữ vuông góc đơn giản.
  - *Room Detail (1 góc phối cảnh/khu vực trong MVP):* Phong cách và vật liệu nhất quán với Floor Overview (Master 01 đã chọn **Modern Warm Luxury**), nhưng ảnh zoom-in **không bắt buộc tái tạo chính xác 100% hình học bo góc của Floor Overview**.
- **Sáng tạo độc lập (`[PENDING OWNER APPROVAL: OD-04, OD-05]`):** Không gian phòng khách sạn sáng tạo mới hoàn toàn, không sao chép mặt bằng căn hộ thực tế.
- **Locked Camera Rule (Quy tắc khóa góc máy):**
  - Cao độ máy ngang tầm mắt (`~1.45m–1.55m`), tiêu cự mô phỏng `24mm–28mm`, các đường đứng thẳng tuyệt đối.
  - Bề mặt sàn chiếm tối thiểu **`25%–35%` phần đáy khung hình** và đủ thoáng để quan sát rõ vật liệu khi chuyển đổi (đồng thời hỗ trợ `object-position: center bottom` trên màn hình hẹp).
  - Loại trừ chi tiết gây nhiễu: không người mẫu, không đồ vật nhỏ dễ biến dạng trên sàn, giữ ánh sáng cửa sổ thành phố dịu nhất quán.
- **Giới hạn của chỉnh sửa ảnh AI & Quy trình dự phòng Floor-Mask Compositing `[PROPOSED]`:**
  - *Giới hạn kỹ thuật:* Các công cụ sinh/sửa ảnh AI như Nano Banana thường làm xê dịch nhẹ vài pixel ở chân nội thất, nếp rèm, tường hoặc bóng đổ ngoài vùng sàn khi xuất từng biến thể. Nếu chỉ crossfade trực tiếp các ảnh bị lệch, giao diện sẽ xuất hiện hiện tượng "nhảy nét" (flicker/boiling).
  - *Quy trình 3 bước phù hợp quy mô MVP cá nhân:*
    1. Tạo và khóa 1 **Base Room Image** cho mỗi hạng phòng MVP.
    2. Dùng Nano Banana (edit giữ cấu trúc) để tạo từng biến thể vật liệu sàn từ đúng Base Room Image đó.
    3. **Kiểm định & Floor-Mask Fallback:** Chồng ảnh biến thể lên Base Room Image ở `opacity: 50%`. Nếu vùng ngoài sàn có dấu hiệu xê dịch, áp dụng **mặt nạ vùng sàn (floor mask)** trong trình sửa ảnh raster thông thường để chỉ ghép bề mặt sàn mới (kèm phần tiếp xúc bóng nhẹ) lên chính **Base Room Image gốc**, giữ 100% pixel tường/nội thất/cửa sổ trùng khít tuyệt đối.
  - **Không cam kết hiệu ứng hoàn toàn không giật (zero-flicker)** cho tới khi **PoC 1 phòng × 2 vật liệu sàn** vượt qua bài kiểm tra chuyển đổi trực tiếp trên trình duyệt.

### 2.3. Quy ước tên file chuẩn duy nhất & định dạng xuất cho MVP `[PROPOSED]`

Thư mục media đề xuất cho MVP: **`public/media/`** (giúp đường dẫn ổn định cho `<video poster>`, dữ liệu tĩnh trong `src/data/` và cơ chế preload ảnh mà không phát sinh hai chuẩn đường dẫn song song).

| Tên file chuẩn duy nhất | Vai trò | Định dạng & mục tiêu MVP `[PROPOSED]` |
| :--- | :--- | :--- |
| `exterior-topdown-golden.webp` | Khung mở đầu top-down & ảnh poster video Opening | `WebP`, `1920×1080`, `<= 350 KB` |
| `exterior-hero-golden.webp` | Khung kết Opening & ảnh nền Hero View | `WebP`, `1920×1080`, `<= 350 KB` |
| `exterior-mid-oblique-golden.webp` | `[OPTIONAL / POST-MVP]` hoặc `[PROPOSED]` keyframe trung gian nếu cần cho Opening | `WebP`, `1920×1080`, `<= 350 KB` |
| `exterior-opening-cinematic.mp4` | Video Opening Cinematic *(chỉ tạo nếu chọn video tại `OD-06`)* | `MP4 (H.264)`, `1920×1080`, `muted`, `<= 5 MB` |
| `exterior-floor-selector.webp` | Ảnh nền Floor Selector *(có thể dùng chung `exterior-hero-golden.webp` nếu phù hợp)* | `WebP`, `1920×1080`, `<= 350 KB` |
| `master-{masterId}-overview.webp` | Ảnh Floor Overview top-down/isometric cutaway cho từng Master Floor (`master-01`–`master-05`, Derived Floors tái sử dụng) | `WebP`, `1920×1080`, `<= 350 KB` |
| `master-{masterId}-zone-{zoneId}.webp` | Ảnh Zone Detail View cho từng khu vực hotspot (`bedroom`, `living-area`, `bathroom`, optional zones) | `WebP`, `1920×1080`, `<= 300 KB` |
| `master-{masterId}-zone-{zoneId}-floor-{materialId}.webp` | Biến thể vật liệu sàn cho Zone Detail View hỗ trợ Floor Material Switcher *(Derived Floors tái sử dụng)* | `WebP`, `1920×1080`, `<= 300 KB` |
| `swatch-{materialId}.webp` | Ảnh mẫu texture thu nhỏ cho nút chọn vật liệu sàn | `WebP`, `128×128`, `<= 15 KB` |

- *Ghi chú tinh giản MVP:* Chỉ yêu cầu `WebP` (và `MP4 H.264` nếu chọn video). Các định dạng bổ sung (`AVIF`, `WebM`, ảnh nhiều độ phân giải `srcset`) được xếp vào `[OPTIONAL / POST-MVP]`.

---

## 3. Thiết kế chi tiết từng trải nghiệm & màn hình `[PROPOSED]`

### 3.1. Opening Cinematic – Golden Luxury
- **Yêu cầu cốt lõi `[APPROVED]`:**
  - Mở đầu góc nhìn top-down thể hiện tòa nhà và khu vực xung quanh; thành phố ánh sáng dịu; tòa nhà nổi bật ánh vàng champagne (nhấn sáng mái, đường viền kiến trúc, quầng sáng nhẹ quanh khu đất); camera từ từ nghiêng góc, hạ thấp và tiến gần; kết thúc ở góc nhìn chủ đạo kèm nhận diện **NIKO TOWER HOTEL**; có tùy chọn **Skip Intro**.
- **Phân nhịp trình diễn đề xuất `[PROPOSED — Chờ OD-06]`:**
  1. *Top-Down Arrival:* Mờ dần từ nền Obsidian vào `exterior-topdown-golden.webp`; nút **Skip Intro** xuất hiện rõ ràng.
  2. *Champagne Focus:* Làm nổi bật mái, đường viền và quầng sáng khu đất.
  3. *Descent & Tilt:* Chuyển động tiến gần và nghiêng góc (biên tập bằng **Remotion** hoặc **video/keyframe cố định**, tách biệt khỏi tương tác khám phá).
  4. *Hero Settle & Identity Reveal:* Khóa khung ở `exterior-hero-golden.webp` (`scale(1)`), hiện wordmark **NIKO TOWER HOTEL**, rồi chuyển mượt sang giao diện Hero.
- **Bố cục UI trong Opening `[PROPOSED]`:** Không hiển thị thanh điều hướng chính khi intro đang chạy; đặt nút **Skip Intro** dạng pill dễ bấm ở góc dưới phải (tôn trọng `safe-area-inset-bottom` trên mobile). Thanh tiến độ `1px` ở đáy màn hình là `[OPTIONAL / POST-MVP]`.

### 3.2. Home & Hero *(Ghi chú phạm vi)* `[PROPOSED]`
- *(Lưu ý: Thiết kế chi tiết **Hero Building + Booking Block** là nhiệm vụ nghiên cứu riêng ở giai đoạn thiết kế website; cấu trúc dưới đây chỉ là khung định hướng ban đầu giữ nguyên chờ nghiên cứu chuyên sâu.)*
- **Liên kết liền mạch với Opening:** Dùng chính `exterior-hero-golden.webp` ở tỷ lệ `scale(1)` không dịch chuyển nền so với frame cuối Opening.
- **Bố cục mặc định đề xuất:**
  - **Top Navigation Bar tối giản (`height: 72px`):**
    - Trái: Wordmark **NIKO TOWER HOTEL**.
    - Phải: 3 liên kết bám sát phạm vi MVP (`Floor Selector`, `Room Experience`, `Booking Demo`).
    - Nút `Replay Intro`: `[OPTIONAL / POST-MVP]` (không bắt buộc trong MVP cốt lõi).
  - **Hero Canvas (`100svh`):**
    - Nền toàn màn hình `exterior-hero-golden.webp` giữ tòa nhà trong Central Safe Zone (`35%–65%`).
    - Lớp gradient tối nhẹ phía dưới bên trái bảo vệ độ tương phản chữ.
  - **Khối Editorial góc dưới trái:**
    - Eyebrow, tiêu đề chính `NIKO TOWER HOTEL`, mô tả ngắn 1–2 dòng về concept khách sạn giả định.
    - CTA chính: dẫn thẳng vào **Floor Selector**.
    - CTA phụ (`Preview Suite`): `[OPTIONAL / POST-MVP]`.
  - Ghi chú concept disclaimer theo quyết định tại `OD-10`.

### 3.3. Floor Selector *(Trọng tâm MVP)* `[PROPOSED]`
- **Mục tiêu:** Đảm bảo tọa độ vùng chọn tầng luôn chính xác trên Desktop và thao tác thoải mái, không lỗi chạm trên Mobile — **không tạo hai hệ render phức tạp**.
- **Bố cục mặc định đề xuất:**
  - **Desktop (`>= 1024px` — Split `7/12` Visual + `5/12` Editorial Panel):**
    - *Cột Visual (`7/12`):* Khung tỷ lệ cố định `16:9` hiển thị `exterior-floor-selector.webp` không bị cắt mép, phủ lớp `<svg viewBox="0 0 1920 1080">` khớp 1:1. Hỗ trợ hover/click trực tiếp vùng tầng kèm dải sáng vàng champagne và đường dẫn `1px`.
    - *Cột Panel (`5/12`):* Danh sách tầng đồng bộ 2 chiều với SVG + thẻ thông tin tầng đang chọn (chỉ mục `floorNumber`, hạng Master Floor tương ứng trong 5 cá tính đã duyệt ở `OD-03`, mô tả ngắn, CTA vào **Room Experience**). *(Số tầng cụ thể `floorNumber` và bảng ánh xạ Derived Floors → Master Floors vẫn đang `[PENDING OWNER APPROVAL]`.)*
  - **Mobile & Tablet Portrait (`<= 1023px` portrait / `<= 767px`):**
    - Hiển thị khung ảnh tòa nhà giữ nguyên tỷ lệ `16:9` (không cắt sang `4:5` gây lệch tọa độ) với lớp SVG đóng vai trò **chỉ báo thị giác (visual highlight)** cho tầng đang chọn — **không phụ thuộc chạm trực tiếp lên các dải tầng mỏng trên ảnh**.
    - Ngay bên dưới ảnh là **bộ chọn tầng đồng bộ dành cho cảm ứng** (danh sách/thanh nút chọn tầng có chiều cao tối thiểu `44px`, chạm chính xác và dễ dùng một tay), kết nối thẳng tới thẻ thông tin tầng và CTA mở **Room Experience**.

### 3.4. Room Experience (Floor Overview + Shared Hotspots + Zone Detail) & Floor Material Switcher *(Trọng tâm MVP)* `[PROPOSED]`
- **Cấu trúc trải nghiệm 2 lớp (`OD-03 [APPROVED]`):**
  1. **Floor Overview (Mặc định khi vào tầng):** Hiển thị ảnh top-down/isometric cutaway (`master-{masterId}-overview.webp`) của 1 trong 5 Master Floors tương ứng với tầng vừa chọn (Master hay Derived đều giữ ngữ cảnh `floorNumber` riêng nhưng dùng chung bộ ảnh Master). Phủ lớp **Shared Hotspot System** (SVG/HTML/React hotspots) đánh dấu **Mandatory zones** (`Bedroom`, `Living Area`, `Bathroom`) và **Optional zones** phù hợp từng tầng (`Work & Dining`, `Walk-in Closet`, `Private Lounge`, `Balcony`).
  2. **Zone Detail View (Khi bấm vào 1 Hotspot):** Chuyển sang ảnh chi tiết khu vực (`master-{masterId}-zone-{zoneId}.webp`) kèm nút quay lại **Back to Floor Overview** luôn hiển thị rõ ràng, thông tin khu vực/suite và thanh **Floor Material Switcher** *(trên các khu vực hỗ trợ đổi vật liệu sàn)*.
- **Bố cục mặc định đề xuất `[PROPOSED]`:**
  - **Thanh ngữ cảnh phía trên:** Nút quay lại **Floor Selector** (hoặc **Back to Floor Overview** khi đang ở Zone Detail View), nhãn tầng đang chọn (`floorNumber`) & tên hạng Master Floor (`Superior` / `Deluxe` / `Executive` / `Premium Suite` / `Signature Suite`).
  - **Desktop (`>= 1024px` — Stage + Info Rail):**
    - *Cột trái (`8/12`):* Khung tỷ lệ `16:9` hiển thị Floor Overview (kèm hotspots) hoặc Zone Detail View; khi ở chế độ có đổi vật liệu sàn, **Floor Material Switcher Bar** đặt cố định ngay sát dưới đáy khung ảnh (không đè lên bề mặt sàn).
    - *Cột phải (`4/12`):* Editorial Info Rail gồm danh sách khu vực đồng bộ với hotspots, mô tả cá tính hạng phòng/khu vực đang xem và nút CTA mở **Booking Demo**.
  - **Mobile (`<= 767px`):**
    - Khung ảnh Floor Overview (kèm danh sách nút khu vực `>= 44px` đồng bộ ngay dưới ảnh để chạm chính xác) hoặc Zone Detail View (`16:10` neo `object-position: center bottom` hoặc `16:9` nguyên khung) → **Floor Material Switcher** dạng hàng swatch cuộn ngang ngay sát dưới ảnh → mô tả & nút mở **Booking Demo** theo luồng cuộn tự nhiên.
  - *(Chi tiết mặt bằng, kích thước, nội thất, danh sách optional zones từng tầng chờ `OD-04`; danh sách vật liệu sàn chờ `OD-05`.)*

### 3.5. Booking Demo (Simulated Booking) `[PROPOSED]`
- **Hình thức mặc định đề xuất:** Slide-over **Drawer** từ cạnh phải trên Desktop (`width: 480px`) và **Full-screen Sheet** (`100dvh`) trên Mobile.
- **Nội dung bám sát `MVP_SCOPE.md`:**
  1. Tiêu đề + nhãn nổi bật `Concept Demo` (làm rõ đây là đặt phòng mô phỏng, không có backend/thanh toán thật).
  2. Chọn hạng phòng (mặc định điền sẵn phòng người dùng đang xem), ngày nhận/trả phòng giả định, số khách giả định, và tóm tắt chi phí ước tính giả lập *(tùy quyết định hiển thị giá/tiền tệ tại `OD-08`)*.
  3. Khi xác nhận: hiển thị thẻ **đặt phòng mô phỏng thành công** kèm mã tham chiếu giả lập và ghi chú không phát sinh giao dịch thật.
- **Tiện ích bổ sung `[OPTIONAL / POST-MVP]` (chờ xác nhận tại `OD-08`):**
  - Hiển thị kèm thumbnail đúng vật liệu sàn người dùng vừa chọn và ghi nhận "vật liệu sàn ưa thích" trong tóm tắt mô phỏng.
  - Trường nhập tên hiển thị mô phỏng của khách.

---

## 4. Hạng mục trong tài liệu này cần chủ dự án phê duyệt

1. Phê duyệt định hướng nền **Dark Atmospheric Editorial** hay có bổ sung mảng sáng **Warm Alabaster** (`OD-07`).
2. Phê duyệt quy ước thư mục `public/media/`, tên file chuẩn và tối giản định dạng MVP (`WebP` + tùy chọn `MP4 H.264`).
3. Phê duyệt bố cục mặc định cho từng màn hình (Floor Selector split `7/12 + 5/12` + mobile selector đồng bộ; Room Experience với Material Switcher đặt dưới ảnh; Booking Demo dạng Drawer/Sheet).
4. Chốt các quyết định còn ở trạng thái `PENDING OWNER APPROVAL` trong [OPEN_DECISIONS.md](./OPEN_DECISIONS.md) (`OD-01`, `OD-04` đến `OD-12`) trước khi bắt đầu tạo ảnh AI hoặc lập trình giao diện. *(Lưu ý: `OD-02` — Website tiếng Anh duy nhất và `OD-03` — Master Floor Experience Blueprint đã `[APPROVED]`, riêng chi tiết số tầng, mặt bằng/kích thước và bộ ảnh cụ thể vẫn chờ phê duyệt.)*
