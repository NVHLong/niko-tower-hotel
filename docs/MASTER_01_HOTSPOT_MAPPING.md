# MASTER 01 — SVG HOTSPOT MAPPING SPECIFICATION (VERSION B)

> **Dự án:** NIKO TOWER HOTEL  
> **Nhiệm vụ:** Task 08C-2.7 — Master 01 Geometry Lock & SVG Hotspot Mapping  
> **Ngày lập:** 2026-12-13  
> **Ảnh nền hiệu chỉnh:** [MASTER_01_SUPERIOR_VB.webp](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_VB.webp) (`1600 × 900`, `16:9`, không chỉnh sửa)  
> **File SVG Overlay độc lập:** [MASTER_01_SUPERIOR_HOTSPOTS.svg](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_HOTSPOTS.svg)  
> **File SVG Preview kiểm tra trực quan:** [MASTER_01_SUPERIOR_HOTSPOT_PREVIEW.svg](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_HOTSPOT_PREVIEW.svg)  
> **Tài liệu hình học liên quan:** [MASTER_01_GEOMETRY_LOCK.md](./MASTER_01_GEOMETRY_LOCK.md)

---

## 1. Phương pháp đo đạc & Chuẩn hóa tọa độ

1. **Hủy bỏ hoàn toàn tọa độ baseline cũ (`v2.0` trong `MASTER_01_SUPERIOR_LAYOUT.md`):** Toàn bộ tọa độ dưới đây được đo mới trực tiếp trên ảnh **Version B (`1600 × 900`)** theo đúng nguyên tắc *Post-Generation Calibration*, tuyệt đối không tái sử dụng tọa độ giả định cũ.
2. **Hệ tọa độ gốc SVG (`viewBox`):**
   - `viewBox="0 0 1600 900"` khớp chính xác **1:1** với độ phân giải thực của `MASTER_01_SUPERIOR_VB.webp` (`1600 × 900`, tỷ lệ `16:9`).
   - Khi tích hợp React sau này, khung ảnh `16:9` giữ `preserveAspectRatio="xMidYMid meet"` (không crop) để đảm bảo SVG overlay khớp tuyệt đối trên mọi màn hình Desktop, Tablet và Mobile.
3. **Công thức chuẩn hóa sang hệ tọa độ tương đối `0–100%`:**
   - $x_{\%} = \frac{x_{\text{px}}}{1600} \times 100$
   - $y_{\%} = \frac{y_{\text{px}}}{900} \times 100$
   - *(Mọi giá trị phần trăm làm tròn 2 chữ số thập phân để dễ chuyển đổi trực tiếp sang `viewBox="0 0 100 100"` hoặc CSS positioning cho pin/tooltip nếu cần.)*
4. **Quy tắc bám mặt sàn (Floor-Hugging Rules):**
   - Các polygon bám theo **bề mặt sàn nhìn thấy được** của từng khu vực (sàn gỗ sồi ấm cho `bedroom`, `living-area`, `entrance-foyer`; sàn đá travertine cho `bathroom`), không dùng hình chữ nhật bao thô, không leo lên tường đứng, không tràn ra ngoài footprint và không cố vẽ phần sàn bị tường che khuất.
   - Giữa các khu vực mở liền kề (`entrance-foyer` ↔ `living-area` ↔ `bedroom`) chừa khe hở hình học gọn (`~8–14 px`) để loại bỏ tuyệt đối mọi rủi ro chồng lấn vùng chạm.

---

## 2. Bảng tọa độ chi tiết 3 Hotspot bắt buộc & Vùng tham chiếu

### 2.1. Tổng quan tọa độ & Anchor Points

| ID duy nhất | Tên khu vực (`OD-02`: EN) | Loại | Số đỉnh | Diện tích (`px²`) | Anchor Point (`px` trên `1600×900`) | Anchor chuẩn hóa (`0–100%`) | Trạng thái xác định ranh giới |
| :--- | :--- | :---: | :-: | :-: | :---: | :---: | :--- |
| `bedroom` | **Bedroom** | `mandatory` (Interactive) | 11 | `37,436` | `(974, 386)` | `(60.88%, 42.89%)` | `confirmed-with-right-bay-step-note` *(bao gồm sàn gỗ kéo vào góc kính vát; cần Owner xác nhận GEO-01)* |
| `living-area` | **Living Area** | `mandatory` (Interactive) | 4 | `23,710` | `(754, 492)` | `(47.13%, 54.67%)` | `confirmed-open-floor` |
| `bathroom` | **Bathroom** | `mandatory` (Interactive) | 5 | `17,568` | `(918, 644)` | `(57.38%, 71.56%)` | `confirmed-interior-floor` |
| `entrance-foyer` | **Entrance Foyer** | `reference` (**Non-Interactive**) | 6 | `18,342` | `(626, 604)` | `(39.13%, 67.11%)` | `confirmed-visible-floor` *(lớp tham chiếu riêng, `pointer-events="none"`)* |

---

### 2.2. Tọa độ Polygon & Phạm vi chi tiết từng khu vực

#### 1) Hotspot `bedroom` *(Mandatory — Interactive)*
- **Tên khu vực:** `Bedroom`
- **Anchor point:** `(974, 386)` — chuẩn hóa **`(60.88%, 42.89%)`** *(nằm hoàn toàn bên trong đa giác, trên khoảng thoáng cuối giường hướng nhìn ra kính góc)*
- **Phạm vi polygon:** Bao phủ vùng sàn gỗ khu ngủ ở phía cuối sau–phải (`far/rear-right`), gồm chân giường King, hai bên tab đầu giường và khoảng sàn gỗ nhìn thấy được chạy sát chân hệ kính vát 2 mảng phẳng, né sạch tường vách buồng tắm và vách kính phòng tắm.
- **Trạng thái xác định ranh giới:** `confirmed-with-right-bay-step-note` *(ranh giới nhìn thấy được đã xác định rõ; chờ Owner xác nhận có giữ phần sàn nhô góc kính theo `GEO-01` hay không)*.
- **Polygon (`viewBox="0 0 1600 900"`):**
  ```text
  776,386 954,286 1008,296 1196,412 1206,454 1136,496 1126,454 1086,426 1084,406 1028,376 912,456
  ```
- **Polygon chuẩn hóa (`0–100%`):**
  ```text
  48.50,42.89 59.62,31.78 63.00,32.89 74.75,45.78 75.38,50.44 71.00,55.11 70.38,50.44 67.88,47.33 67.75,45.11 64.25,41.78 57.00,50.67
  ```

#### 2) Hotspot `living-area` *(Mandatory — Interactive)*
- **Tên khu vực:** `Living Area`
- **Anchor point:** `(754, 492)` — chuẩn hóa **`(47.13%, 54.67%)`** *(nằm trên mặt sàn gỗ thoáng giữa bàn trà tròn và sofa bouclé)*
- **Phạm vi polygon:** Bao phủ vùng sàn gỗ mở trung tâm giữa `Entrance Foyer`, tường ngăn `Bathroom` (dừng sát mép sàn, không leo lên vách tường trắng) và đường chuyển tiếp tự nhiên sang `Bedroom`, gồm khu vực sofa, bàn trà tròn và lối đi trước kệ console gỗ.
- **Trạng thái xác định ranh giới:** `confirmed-open-floor`.
- **Polygon (`viewBox="0 0 1600 900"`):**
  ```text
  620,506 764,402 898,472 736,576
  ```
- **Polygon chuẩn hóa (`0–100%`):**
  ```text
  38.75,56.22 47.75,44.67 56.13,52.44 46.00,64.00
  ```

#### 3) Hotspot `bathroom` *(Mandatory — Interactive)*
- **Tên khu vực:** `Bathroom`
- **Anchor point:** `(918, 644)` — chuẩn hóa **`(57.38%, 71.56%)`** *(nằm giữa dải sàn đá travertine trước vanity/toilet)*
- **Phạm vi polygon:** Bám sát dải mặt sàn đá travertine nhìn thấy được bên trong phòng tắm tiền cảnh phải, kéo dài từ ngưỡng cửa phòng tắm trắng chạy dọc dưới bệ rửa mặt nổi, bồn cầu treo tường vào đến mặt sàn bên trong buồng tắm mưa vách kính (không leo lên tường ốp đá hay thành tường cắt thấp phía ngoài).
- **Trạng thái xác định ranh giới:** `confirmed-interior-floor` *(lưu ý kích thước vùng hẹp theo chiều dọc do vách cutaway phía trước che một phần sàn gần chân tường — xem `GEO-03` trong `MASTER_01_GEOMETRY_LOCK.md`)*.
- **Polygon (`viewBox="0 0 1600 900"`):**
  ```text
  758,712 802,740 1088,564 1026,536 786,690
  ```
- **Polygon chuẩn hóa (`0–100%`):**
  ```text
  47.38,79.11 50.13,82.22 68.00,62.67 64.13,59.56 49.13,76.67
  ```

#### 4) Vùng tham chiếu `entrance-foyer` *(Non-Interactive Reference Only)*
- **Tên khu vực:** `Entrance Foyer` *(không phải hotspot tương tác trong MVP; đặt riêng trong `<g id="reference-zones" pointer-events="none">`)*
- **Anchor point tham chiếu:** `(626, 604)` — chuẩn hóa **`(39.13%, 67.11%)`**
- **Phạm vi polygon:** Mặt sàn gỗ khu đệm đầu phòng ngay trong cửa chính, phía trước tủ áo âm tường và dừng sát bên trái vách ngăn/cửa phòng tắm.
- **Trạng thái xác định ranh giới:** `confirmed-visible-floor`.
- **Polygon (`viewBox="0 0 1600 900"`):**
  ```text
  554,622 694,698 698,620 726,584 612,514 556,550
  ```
- **Polygon chuẩn hóa (`0–100%`):**
  ```text
  34.63,69.11 43.38,77.56 43.63,68.89 45.38,64.89 38.25,57.11 34.75,61.11
  ```

#### 5) Đường bao ngoại thất nhìn thấy được `visible-exterior-footprint` *(Non-Interactive Reference Path)*
- **SVG Path (`viewBox="0 0 1600 900"`):**
  ```text
  M 386 598 L 800 826 L 1170 600 L 1126 574 L 1126 514 L 1216 458 L 1202 410 L 1008 294
  ```
- **Trạng thái:** `partially-occluded-rear` *(chỉ vẽ phần đường bao nhìn thấy trực tiếp; cạnh sàn phía sau–trái bị tường đặc full-height che khuất nên giữ mở thay vì tự suy đoán)*.

---

## 3. Kết quả kiểm chứng toán học & trực quan

Đã chạy kiểm định hình học tự động trên hai file SVG bàn giao (`verify_svg_geometry.mjs`) và xuất ảnh kiểm tra trực quan từ chính `MASTER_01_SUPERIOR_HOTSPOT_PREVIEW.svg`:

| Tiêu chí kiểm tra | Kết quả | Chi tiết |
| :--- | :---: | :--- |
| **ViewBox & Tỷ lệ khớp Version B (`1600 × 900`)** | **PASS** | `viewBox="0 0 1600 900"` khớp 1:1, không nhúng/sửa ảnh gốc trong `MASTER_01_SUPERIOR_HOTSPOTS.svg`. |
| **Kiểm tra chồng lấn giữa mọi cặp polygon** | **PASS** | **`0 overlaps`** trên cả 6 cặp kết hợp (`bedroom`, `living-area`, `bathroom`, `entrance-foyer`) — 0 cắt cạnh, 0 chứa đỉnh. |
| **Kiểm tra Anchor nằm bên trong đa giác** | **PASS** | Ray-casting point-in-polygon = `true` cho cả 4 vùng (`bedroom`, `living-area`, `bathroom`, `entrance-foyer`). |
| **Đồng bộ tuyệt đối giữa Overlay & Preview SVG** | **PASS** | Toàn bộ chuỗi `points` của `MASTER_01_SUPERIOR_HOTSPOTS.svg` và `MASTER_01_SUPERIOR_HOTSPOT_PREVIEW.svg` khớp 100%. |
| **Kiểm tra bám sàn trực quan (Visual Check)** | **PASS** | Đã render trực tiếp `MASTER_01_SUPERIOR_HOTSPOT_PREVIEW.svg` qua Edge và kiểm tra trực quan: mọi đa giác nằm gọn trên mặt sàn nhìn thấy được, không leo lên tường, không tràn khỏi footprint, nhãn không che đồ nội thất chính. |

---

## 4. Các vùng không đủ dữ liệu để xác định ranh giới sàn

Tuân thủ nguyên tắc không suy đoán phần kiến trúc bị che khuất, các vùng sau **cố ý không được đưa vào đa giác hotspot**:

1. **Chân tường đặc phía sau–trái (`back-left solid wall`) và mép sàn sau lưng tủ wardrobe / console / đầu giường King:** Bị che khuất bởi chính thân tủ, kệ và thành giường từ góc chiếu `front-left → rear-right`.
2. **Phần sàn `Bathroom` sát chân vách cutaway phía trước–trái và trước–phải:** Bị che bởi chiều cao mặt trong của tường cắt thấp phía trước phòng tắm (do đó cạnh trước của polygon `bathroom` dừng ngay tại mép sàn nhìn thấy được dọc đỉnh trong của tường cắt).
3. **Phần góc sàn bên trong cùng của buồng tắm kính sát vách ngăn ngoài:** Một phần nhỏ góc sàn gần `FP-3/FP-4` bị che sau thành tường thấp ngoài cùng.
4. **Phần sàn phía sau vách đứng của buồng tắm kính nối sang phần kính vát Bedroom:** Không mở rộng `bedroom` xuyên qua tường hay kính phòng tắm; giữ vết cắt bám sát rìa sàn gỗ nhìn thấy được bên ngoài buồng tắm.

---

## 5. Ghi chú chuẩn bị cho giai đoạn triển khai React sau này *(Không triển khai code ở Task 08C-2.7)*

- Toàn bộ cấu hình `bedroom`, `living-area`, `bathroom` có thể ánh xạ trực tiếp sang cấu trúc `src/data/masterFloors.ts` (giữ `viewBox: "0 0 1600 900"` hoặc dùng cặp tọa độ chuẩn hóa `0–100%` ở Mục 2.2).
- Vì diện tích vùng chạm `bathroom` (`17,568 px²`) hẹp hơn `living-area` (`23,710 px²`) và `bedroom` (`37,436 px²`), ở giai đoạn triển khai React cần kết hợp nút pin đạt tối thiểu `44×44px` tại tọa độ `anchor` cùng thanh chọn zone đồng bộ bên dưới ảnh trên thiết bị cảm ứng (`<= 1023px`) theo [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md).
- Chỉ khóa chính thức dữ liệu React sau khi Project Director & Owner xác nhận các điểm `[NEEDS OWNER CONFIRMATION]` nêu tại [MASTER_01_GEOMETRY_LOCK.md](./MASTER_01_GEOMETRY_LOCK.md) (Mục 4).
