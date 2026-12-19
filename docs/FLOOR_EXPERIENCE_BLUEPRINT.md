# FLOOR EXPERIENCE BLUEPRINT — NIKO TOWER HOTEL (`OD-03`)

> **Trạng thái tài liệu:** Bản ghi nhận chính thức quyết định `OD-03` *(2026-12-11)*  
> **Cơ sở tham chiếu:** [OPEN_DECISIONS.md](./OPEN_DECISIONS.md), [PRODUCT_BLUEPRINT.md](./PRODUCT_BLUEPRINT.md), [MVP_SCOPE.md](./MVP_SCOPE.md), [DESIGN_DIRECTION.md](./DESIGN_DIRECTION.md), [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md)  
> **Quy ước nhãn trạng thái:** `[APPROVED]` · `[PROPOSED]` · `[PENDING OWNER APPROVAL]` · `[OPTIONAL / POST-MVP]`

---

## 1. Mô hình Master Floor & Derived Floor `[APPROVED]`

Để tối ưu khối lượng sản xuất ảnh AI nhưng vẫn giữ trọn trải nghiệm khám phá từng tầng của tòa tháp trong MVP, kiến trúc tầng được phê duyệt theo mô hình **Master Floor / Derived Floor**:

1. **Đúng 5 Master Floors trong MVP:**
   - Toàn bộ 5 Master Floors đều là **tầng phòng nghỉ (guestroom floors)**.
   - Mỗi Master Floor sở hữu **1 phòng nghỉ hoặc suite đại diện duy nhất** (không thiết kế nhiều phòng nghỉ độc lập trên cùng một tầng trong MVP).
2. **Derived Floors tái sử dụng tài nguyên hình ảnh:**
   - Các tầng còn lại trên tòa nhà (**Derived Floors**) tái sử dụng bộ tài nguyên hình ảnh của **1 trong 5 Master Floors**.
   - **Không** sản xuất bộ ảnh riêng cho từng Derived Floor.
3. **Tách biệt rõ dữ liệu tầng và tài nguyên hình ảnh tái sử dụng:**
   - Mọi tầng (cả Master Floor lẫn Derived Floor) đều phải có **`floorId`**, **`floorNumber`** *(số tầng cụ thể chờ phê duyệt)* và **dữ liệu lựa chọn riêng** (selection metadata, ngữ cảnh tầng đang chọn khi mở Room Experience và Booking Demo).
   - Dữ liệu tầng tham chiếu tới `masterFloorId` để dùng chung hình ảnh Floor Overview, cấu hình hotspot và ảnh chi tiết từng khu vực (zone detail views).

---

## 2. Năm cá tính Master Floor Identities `[APPROVED]`

> **Lưu ý phạm vi phê duyệt:** 5 mục dưới đây là **định hướng cá tính thiết kế đã được phê duyệt (`[APPROVED]`)**. Chi tiết mặt bằng, diện tích, kích thước, đồ nội thất cụ thể và bộ ảnh cuối cùng **chưa được phê duyệt** (`[PENDING OWNER APPROVAL]`).

| Master ID | Hạng phòng / Suite đại diện | Cá tính thiết kế `[APPROVED]` |
| :--- | :--- | :--- |
| **Master 01** | **Superior** | Tinh giản, ấm áp, tối ưu diện tích; bố cục gọn gàng, tập trung công năng. |
| **Master 02** | **Deluxe** | Sang trọng hiện đại; bố cục mở, kết hợp đá và gỗ. |
| **Master 03** | **Executive** | Hiện đại, chuyên nghiệp; có khu vực làm việc và tiếp khách rõ ràng. |
| **Master 04** | **Premium Suite** | Phân chia khu vực nghỉ ngơi và sinh hoạt rõ ràng; có thể có **Walk-in Closet**. |
| **Master 05** | **Signature Suite** | Cấp độ cao cấp nhất; có điểm nhấn kiến trúc, vật liệu và tầm nhìn. |

---

## 3. Mô hình Room Experience `[APPROVED]`

Mỗi **Master Floor** (và mọi Derived Floor tham chiếu tới Master Floor đó) vận hành theo cùng một luồng trải nghiệm không gian:

```text
[Floor Selector]
      │  (Chọn một tầng — Master hoặc Derived)
      ▼
[Floor Overview — Ảnh tổng quan Top-Down / Isometric Cutaway]
      │  (Hiển thị phòng/suite đại diện + các Hotspot tương tác theo vùng)
      │
      ├──► (Chọn 1 Hotspot khu vực) ──► [Zone Detail View — Ảnh chi tiết khu vực]
      │                                       │  (Khám phá chi tiết + Floor Material Switcher
      │                                       │   hoặc mở Simulated Booking)
      └◄── (Quay lại Floor Overview) ─────────┘
```

### Quy tắc cố định của Room Experience `[APPROVED]`
- Mỗi Master Floor có:
  1. Một **Floor Overview** dạng **top-down / isometric cutaway** (ảnh AI 2D, không dựng 3D thực).
  2. Một phòng nghỉ hoặc suite đại diện.
  3. Các **hotspot tương tác** đặt trực tiếp trên ảnh Floor Overview.
  4. Ảnh chi tiết (**Zone Detail View**) cho từng khu vực khi người dùng bấm chọn hotspot.
  5. Khả năng **quay lại Floor Overview** bất kỳ lúc nào để tiếp tục khám phá các khu vực khác.
- **Không** thiết kế nhiều phòng nghỉ độc lập trên cùng một tầng trong phiên bản MVP.

---

## 4. Hệ thống Hotspot dùng chung (Shared Hotspot System) `[APPROVED]`

Cả 5 Master Floors sử dụng **chung một hệ thống component React và quy tắc tương tác**. Sự khác biệt giữa 5 Master Floors được điều khiển hoàn toàn bằng dữ liệu cấu hình (`tọa độ hotspot`, `số lượng hotspot` và `nội dung từng khu vực`).

### 4.1. Mandatory Zones (Khu vực bắt buộc — có trên cả 5 Master Floors)
1. **Bedroom**
2. **Living Area**
3. **Bathroom**

### 4.2. Optional Zones (Khu vực tùy chọn — phân bổ linh hoạt theo từng Master Floor)
1. **Work & Dining**
2. **Walk-in Closet**
3. **Private Lounge**
4. **Balcony**

- **Quy tắc phân bổ:** Không bắt buộc mọi Master Floor đều phải có đầy đủ tất cả các optional zones. Danh sách optional zones cụ thể cho từng Master Floor và tọa độ hotspot chính xác sẽ được chốt sau khi phê duyệt bố cục/ảnh Floor Overview tương ứng.

---

## 5. Ràng buộc thị giác & kỹ thuật `[APPROVED]`

- **Không dựng mô hình 3D thực cho tòa nhà, từng tầng hay Floor Overview:** Theo định hướng **Phương án B — 2.5D Hybrid Building (`[APPROVED]`)**, Three.js / React Three Fiber chỉ được định hướng cho **prototype chiều sâu 2.5D** ở cấp độ tổng thể tòa nhà (chưa cài package), tuyệt đối không biến từng tầng hay Floor Overview thành mô hình 3D bắt buộc.
- **Kỹ thuật Web-Native trên nền React (`[APPROVED]`):** Kết hợp ảnh AI-generated (**Nano Banana**) với lớp **SVG / HTML / CSS / JavaScript / React** (không sản xuất video tương tác cho từng tầng hay từng hotspot).
- **Không tạo ảnh riêng cho Derived Floors:** Toàn bộ Derived Floors tái sử dụng bộ ảnh Floor Overview và Zone Detail Views của Master Floor tương ứng.
- **Không sao chép mặt bằng căn hộ thực tế:** Tuyệt đối không sao chép mặt bằng, diện tích hay số phòng từ tài liệu tham khảo NIKO Tower; mọi nội dung khách sạn đều là hư cấu.
- **Nhất quán định hướng đã duyệt:** Duy trì định hướng **Hybrid Luxury**, **Golden Luxury** và giao diện website **tiếng Anh duy nhất (`OD-02`)**.

---

## 6. Mô hình tách dữ liệu tầng và tài nguyên ảnh `[PROPOSED]`

*(Cấu trúc dữ liệu minh họa ở mức khái niệm cho giai đoạn triển khai sau này — không ấn định số tầng thực tế hay diện tích phòng.)*

- **`floors[]` (Per-Floor Selection Data):** Mỗi tầng trên Floor Selector là một bản ghi độc lập gồm `floorId`, `floorNumber` *(chờ phê duyệt)*, `label`, `isMaster`, và khóa ngoại `masterFloorId` trỏ tới 1 trong 5 Master Floors.
- **`masterFloors{}` (Shared Visual & Hotspot Assets):** Chỉ gồm 5 bản ghi (`master-01` đến `master-05`), mỗi bản ghi chứa:
  - `identity` (`Superior`, `Deluxe`, `Executive`, `Premium Suite`, `Signature Suite`)
  - `overviewImage` (ảnh Floor Overview top-down/isometric cutaway)
  - `hotspots[]` (mảng cấu hình gồm `zoneId`, `zoneType` thuộc Mandatory/Optional, `label`, tọa độ `%` / `viewBox`, và `detailImage` của khu vực đó)

---

## 7. Các chi tiết vẫn chưa được phê duyệt `[PENDING OWNER APPROVAL]`

Mặc dù `OD-03` đã được phê duyệt ở cấp độ kiến trúc trải nghiệm tầng và 5 Master Floor identities, các chi tiết sau **chưa được chốt** và không được tự ý ấn định:

1. **Tổng số tầng hiển thị & đánh số tầng thực tế (`floorNumber`)** của khách sạn giả định trong Floor Selector, cùng bảng ánh xạ tầng nào (Derived Floors) dùng Master Floor nào.
2. **Chi tiết mặt bằng, kích thước/diện tích, bố cục nội thất cụ thể và bộ ảnh cuối cùng** cho từng Master Floor (liên quan `OD-04`).
3. **Danh sách optional zones cụ thể** xuất hiện trên từng Master Floor trong 5 tầng mẫu (và tọa độ hotspot chính xác phụ thuộc vào ảnh cutaway được tạo).
4. **Danh sách vật liệu sàn cụ thể (`OD-05`)** và phạm vi áp dụng Floor Material Switcher (áp dụng trên Zone Detail Views nào và/hoặc trên Floor Overview).
