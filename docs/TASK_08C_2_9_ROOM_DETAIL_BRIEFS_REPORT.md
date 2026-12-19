# BÁO CÁO HOÀN THÀNH — TASK 08C-2.9: MASTER 01 ROOM DETAIL GENERATION BRIEFS

> **Dự án:** NIKO TOWER HOTEL *(khách sạn giả định lấy cảm hứng kiến trúc từ NIKO Tower)*  
> **Nhiệm vụ:** Task 08C-2.9 — Chuẩn bị bộ Generation Brief cho 3 ảnh Room Detail thuộc Master 01 — Superior  
> **Ngày hoàn thành:** 2026-12-13  
> **Trạng thái:** Hoàn thành trọn bộ 3 brief ở trạng thái `Draft v1.0 — [PROPOSED]`, sẵn sàng để Project Director duyệt trước khi chạy Google Flow.

---

## 1. Tài liệu nguồn và ảnh đã đối chiếu

Toàn bộ 3 brief được biên soạn sau khi đọc trực tiếp và kiểm tra chéo với ảnh nguồn cùng các tài liệu đã phê duyệt/khóa:

1. **Ảnh Floor Overview Version B (đã quan sát trực tiếp từng chi tiết nội thất/vật liệu):** [MASTER_01_SUPERIOR_VB.webp](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_VB.webp) (`1600 × 900`)
2. **Geometry Lock:** [MASTER_01_GEOMETRY_LOCK.md](./MASTER_01_GEOMETRY_LOCK.md)
3. **Hotspot Mapping:** [MASTER_01_HOTSPOT_MAPPING.md](./MASTER_01_HOTSPOT_MAPPING.md)
4. **Master Layout Template (`v2.1`):** [MASTER_LAYOUT_TEMPLATE.md](./MASTER_LAYOUT_TEMPLATE.md)
5. **Master 01 Layout (`v2.1`):** [MASTER_01_SUPERIOR_LAYOUT.md](./MASTER_01_SUPERIOR_LAYOUT.md)
6. **Master 01 Floor Overview Brief (`v1.1`):** [MASTER_01_NANOBANANA_GENERATION_BRIEF.md](./MASTER_01_NANOBANANA_GENERATION_BRIEF.md) *(đối chiếu cấu trúc brief và quy ước Google Flow)*
7. **Design System (`v1.1`):** [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)
8. **Interaction Guidelines (`v2.0`):** [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md)

---

## 2. Danh sách 3 Brief đã tạo

| # | Phân khu | Đường dẫn tài liệu | Ảnh mục tiêu dự kiến (sau khi duyệt & sinh) |
| :-: | :--- | :--- | :--- |
| **1** | **Bedroom Detail** | [MASTER_01_BEDROOM_DETAIL_BRIEF.md](./MASTER_01_BEDROOM_DETAIL_BRIEF.md) | `references/generated/master-01/MASTER_01_BEDROOM_DETAIL_V1.webp` → `public/media/master-01-zone-bedroom.webp` |
| **2** | **Living Area Detail** | [MASTER_01_LIVING_DETAIL_BRIEF.md](./MASTER_01_LIVING_DETAIL_BRIEF.md) | `references/generated/master-01/MASTER_01_LIVING_DETAIL_V1.webp` → `public/media/master-01-zone-living-area.webp` |
| **3** | **Bathroom Detail** | [MASTER_01_BATHROOM_DETAIL_BRIEF.md](./MASTER_01_BATHROOM_DETAIL_BRIEF.md) | `references/generated/master-01/MASTER_01_BATHROOM_DETAIL_V1.webp` → `public/media/master-01-zone-bathroom.webp` |

Mỗi brief bao gồm đầy đủ **8 cấu phần bắt buộc**:
1. Mục tiêu hình ảnh & cấu hình Google Flow đề xuất (`Nano Banana 3`, `16:9`, `2K`, `Count: 1`, `Thinking: Medium`, `Auto-translate: false`).
2. Quan hệ không gian & chi tiết khóa từ Floor Overview Version B + danh sách ảnh tham chiếu khuyến nghị.
3. Góc máy và bố cục (`eye-level ~1.45m–1.55m`, ống kính kiến trúc `24–28mm` thẳng đứng, góc nhìn độc lập không crop từ cutaway).
4. Nội thất và vật liệu đồng bộ Modern Warm Luxury.
5. Ánh sáng (`2700K–3000K` gián tiếp ấm + Nighttime Golden Luxury).
6. Prompt tiếng Anh hoàn chỉnh sẵn sàng dán trực tiếp vào Google Flow.
7. Negative prompt loại trừ chữ, nhãn, legend, UI, người, góc cutaway/crop và khu vực thừa.
8. Checklist nghiệm thu ảnh (8 tiêu chí PASS/FAIL cụ thể cho từng phòng).

---

## 3. Chiến lược đồng bộ giữa 3 ảnh Room Detail & Version B

| Trục nhất quán | Bedroom Detail | Living Area Detail | Bathroom Detail |
| :--- | :--- | :--- | :--- |
| **Phong cách & Ánh sáng** | Modern Warm Luxury · `2700K–3000K` gián tiếp ấm + nền phố đêm | Modern Warm Luxury · `2700K–3000K` gián tiếp ấm + ánh sáng chiều sâu từ Bedroom | Modern Warm Luxury · `2700K–3000K` ấm, sạch chuẩn spa 5 sao |
| **Vật liệu sàn & tường** | Sàn gỗ ván rộng matte walnut/warm oak; tường vữa warm ivory/beige; đầu giường gỗ nan dọc | Cùng sàn gỗ walnut/warm oak liên tục không thảm phủ kín; tường vữa warm ivory; kệ console walnut | Đá travertine/cream stone mờ đồng bộ tường – sàn; kệ mở gỗ walnut đồng tông với Bedroom/Living |
| **Kim loại nhấn** | Brushed champagne-gold tiết chế (đèn ngủ) + đố kính dark bronze | Brushed champagne-gold cực tiết chế + chân console đồng/đen mờ | Brushed champagne-gold tiết chế đồng bộ (viền gương, đèn tường, vòi, nút xả, sen mưa, phụ kiện kính) |
| **Góc máy riêng biệt** | Eye-level `24–28mm` từ biên Living nhìn vào giường King & kính góc vát đêm | Eye-level `24–28mm` từ ngưỡng Foyer nhìn qua sofa/bàn trà sâu sang Bedroom | Eye-level `24mm` từ cửa phòng tắm nhìn dọc thấy rõ Vanity + Toilet + Rain Shower |
| **Sẵn sàng `OD-05`** | Giữ `~25%–35%` sàn gỗ thoáng đáy khung | Giữ `~25%–35%` sàn gỗ thoáng đáy khung | Sàn đá travertine rõ sạch ở tiền cảnh |

### Thứ tự chạy Google Flow khuyến nghị sau khi Project Director duyệt
1. **Bước 1 — Sinh `Bedroom Detail`** (đính kèm `MASTER_01_SUPERIOR_VB.webp`, tùy chọn thêm `p_27.jpg` cho độ chân thực vân gỗ/vải).
2. **Bước 2 — Sinh `Living Area Detail`** (đính kèm `MASTER_01_SUPERIOR_VB.webp` + **`Bedroom Detail` đã duyệt** để khóa tuyệt đối cùng tông sàn gỗ walnut/warm oak và sắc ánh sáng ấm giữa 2 không gian thông nhau).
3. **Bước 3 — Sinh `Bathroom Detail`** (đính kèm `MASTER_01_SUPERIOR_VB.webp`, tùy chọn thêm `p_37.jpg` cho độ chân thực vân đá travertine kem).

---

## 4. Xác nhận tuân thủ giới hạn phạm vi (Section 6)

- **Chỉ chuẩn bị tài liệu Brief:** Không gọi bất kỳ công cụ MCP nào của Google Flow, không tạo ảnh, không tiêu thụ credits.
- **Bảo toàn nguyên trạng tài sản và mã nguồn:**
  - Không chỉnh sửa `references/generated/master-01/MASTER_01_SUPERIOR_VB.webp` hay bất kỳ file SVG/ảnh tham khảo nào.
  - Không sửa mã nguồn React, TypeScript, CSS (`src/`, `public/`, `index.html`).
  - Không chỉnh sửa các tài liệu kiến trúc/thiết kế/geometry đã khóa.
  - Không mở rộng sang Master 02–05 và không cài đặt thêm dependency (`package.json` giữ nguyên).
- **Trạng thái dừng:** Dừng tại đây để Project Director rà soát và phê duyệt nội dung 3 brief cùng ngân sách trước khi cấp phép sinh ảnh Room Detail trên Google Flow.
