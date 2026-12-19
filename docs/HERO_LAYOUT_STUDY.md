# HERO LAYOUT STUDY — NIKO TOWER HOTEL (`[PROPOSED]`)

> **Trạng thái tài liệu:** Nghiên cứu & đề xuất phương án bố cục Hero (`Draft v1.0 — 2026-12-14`, toàn bộ phương án thiết kế trong tài liệu này ở trạng thái **`[PROPOSED]`**, chưa phải quyết định cuối cùng và cần chủ dự án phê duyệt trước khi triển khai code).  
> **Cơ sở tham chiếu:** [PRODUCT_BLUEPRINT.md](./PRODUCT_BLUEPRINT.md), [DESIGN_DIRECTION.md](./DESIGN_DIRECTION.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md), [MVP_SCOPE.md](./MVP_SCOPE.md), [OPEN_DECISIONS.md](./OPEN_DECISIONS.md), và hiện trạng triển khai `TASK-08H-EXT-FS` (`public/media/exterior-floor-selector.webp`, `src/components/BuildingExplorer.tsx`).  
> **Ngôn ngữ hiển thị (`OD-02 [APPROVED]`):** Toàn bộ nhãn UI trong các mô phỏng bố cục Hero dùng **tiếng Anh (English)**; tài liệu nghiên cứu nội bộ viết bằng **tiếng Việt**.  
> **Lưu ý quản trị bắt buộc (Fictional Concept Disclaimer):** Việc chia thân tháp trên ảnh ngoại thất thành **15 tầng nổi / 5 dải Master Floor (`Master 01`–`Master 05`)** là **cấu trúc giả lập của concept khách sạn NIKO TOWER HOTEL**, **không phải dữ liệu số tầng thực tế** hay mặt bằng thật của tòa nhà NIKO Tower. Số tầng hiển thị chính thức (`floorNumber`) và bảng ánh xạ Derived Floors vẫn đang chờ chủ dự án phê duyệt tại `OD-04`.

---

## 1. Yêu cầu sản phẩm & Bài toán thiết kế màn hình Hero

- **Yêu cầu cấp sản phẩm đã xác nhận:** Ngay khi khách mở website (sau Opening Cinematic hoặc khi bấm **Skip Intro**), **3 thành phần cốt lõi** phải cùng xuất hiện cân đối trên màn hình Hero đầu tiên:
  1. **Building Visual:** Phối cảnh ngoại thất ban đêm Golden Luxury (`public/media/exterior-floor-selector.webp`, `1600×900`, `295.1 KB`, `WebP q=88`).
  2. **Floor Selector:** Lớp SVG polygon 2 mặt đứng (`primary-facade` + `right-facade`) liên kết theo `floorId` đáp ứng 3 tiêu chí `[APPROVED]` (*Architectural Alignment*, *Perspective Continuity*, *Integrated Highlight*), kèm cột callout `MASTER 01..05` và bộ chọn tầng đồng bộ cho thiết bị cảm ứng (`>= 44×44px`).
  3. **Simulated Booking Block:** Khối đặt phòng mô phỏng tối giản tiếng Anh (`Check-in`, `Check-out`, `Guests`, `Room Category / Floor Preview`, nút CTA `Check Availability` kèm dấu hiệu nhận biết `Concept Demo` / `Simulated Booking`).
- **Ràng buộc kỹ thuật & thẩm mỹ bắt buộc:**
  - Tuyệt đối không che khuất kiến trúc tháp, mái pergola, khối đế hay vùng polygon/callout chọn tầng.
  - Giữ đúng định hướng **Hybrid Luxury** (*Immersive Cinematic* + *Luxury Editorial* + *Interactive Architectural*) trên nền tối Obsidian (`#090B10`) + Champagne Gold (`#C9A96E` / `#E8D2A6`).
  - Tuân thủ 6 quy tắc tối ưu tài nguyên `[APPROVED]` và hỗ trợ 4 mục tiêu tốc độ `[PROPOSED]` trong `MVP_SCOPE.md` Mục 5 (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`, `Initial Load <= 3s` trên mobile 4G mô phỏng).
  - Không làm lệch tọa độ giữa ảnh `1600×900` và `<svg viewBox="0 0 1600 900">`: giữ khóa tỷ lệ `16:9` (không cắt xén `object-fit: cover` làm trôi vùng polygon).

---

## 2. Phân tích vùng an toàn (Safe Zones) trên khung hình `1600×900`

Dữ liệu dưới đây được đo trực tiếp từ ảnh production [exterior-floor-selector.webp](../public/media/exterior-floor-selector.webp) (`1600×900`) và tọa độ SVG thực tế trong [buildingPrototype.ts](../src/data/buildingPrototype.ts):

### 2.1. Bảng tọa độ vùng cấm che & vùng trống khả dụng

| Phân vùng trên khung `1600×900` | Tọa độ pixel (`x`, `y`) | Tỷ lệ khung hình (`%W`, `%H`) | Độ sáng trung bình (`luma 0–255`) | Phân loại & Ghi chú bố cục |
| :--- | :--- | :--- | :---: | :--- |
| **Mái Pergola & Vườn cọ đỉnh tháp** | `x = 650..1060`, `y = 35..141` | `40.6%–66.3%` W, `3.9%–15.7%` H | `50.5` | **VÙNG CẤM CHE** — Điểm nhấn nhận diện Golden Luxury, cần khoảng thở bầu trời phía trên. |
| **Thân tháp & 5 dải SVG Polygon 2 mặt đứng** | Ngoại vi: `x = 656..1041`, `y = 141..624`<br>Polygons: `x = 708..1041`, `y = 141..624` | `41.0%–65.1%` W, `15.7%–69.3%` H | `80.1` | **VÙNG CẤM CHE TUYỆT ĐỐI** — Vùng tương tác chọn tầng 2 mặt đứng (`primary-facade` `708..859`, `right-facade` `859..1041`). |
| **Khối đế 3 tầng xanh & Sảnh đón mặt phố** | `x = 645..1065`, `y = 624..865` | `40.3%–66.6%` W, `69.3%–96.1%` H | `78.2` | **VÙNG CẤM CHE** — Sảnh đón phát sáng kéo xuống tới `y ≈ 865`; thanh dock đặt *bên trong* đáy ảnh sẽ cắt ngang khối đế/sảnh. |
| **Vùng Callout `MASTER 01..05` bên phải** | `x = 1047..1280` *(đuôi chữ tới `~1310`)*, `y = 190..600` | `65.4%–80.0%` W, `21.1%–66.7%` H | `55.8` | **VÙNG CẤM CHE** — Leader lines bắt đầu tại `x = 1047`, nhãn đặt tại `x = 1115`; cần nền trời đêm sạch để giữ tương phản chữ. |
| **Vùng an toàn bên trái — Nền trời đêm trên** | `x = 0..640`, `y = 0..420` | `0%–40.0%` W, `0%–46.7%` H | **`33.8`** | **VÙNG AN TOÀN ƯU TIÊN #1** — Bầu trời đêm sâu gần màu Obsidian, độ nhiễu cực thấp; lý tưởng cho Wordmark, tiêu đề Editorial và khoảng thở. |
| **Vùng an toàn bên trái — Nền đô thị tối dưới** | `x = 0..640`, `y = 420..900` | `0%–40.0%` W, `46.7%–100%` H | `44.3–53.9` | **VÙNG AN TOÀN ƯU TIÊN #2** — Cách thân tháp tối thiểu `16px–68px`; lý tưởng đặt **Booking Block** dạng Frosted Obsidian + scrim tối dịu bên trái. |
| **Biên trời phải ngoài cùng** | `x = 1310..1600`, `y = 0..460` | `81.9%–100%` W, `0%–51.1%` H | `50.6` | **VÙNG PHỤ HẸP (`290px`)** — Chỉ phù hợp nhãn phụ / trạng thái gọn, **không nên đặt form Booking** vì sẽ ép sát vào callout `x = 1280` trên màn `1024px–1280px`. |
| **Dải đáy bên trong ảnh (`y = 780..900`)** | `x = 0..1600`, `y = 780..900` | `100%` W, `86.7%–100%` H | `46.5` | **XUNG ĐỘT Ở TRUNG TÂM (`x = 645..1065`)** — Chỉ an toàn nếu Booking Bar đặt **ngoài khung ảnh `16:9`** (dock bên dưới) hoặc giới hạn hoàn toàn trong dải trái `x = 0..640`. |

### 2.2. Sơ đồ trực quan Safe Zone trên khung `1600×900`

```text
x:   0              640  656        859       1041   1280      1600
   +-----------------+---+-----------+----------+------+----------+  y = 0
   |  SAFE ZONE #1   |   |  ROOFTOP CROWN/PALMS |      | FAR-RIGHT|
   |  Dark Sky       |   |  (NO-COVER y=35..141)|      | MARGIN   |  y = 141
   |  (luma 33.8)    |   +-----------+----------+------+ (290px)  |
   |  Editorial /    |   | PRIMARY   | RIGHT    | CALL |          |
   |  Brand Title    |   | FACADE    | FACADE   | OUTS |          |
   +-----------------+   | (Curved)  | (Linear) | M05  |          |  y = 420
   |  SAFE ZONE #2   |   | 5 Master  | Linked   |  ..  |          |
   |  Urban Dark     |   | Floor     | floorId  | M01  |          |
   |  (luma 44-54)   |   | Polygons  | Polygons |      |          |
   |  Booking Block  |   +-----------+----------+------+          |  y = 624
   |  (x <= 616)     |   | GREEN PODIUM & PLAZA (NO-COVER -> 865) |
   +-----------------+---+----------------------------------------+  y = 900
```

**Kết luận hình học cốt lõi:** Ảnh `exterior-floor-selector.webp` có cấu trúc bất đối xứng cực kỳ thuận lợi — gần **40% bề rộng bên trái (`x = 0..640`)** là khoảng tối thoáng sạch, còn toàn bộ tổ hợp **Tòa tháp + Polygon 2 mặt đứng + Callout `MASTER 01..05`** tập trung trong khối **`x = 650..1280` (`40.6%–80.0%`)**.

---

## 3. Đề xuất 3 phương án bố cục Hero `[PROPOSED]`

Tất cả các phương án dưới đây đều ở trạng thái **`[PROPOSED]`**, sử dụng ngôn ngữ UI **tiếng Anh (`OD-02`)**, giữ nguyên ảnh `public/media/exterior-floor-selector.webp` và lớp SVG 2 mặt đứng của `TASK-08H-EXT-FS`, và kích hoạt **Simulated Booking** (không backend).

---

### Phương án A `[PROPOSED]` *(Khuyến nghị — Recommended)*: **Asymmetric Architectural Canvas (Left Editorial + Compact Booking Overlay trong Safe Zone `x = 0..640`)**

#### Ý tưởng & phân cấp thị giác
- Khai thác trực tiếp khoảng trống tự nhiên `x = 0..640` bên trái khung `16:9` để hợp nhất **Editorial Identity + Synchronized Floor Quick-Strip + Compact Simulated Booking Block** vào một **Left Architectural Rail** nổi mượt trên lớp gradient scrim trái (`linear-gradient(90deg, rgba(9,11,16,0.90) 0%, rgba(9,11,16,0.58) 32%, rgba(9,11,16,0) 44%)`).
- **Tỷ lệ diện tích trên Desktop (`1440×900`):**
  - **Building Visual + SVG Floor Selector:** Khung `16:9` mở tối đa tới `100%` container (`1408px × 792px` hoặc `100vw` max `1440px`), trong đó tòa tháp + callout chiếm trọn vùng trung tâm–phải (`x = 650..1310`) hoàn toàn thông thoáng.
  - **Left Rail (Editorial + Floor Quick-Select + Booking Block):** Chiếm `~33%–36%` chiều rộng (`~460px–500px`, kết thúc trước `x = 600` trên hệ tọa độ `1600`, luôn giữ khoảng đệm an toàn `>= 56px` tới mép trái thân tháp `x = 656`).
- **Cấu trúc Booking Block tối giản (tiếng Anh, chế độ Simulated Booking):**
  - Bề mặt Frosted Obsidian (`rgba(17, 21, 30, 0.82)`, `backdrop-filter: blur(12px)`, viền hairline `rgba(201, 169, 110, 0.34)`).
  - Hàng 1 (2 cột): `Check-in` | `Check-out` (input gọn `min-height: 44px`).
  - Hàng 2 (2 cột): `Guests` (`2 Adults`) | `Selected Suite` (tự động đồng bộ theo tầng đang chọn trên Floor Selector, mặc định `Master 01 · Superior`).
  - Hàng 3: Nút CTA chính Champagne Gold **`Check Availability`** (`min-height: 48px`, `width: 100%`) + dòng nhãn tinh tế `Concept Demo · Simulated availability only` (liên hệ `OD-08`, `OD-10`).
- **Cơ chế đồng bộ Floor Selector trên mọi thiết bị:**
  - *Desktop (`hover: hover`):* Hover/click trực tiếp lên polygon 2 mặt đứng trên tòa nhà **hoặc** dải chip tầng đồng bộ (`M05`..`M01`, nằm ngay trên đầu Booking Block hoặc mép trái) → tự động cập nhật `Selected Suite` trong Booking Block; click vào tầng khả dụng kích hoạt zoom định hướng sang `FloorOverviewExplorer`.
  - *Tablet Landscape (`1024px–1279px`, cảm ứng `hover: none` / `pointer: coarse`):* Dải nút chọn tầng đồng bộ (`>= 44×44px`) trong Left Rail là điều khiển chạm chính, không phụ thuộc hover; nếu chiều cao viewport nhỏ (`<= 760px`), Booking Block tự thu gọn thành 2 hàng gọn hoặc chuyển xuống Dock ngay dưới stage `16:9` để không bao giờ tràn khỏi khung ảnh.

```text
DESKTOP 1440×900 — PHƯƠNG ÁN A (RECOMMENDED) [PROPOSED]
+---------------------------------------------------------------------------+
| [Top Minimal Nav: NIKO TOWER HOTEL          Floors · Rooms · Booking Demo]|
+---------------------------------------------------------------------------+
|  +---------------------------+                                            |
|  | NIKO TOWER HOTEL          |           [Pergola Crown]                  |
|  | Architectural Concept     |          +-------+-------+                 |
|  |                           |          | M05   |       |---> MASTER 05   |
|  | [Floor Quick-Select Bar]  |          | M04   | 2-Face|---> MASTER 04   |
|  | [M05][M04][M03][M02][M01*]|          | M03   | SVG   |---> MASTER 03   |
|  |                           |          | M02   | Bands |---> MASTER 02   |
|  | +-----------------------+ |          | M01*  | Glow  |---> MASTER 01*  |
|  | | Check-in  | Check-out | |          +-------+-------+                 |
|  | | Guests    | Master 01 | |          [Green Podium & Plaza]            |
|  | | [ Check Availability ]| |                                            |
|  | | Simulated Concept Demo| |                                            |
|  | +-----------------------+ |                                            |
|  +---------------------------+                                            |
|  <--- Safe Zone x=0..600 ---> <--- Tower + Callouts x=650..1310 (100% free)
+---------------------------------------------------------------------------+
```

---

### Phương án B `[PROPOSED]`: **Cinematic Top Stage (`16:9`) + Docked Bottom Horizontal Booking Bar**

#### Ý tưởng & phân cấp thị giác
- Bố cục 3 dải ngang cổ điển của website khách sạn hạng sang: Header tối giản phía trên → Building Visual + Floor Selector toàn bộ vùng giữa → **Horizontal Booking Bar** cố định nằm **bên dưới khung ảnh `16:9`** (tuyệt đối không đặt đè lên đáy ảnh để tránh che khối đế `y = 624..865`).
- **Tỷ lệ diện tích trên Desktop (`1440×900`):**
  - *Top Header:* `56px` (`~6%` chiều cao).
  - *Middle Building Stage (`16:9` + Floor Selector):* Chiều cao còn lại `~720px` (rộng `1280px` theo tỷ lệ `16:9`), kèm nhãn Editorial nhỏ ở góc trên trái `x = 0..560, y = 40..240` và cột chọn tầng đồng bộ dạng mini-rail ở góc trái dưới hoặc bên phải ngoài vùng callout.
  - *Bottom Docked Booking Bar:* `84px` (`~9%` chiều cao), trải ngang 1 hàng duy nhất: `Check-in` | `Check-out` | `Guests` | `Suite / Floor (Master 01 · Superior)` | CTA **`Check Availability`**.
- **Đánh giá:**
  - *Điểm mạnh:* Bố cục cực kỳ quen thuộc với người dùng hospitality; không có form nào chồng lên nền ảnh; chiều cao Booking Bar cố định `84px` giúp kiểm soát `CLS` dễ dàng.
  - *Điểm yếu:* Trên màn hình chiều cao thấp (`1366×768`, `1280×720`, Tablet Landscape `1024×768`), trừ đi `56px` Header + `84px` Booking Bar + padding khiến chiều cao stage chỉ còn `~560px–590px` → khung `16:9` bị co bề ngang xuống `~1000px`, để dư dải đen hai bên, đồng thời làm các dải polygon 2 mặt đứng và chữ callout bị thu nhỏ so với Phương án A.

---

### Phương án C `[PROPOSED]`: **Balanced 2-Column Editorial Split (`65%` Building Stage + `35%` Unified Right Control Panel)**

#### Ý tưởng & phân cấp thị giác
- Mở rộng trực tiếp bố cục 2 cột hiện có của [BuildingExplorer.tsx](../src/components/BuildingExplorer.tsx) (`grid-template-columns: minmax(0, 1.85fr) minmax(320px, 1fr)`):
  - **Cột trái (`~65%` chiều rộng):** Khung `16:9` sạch tuyệt đối 100% không có bất kỳ overlay form/chữ nào — chỉ chứa `exterior-floor-selector.webp`, 5 dải polygon 2 mặt đứng và callout `MASTER 01..05`.
  - **Cột phải (`~35%` chiều rộng):** Khối điều khiển hợp nhất xếp dọc gồm 2 mô-đun:
    1. *Nửa trên:* **Compact Floor Selector List** (5 nút gọn, mỗi nút `min-height: 44px`, hiển thị trạng thái `Available` / `Coming Later`).
    2. *Nửa dưới:* **Simulated Booking Block** (lưới 2×2 inputs gọn + CTA **`Check Availability`**).
- **Đánh giá:**
  - *Điểm mạnh:* Rất ít rủi ro về tương phản chữ hay đè ảnh; thân thiện cao với cảm ứng trên Tablet Landscape (`1024px+`) vì Floor Selector và Booking Block nằm tách biệt hoàn toàn ngoài ảnh; tái sử dụng nhanh cấu trúc grid hiện tại của `BuildingExplorer`.
  - *Điểm yếu:* Khung tòa nhà bị thu hẹp xuống chỉ còn `~65%` chiều ngang viewport (trên `1440px` ảnh rộng `~880px`, trên `1024px` ảnh chỉ rộng `~610px × 343px`), khiến **tòa tháp mất tính áp đảo điện ảnh (Immersive Cinematic)**, chữ callout `MASTER 01..05` bên trong SVG bị co nhỏ khó đọc trên màn `1024px–1280px`, và cột phải dễ vượt chiều cao `100svh` khi gộp cả 5 nút tầng lẫn form Booking.

---

## 4. Bảng so sánh 3 phương án `[PROPOSED]`

| Tiêu chí đánh giá | Phương án A *(Khuyến nghị)*<br>Asymmetric Canvas + Left Rail | Phương án B<br>Top Stage + Bottom Booking Bar | Phương án C<br>2-Column Split (Stage + Unified Right Panel) |
| :--- | :--- | :--- | :--- |
| **Kích thước hiển thị Building Visual (`1440×900`)** | **Lớn nhất (`~1400×788px`)** — giữ trọn khí chất điện ảnh Hybrid Luxury | Trung bình–Lớn (`~1240×698px`), giảm mạnh khi chiều cao màn `<= 768px` | Nhỏ nhất (`~880×495px`), tạo cảm giác dashboard hơn editorial |
| **An toàn đối với thân tháp (`x=708..1041`) & Callout (`x=1047..1280`)** | **100% không che** — tận dụng đúng Safe Zone trái `x=0..640` | **100% không che** — Booking Bar nằm ngoài đáy ảnh `16:9` | **100% không che** — mọi UI nằm ngoài cột ảnh |
| **Độ rõ của SVG Polygon 2 mặt đứng & Callout** | **Cao nhất** trên Desktop & Laptop nhờ stage rộng nhất | Khá tốt ở `1440×900`, nhỏ lại ở `1280×720` / `1024×768` | Trung bình — callout SVG bị co nhỏ rõ rệt ở `1024px–1280px` |
| **Tính liền mạch với Opening Cinematic (`scale(1)`)** | **Xuất sắc** — frame cuối Opening khóa nguyên `scale(1)` thành nền Hero, Left Rail fade-in êm | Tốt nhưng phải co chiều cao khung ảnh để nhường chỗ cho Bottom Bar (dễ gãy nhịp `scale(1)`) | Thấp — phải thu ảnh từ full-viewport về `65%` cột trái khi kết thúc Opening |
| **Khả năng hiển thị đủ 3 khối trong 1 viewport (`100svh`)** | **Rất tốt** trên `1440×900` & `1280×800`; tự co gọn ở `1024×768` | Rất tốt ở `1440×900`, hơi chật theo chiều dọc ở `<= 768px` | Dễ bị tràn dọc ở cột phải nếu gộp 5 nút tầng + form Booking |
| **Thân thiện Tablet Landscape (`1024px+` cảm ứng)** | **Tốt** khi đi kèm Floor Quick-Select (`>= 44×44px`) trong Left Rail + không phụ thuộc hover | Tốt (Bottom Bar chạm thoải mái), cần thêm thanh chọn tầng cảm ứng gọn | **Rất tốt** (nút lớn tách ngoài ảnh), nhưng ảnh tòa nhà khá nhỏ |
| **Tác động tới `LCP` & `CLS`** | **Tối ưu nhất:** Ảnh `16:9` là LCP lớn nhất, Left Rail định vị tuyệt đối trong khung khóa `aspect-ratio` → `CLS ≈ 0` | Tốt (`CLS ≈ 0` nếu khóa chiều cao bar `84px`), diện tích ảnh LCP nhỏ hơn nhẹ | Tốt (`CLS ≈ 0`), nhưng tăng mật độ DOM cột phải ở màn hình đầu |

---

## 5. Đặc tả hành vi Responsive trên 4 nhóm Viewport (theo Phương án A khuyến nghị `[PROPOSED]`)

| Nhóm Viewport | Khung tham chiếu | Bố cục Building Visual + Floor Selector | Bố cục Booking Block (Simulated) | Đảm bảo Touch Target & Không phụ thuộc Hover |
| :--- | :--- | :--- | :--- | :--- |
| **1. Desktop** (`>= 1280px`) | `1440×900` | Stage `16:9` rộng tối đa (`max-width: 1440px`), khóa `aspect-ratio: 16/9`; SVG 2 mặt đứng tương tác trực tiếp + callout phải `x=1047..1280`; dải Floor Quick-Select đồng bộ trong Left Rail (`x <= 600`). | Đặt trong Left Safe Zone (`width: 380px–420px`, dưới khối tiêu đề Editorial), gồm 2 hàng input (`Check-in / Check-out`, `Guests / Selected Suite`) + CTA `Check Availability` + nhãn `Concept Demo`. | Mọi nút `>= 44×48px`; hỗ trợ đầy đủ phím `Tab`, `Enter`/`Space`, `ArrowUp`/`ArrowDown`. |
| **2. Laptop & Tablet Landscape** (`1024px – 1279px`) | `1280×800`, `1024×768` | Stage `16:9` giữ nguyên khóa tỷ lệ (không crop). Khi `@media (hover: none), (pointer: coarse)`: tắt parallax chuột, giữ `Master 01` sáng rõ ở trạng thái nghỉ và dùng **Floor Quick-Select** (`>= 44×44px`) làm thao tác chọn chính đồng bộ với SVG highlight. | Ở `1280×800`: giữ trong Left Safe Zone ở mật độ nén gọn (`width: 330px–360px`). Ở viewport thấp (`max-height: 760px`, gồm `1024×768` cảm ứng): tự động chuyển Booking Block xuống **Docked Horizontal Bar (`76px`)** ngay dưới khung `16:9` để không vượt chiều cao ảnh và giữ nguyên toàn bộ vùng chạm `>= 44px`. | **Tuyệt đối không phụ thuộc hover** trên Tablet Landscape (`@media (hover: none), (pointer: coarse)`); mọi nút tầng và input `>= 44×44px`. |
| **3. Tablet Portrait** (`768px – 1023px`) | `834×1194`, `768×1024` | Xếp dọc sạch: Top Bar (`52px`) → Stage `16:9` toàn chiều ngang (`768×432px`, không đè UI lên ảnh; SVG đóng vai trò visual highlight đồng bộ) → **Floor Selector dạng hàng ngang 5 mục (`min-height: 48px`)** ngay dưới ảnh. | Đặt ngay bên dưới Floor Selector dạng card 2 cột (`Check-in / Check-out`, `Guests / Selected Suite`) + nút CTA `Check Availability` toàn chiều ngang (`min-height: 48px`), tổng chiều cao `~820px` vẫn hiển thị trọn vẹn trên màn đầu `1024px–1194px`. | Không phụ thuộc chạm polygon mảnh trên ảnh; toàn bộ nút chọn tầng và form đạt `>= 48px`. |
| **4. Mobile** (`<= 767px`) | `375×812`, `390×844` | Xếp dọc tối ưu 1 màn hình đầu (`~600px < 812px`): Top Bar gọn (`48px`) → Stage `16:9` nguyên khung (`375×211px`, không crop, giữ rõ toàn bộ tháp + ánh sáng Master 01) → **Horizontal Floor Pill Strip** cuộn ngang (`min-height: 44px` mỗi pill, kèm nút hành động nhanh mở tầng đang chọn). | **Compact Booking Summary Card (Collapsed-First Above-the-Fold, `~175px`):** Hiển thị ngay trong viewport đầu tiên với 1 thanh tóm tắt chạm được (`Dates · 2 Guests · Master 01 Superior`, chạm để chỉnh trong Full-Screen Booking Sheet `100dvh`) + nút CTA Champagne Gold **`Check Availability`** (`min-height: 48px`, full width) + dòng `Simulated Concept Demo`. | Mọi pill chọn tầng, ô tóm tắt Booking và CTA đều `>= 44×48px`; không ép chạm lên SVG; tôn trọng `env(safe-area-inset-bottom)`. |

---

## 6. Đánh giá tác động tới Hiệu năng (`[PROPOSED]` Targets & 6 Quy tắc `[APPROVED]`)

| Chỉ số / Quy tắc | Mục tiêu | Cách bố cục Hero (Phương án A khuyến nghị) bảo vệ hiệu năng |
| :--- | :--- | :--- |
| **`LCP <= 2.5s`** `[PROPOSED]` | Ưu tiên khung ảnh ngoại thất đầu tiên | `public/media/exterior-floor-selector.webp` (`295.1 KB`, `q=88`) đã có `<link rel="preload" as="image" fetchpriority="high">` trong `index.html` và `fetchPriority="high"` trên `<img>`. Phương án A giữ ảnh này là phần tử hình ảnh lớn nhất ngay above-the-fold, không bị ẩn sau spinner hay JS hydrate nặng. |
| **`CLS <= 0.1`** `[PROPOSED]` | Không nhảy bố cục khi ảnh/font tải xong | Khung Building Stage khóa cứng `aspect-ratio: 16 / 9` với thuộc tính `width="1600" height="900"`; Booking Block đặt trong vùng neo cố định (overlay trên Desktop có `min-height` khóa sẵn; khối xếp dọc trên Mobile có chiều cao xác định trước); font dùng `font-display: swap` và metric fallback gần khớp (liên hệ `OD-12`). |
| **`INP <= 200ms`** `[PROPOSED]` | Phản hồi thao tác tức thì | SVG Floor Selector là inline DOM sẵn sàng ngay frame đầu (Quy tắc #5); trạng thái đồng bộ giữa Polygon ↔ Floor Quick-Select ↔ `Selected Suite` trong Booking Block dùng React state nhẹ, chỉ animate `transform` và `opacity` bằng CSS (Quy tắc #6). |
| **`Initial Load <= 3s`** *(Mobile 4G mô phỏng)* `[PROPOSED]` | Tải gọn màn hình đầu tiên | Màn hình Hero chỉ nạp 1 ảnh duy nhất (`exterior-floor-selector.webp`, `295.1 KB`) + bundle JS/CSS hiện tại (`~81 KB gzip`). Tuyệt đối **không** nạp `master-01-overview.webp` hay 3 ảnh Room Detail cho tới khi người dùng chọn tầng (tuân thủ nghiêm Quy tắc #2 & #3). Booking Sheet/Drawer chi tiết có thể lazy-mount khi người dùng bấm mở. |
| **Opening Cinematic không chặn UI** *(Quy tắc #4 `[APPROVED]`)* | Skip Intro + fallback tức thì | Vì Phương án A giữ nguyên khung `16:9` ở `scale(1)` trùng khít frame kết Opening Cinematic, nút **Skip Intro** hoặc chế độ `prefers-reduced-motion` có thể crossfade `<= 150ms–300ms` thẳng vào Hero mà không gây dịch chuyển hình học tòa tháp. |

---

## 7. Các điểm cần chủ dự án phê duyệt trước khi triển khai code Hero

1. **Chọn phương án bố cục Hero chính thức:** Xác nhận chọn **Phương án A (Khuyến nghị — Asymmetric Canvas + Left Editorial & Booking Rail)** hay ưu tiên **Phương án B** (Bottom Booking Bar) / **Phương án C** (2-Column Split)? *(Liên hệ `OD-11`.)*
2. **Chốt danh sách trường & hành vi của Simulated Booking Block (`OD-08`):**
   - Xác nhận 4 trường tối giản trên Hero Booking Block: `Check-in`, `Check-out`, `Guests`, `Selected Suite / Floor Preview` + CTA `Check Availability`?
   - Khi bấm `Check Availability`: mở **Slide-over Booking Drawer** (Desktop) / **Full-screen Sheet** (Mobile) hiển thị ước tính giá giả lập hay hiển thị xác nhận mô phỏng ngay? Có hiển thị giá giả định / đơn vị tiền tệ (`USD`) và ghi nhận vật liệu sàn ưa thích không?
3. **Chốt chính xác vị trí & câu chữ Concept Disclaimer (`OD-10`):** Xác nhận đặt dòng ngắn `Fictional hotel concept · Simulated booking demo` ngay chân Booking Block (và footer nhỏ) hay ở vị trí khác.
4. **Chốt ưu tiên nghiệm thu Mobile & Tablet Landscape (`OD-09`):** Xác nhận cơ chế thu gọn Booking Block trên Mobile `375px` (*Collapsed-First Summary Card + CTA `Check Availability` nằm gọn trong màn hình đầu*) và quy tắc tự động chuyển Booking Block xuống thanh dock dưới ảnh trên Tablet Landscape màn thấp (`1024×768`).
5. **Chốt bảng màu, font chữ & phương thức tải font (`OD-07`, `OD-12`):** Xác nhận giữ nền tối **Dark Atmospheric Editorial** (Frosted Obsidian + Champagne Gold) cho Booking Block trên Hero và phương thức self-host `.woff2` (hoặc CDN) để khóa `CLS` và `LCP`.
6. **Ghi nhận nguyên tắc quản trị tầng (`OD-04`):** Xác nhận giữ nhãn tầng hiển thị ở mức 5 Master Floor identities (`Master 01 — Superior` đến `Master 05 — Signature Suite`) cho tới khi chủ dự án duyệt bảng `floorNumber` và ánh xạ Derived Floors chính thức.
