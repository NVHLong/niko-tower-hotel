# MASTER 01 ASSET MANIFEST — NIKO TOWER HOTEL

> **Dự án:** NIKO TOWER HOTEL *(khách sạn giả định lấy cảm hứng kiến trúc từ NIKO Tower)*  
> **Master Floor:** `master-01` — **Master 01 — Superior** (`Modern Warm Luxury`)  
> **Nhiệm vụ lập manifest:** Task 08D — Master 01 Asset Integration & Validation  
> **Ngày cập nhật:** 2026-12-13  
> **Trạng thái tổng thể gói asset:** **`PASS (4/4 assets verified, watermark-free production derivatives ready, originals preserved unmodified)`**

---

## 1. Bảng Manifest Chính thức (Master 01 — Superior)

| `assetId` | `masterFloorId` | `zoneId` | `sourcePath` *(Original — Không chỉnh sửa)* | `productionPath` *(Archive Production)* | `webPublicPath` *(Website Runtime)* | `width / height` | `aspectRatio` | `format` | `fileSize` *(Production / Source)* | `watermarkStatus` | `validationStatus` |
| :--- | :---: | :---: | :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- | :---: |
| `m01-overview-v1` | `master-01` | `overview` | `references/generated/master-01/MASTER_01_SUPERIOR_VB.webp` | `references/generated/master-01/production/master-01-overview.webp` | `public/media/master-01-overview.webp` (`/media/master-01-overview.webp`) | `1600 × 900` | `16:9` (`1.7778`) | `WebP Lossless (VP8L)` | `1,328,134 B` (`1.27 MB`) / `1,402,010 B` | `REMOVED_CLEAN` *(Reverse alpha-blending `α=0.311`, 0 pixel đổi ngoài vùng sao)* | **PASS** |
| `m01-bedroom-v1` | `master-01` | `bedroom` | `references/generated/master-01/MASTER_01_BEDROOM_DETAIL_V1.webp` | `references/generated/master-01/production/master-01-zone-bedroom.webp` | `public/media/master-01-zone-bedroom.webp` (`/media/master-01-zone-bedroom.webp`) | `1600 × 900` | `16:9` (`1.7778`) | `WebP Lossless (VP8L)` | `1,603,666 B` (`1.53 MB`) / `1,723,798 B` | `REMOVED_CLEAN` *(Reverse alpha-blending `α=0.310`, bảo toàn nguyên vẹn vân gỗ sàn)* | **PASS** |
| `m01-living-area-v1` | `master-01` | `living-area` | `references/generated/master-01/MASTER_01_LIVING_DETAIL_V1.webp` | `references/generated/master-01/production/master-01-zone-living-area.webp` | `public/media/master-01-zone-living-area.webp` (`/media/master-01-zone-living-area.webp`) | `1600 × 900` | `16:9` (`1.7778`) | `WebP Lossless (VP8L)` | `1,406,842 B` (`1.34 MB`) / `1,551,624 B` | `REMOVED_CLEAN` *(Navier-Stokes inpaint + phục hồi micro-grain tường vữa cục bộ vùng sao, 0 pixel chạm sofa/len chân tường)* | **PASS** |
| `m01-bathroom-v1` | `master-01` | `bathroom` | `references/generated/master-01/MASTER_01_BATHROOM_DETAIL_V1.webp` | `references/generated/master-01/production/master-01-zone-bathroom.webp` | `public/media/master-01-zone-bathroom.webp` (`/media/master-01-zone-bathroom.webp`) | `1600 × 900` | `16:9` (`1.7778`) | `WebP Lossless (VP8L)` | `1,488,940 B` (`1.42 MB`) / `1,623,840 B` | `REMOVED_CLEAN` *(Reverse alpha-blending `α=0.320`, bảo toàn nguyên vẹn mạch gạch và vân đá travertine)* | **PASS** |

---

## 2. Dấu vân tay toàn vẹn SHA-256 (Originals vs. Production)

| `assetId` | SHA-256 File Gốc (`references/generated/master-01/`) | SHA-256 Bản Production (`production/` & `public/media/`) | Khớp Production ↔ Public |
| :--- | :--- | :--- | :---: |
| `m01-overview-v1` | `8B4D4BA1C7B1B1FC13B48888980FD64B2D9E082B562B8CC84FA962BF89EBCB2F` | `72FBDFA31410A02911BA7500005B74FF1163F23684ADCE3B65B4B26EB814F8AF` | **EXACT MATCH** |
| `m01-bedroom-v1` | `B7E7DBAFF953B575A0294ACB9ABBA6CFE312CCD5F0B8035DAB162275A0F038E1` | `B6296F8518B7AF7C23C365930FC76851BF9610A4F23E14863B51FE4A3467537D` | **EXACT MATCH** |
| `m01-living-area-v1` | `6E73F30A039F5BA3904EB43BD6A758540C5D055360A47542FE11E0FBB902BD4E` | `F073DE07C64B3F4882ADEC5B0B3F2A522AE28A07F987E1BA25C923788720E373` | **EXACT MATCH** |
| `m01-bathroom-v1` | `5C8EFF961B6958471D94A4F4252E7636607CA390C807F1FC38CDE099138DA5FD` | `678DB6DA8C0352703948771996E51CD392B643AFB6F2EFD628BCFDF2BB1A189F` | **EXACT MATCH** |

---

## 3. Mapping Floor Overview → SVG Hotspot → Room Detail

- **SVG Overlay nguồn (giữ nguyên tọa độ đã khóa `viewBox="0 0 1600 900"`):** [MASTER_01_SUPERIOR_HOTSPOTS.svg](file:///D:/Hotel%20web/niko-tower-hotel/references/generated/master-01/MASTER_01_SUPERIOR_HOTSPOTS.svg)
- **Tài liệu hình học khóa:** [MASTER_01_GEOMETRY_LOCK.md](./MASTER_01_GEOMETRY_LOCK.md) · [MASTER_01_HOTSPOT_MAPPING.md](./MASTER_01_HOTSPOT_MAPPING.md)
- **Cấu hình dữ liệu React tập trung:** [src/types/floor.ts](file:///D:/Hotel%20web/niko-tower-hotel/src/types/floor.ts) · [src/data/masterFloors.ts](file:///D:/Hotel%20web/niko-tower-hotel/src/data/masterFloors.ts)
- **Lưu ý tọa độ:** Bản `master-01-overview.webp` trong `production/` và `public/media/` giữ nguyên **100% kích thước `1600 × 900` và `0 pixel` thay đổi bên ngoài vùng watermark góc dưới-phải (`x ∈ [1380..1483], y ∈ [700..783]`)**, hoàn toàn nằm ngoài toàn bộ footprint và cả 3 polygon hotspot — **KHÔNG cần hiệu chỉnh lại tọa độ SVG**.

| `zoneId` *(Stable ID)* | Nhãn UI (`OD-02`) | Loại Zone | Anchor `(1600×900)` | Polygon SVG *(Khóa nguyên trạng từ `MASTER_01_SUPERIOR_HOTSPOTS.svg`)* | `detailImageSrc` trong `src/data/masterFloors.ts` | Asset ID đích |
| :--- | :--- | :---: | :---: | :--- | :--- | :---: |
| `bedroom` | `Bedroom` | `mandatory` | `(974, 386)` | `776,386 954,286 1008,296 1196,412 1206,454 1136,496 1126,454 1086,426 1084,406 1028,376 912,456` | `/media/master-01-zone-bedroom.webp` | `m01-bedroom-v1` |
| `living-area` | `Living Area` | `mandatory` | `(754, 492)` | `620,506 764,402 898,472 736,576` | `/media/master-01-zone-living-area.webp` | `m01-living-area-v1` |
| `bathroom` | `Bathroom` | `mandatory` | `(918, 644)` | `758,712 802,740 1088,564 1026,536 786,690` | `/media/master-01-zone-bathroom.webp` | `m01-bathroom-v1` |
| `entrance-foyer` | *(Non-Interactive)* | `reference` | `(626, 604)` | *(Không đưa vào danh sách hotspot tương tác trong React theo `OD-03`)* | `N/A` | `N/A` |

---

## 4. Ghi chú phân biệt Original vs. Production

- **Original (`references/generated/master-01/MASTER_01_*.webp`):** Lưu trữ nguyên bản đầu ra Google Flow (bao gồm Version A `sync_d490b0c8_d3383bca53c3.webp`, Version B `MASTER_01_SUPERIOR_VB.webp` và 3 bản Room Detail V1). **Tuyệt đối không ghi đè hoặc xóa.**
- **Production Archive (`references/generated/master-01/production/master-01-*.webp`):** Bản derivative không watermark giữ nguyên `1600 × 900` WebP lossless, đặt tên chuẩn hóa theo quy ước web.
- **Website Runtime (`public/media/master-01-*.webp`):** Bản sao nhị phân khớp SHA-256 100% từ `production/`, được khai báo tập trung tại `src/data/masterFloors.ts` (không hardcode đường dẫn ảnh rải rác trong các component TSX).
