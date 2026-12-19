# REFERENCE ASSET INVENTORY — NIKO TOWER

> **Dự án:** NIKO TOWER HOTEL *(khách sạn giả định lấy cảm hứng kiến trúc từ NIKO Tower)*  
> **Ngày kiểm kê:** 2026-12-11  
> **Thư mục kiểm tra:** `references/niko-tower/` *(truy cập chỉ đọc — không chỉnh sửa, di chuyển, đổi tên hay xóa bất kỳ ảnh gốc nào)*  
> **Tổng số ảnh đã kiểm kê và xem trực tiếp:** **35 ảnh** (`33` JPEG, `2` PNG) · **0 ảnh không thể kiểm tra**

---

## 1. Tóm tắt nhanh

- **Tổng số tệp ảnh:** `35` tệp (`34` tệp duy nhất về nội dung byte + `1` bản trùng lặp chính xác).
- **Bản trùng lặp chính xác (Exact Duplicate):**
  - `references/niko-tower/architecture/materials/p_45.jpg` và `references/niko-tower/architecture/materials/p_45 (1).jpg` có cùng dung lượng (`788,756 bytes`) và cùng mã băm `SHA-256` (`ea87bcd420003b7a...`).
- **Ảnh cắt xuất phát từ ảnh khác (Cropped Derivatives — khác byte, cùng nguồn hình):**
  - `references/niko-tower/exterior/surrounding/p_17.jpg` (`1370×1805`) là phần cắt nửa bên trái của `references/niko-tower/exterior/top-down/p_17.jpg` (`2200×3111`), đã cắt bỏ hoàn toàn tòa tháp.
  - `references/niko-tower/exterior/rooftop/Screenshot 2026-12-11 210233.png` (`622×241`) là ảnh chụp cắt độ phân giải thấp phần mái từ `references/niko-tower/exterior/top-down/935832215_1720617346517234_3180555644573668766_n.jpg`.
- **Phát hiện đặt nhầm thư mục so với nội dung thị giác (chỉ ghi nhận, không di chuyển file):**
  - `exterior/surrounding/p_11.jpg` thực chất là ảnh **Top-down 90°** duy nhất của toàn bộ tòa nhà và khu đất.
  - `exterior/top-down/p_17.jpg` thực chất là trang brochure có góc nhìn **Aerial xiên rộng / Surrounding Environment**, không phải góc top-down thẳng đứng.
  - `architecture/materials/` hiện chứa `12` trang **mặt bằng tầng & mặt bằng căn hộ thương mại** (`p_28`–`p_36`, `p_38`, `p_45`, `p_45 (1)`) và `8` trang **phối cảnh nội thất căn hộ mẫu** (`p_18`, `p_19`, `p_22`, `p_23`, `p_26`, `p_27`, `p_37`, `p_47`) — không có ảnh cận cảnh vật liệu mặt đứng ngoại thất.

---

## 2. Thống kê theo phân loại thị giác (Visual Classification)

*(Phân loại theo nội dung nhìn thấy thực tế của từng ảnh, không mặc định theo tên file hoặc tên thư mục. Tổng = 35 ảnh.)*

| Phân loại chính (Primary Category) | Số lượng | Danh sách tệp |
| :--- | :---: | :--- |
| **Top-down / Aerial** | `3` | `exterior/surrounding/p_11.jpg`, `exterior/top-down/935832215_1720617346517234_3180555644573668766_n.jpg`, `exterior/top-down/p_17.jpg` |
| **Main Facade** | `5` | `exterior/facade/p_1.jpg`, `exterior/facade/p_2.jpg`, `exterior/facade/p_4.jpg`, `exterior/facade/p_6.jpg`, `exterior/facade/p_16.jpg` |
| **Rooftop** | `2` | `exterior/rooftop/Screenshot 2026-12-11 210233.png`, `exterior/rooftop/Screenshot 2026-12-11 210334.png` |
| **Surrounding Environment** | `1` | `exterior/surrounding/p_17.jpg` |
| **Interior Inspiration** *(đổi tên từ `Architectural Materials`; lưu tại thư mục vật lý `architecture/materials/`)* | `8` | `architecture/materials/p_18.jpg`, `p_19.jpg`, `p_22.jpg`, `p_23.jpg`, `p_26.jpg`, `p_27.jpg`, `p_37.jpg`, `p_47.jpg` |
| **Architectural Details** | `4` | `architecture/details/p_13.jpg`, `p_20.jpg`, `p_21.jpg`, `p_25.jpg` |
| **Floor-Plan Inspiration** *(tách riêng khỏi `Other / Unclassified`; gồm `11` bản duy nhất + `1` bản `DUPLICATE` `p_45 (1).jpg` — không sao chép)* | `12` | `architecture/materials/p_28.jpg`, `p_29.jpg`, `p_30.jpg`, `p_31.jpg`, `p_32.jpg`, `p_33.jpg`, `p_34.jpg`, `p_35.jpg`, `p_36.jpg`, `p_38.jpg`, `p_45.jpg`, `p_45 (1).jpg` |
| **Other / Unclassified** | `0` | *(Không có — toàn bộ 12 bản vẽ mặt bằng đã tách riêng vào nhóm `Floor-Plan Inspiration`)* |
| **Tổng cộng** | **35** | — |

---

## 3. Bảng kiểm kê chi tiết toàn bộ 35 ảnh

| # | Tên file | Đường dẫn tương đối | Format | Kích thước (px) | Dung lượng | SHA-256 (8 byte đầu) | Phân loại thị giác chính | Ghi chú trùng lặp / đặc điểm nguồn |
| :-: | :--- | :--- | :---: | :---: | ---: | :---: | :--- | :--- |
| 1 | `935832215_1720617346517234_3180555644573668766_n.jpg` | `references/niko-tower/exterior/top-down/935832215_1720617346517234_3180555644573668766_n.jpg` | JPEG | `1400 × 875` | `172.6 KB` (`176,748 B`) | `78183162b9355fd1` | **Top-down / Aerial** | Render đêm góc cao xiên (~`45°–55°`), **không có chữ brochure** |
| 2 | `p_17.jpg` | `references/niko-tower/exterior/top-down/p_17.jpg` | JPEG | `2200 × 3111` | `1.89 MB` (`1,979,729 B`) | `3c81d239f450b436` | **Top-down / Aerial** *(phụ: Surrounding)* | Trang brochure A4; nửa trên là ảnh aerial xiên rộng hoàng hôn, nửa dưới là văn bản |
| 3 | `p_11.jpg` | `references/niko-tower/exterior/surrounding/p_11.jpg` | JPEG | `2200 × 3111` | `2.29 MB` (`2,396,873 B`) | `3dd88a66e97bfc45` | **Top-down / Aerial** *(phụ: Surrounding)* | **Top-down 90° thực sự**, có quầng sáng vàng quanh khu đất; có pin vị trí & chữ brochure |
| 4 | `p_17.jpg` | `references/niko-tower/exterior/surrounding/p_17.jpg` | JPEG | `1370 × 1805` | `670.3 KB` (`686,369 B`) | `175b4ddadebdc761` | **Surrounding Environment** | **Bản cắt (crop)** nửa trái của `exterior/top-down/p_17.jpg`; không thấy tòa tháp |
| 5 | `p_1.jpg` | `references/niko-tower/exterior/facade/p_1.jpg` | JPEG | `2200 × 3111` | `1.28 MB` (`1,344,003 B`) | `4d539f3ed7e91545` | **Main Facade** | Bìa brochure đêm; 55% bên trái là nền chữ, 45% bên phải là toàn tháp phát sáng đêm |
| 6 | `p_2.jpg` | `references/niko-tower/exterior/facade/p_2.jpg` | JPEG | `2200 × 3111` | `1.83 MB` (`1,922,576 B`) | `08fcd63f5f1d28e8` | **Main Facade** *(phụ: Rooftop)* | Cận cảnh phần trên tháp & mái lúc hoàng hôn; có chữ `TOUR 360` và bokeh lóa xanh |
| 7 | `p_4.jpg` | `references/niko-tower/exterior/facade/p_4.jpg` | JPEG | `2200 × 3111` | `2.87 MB` (`3,013,669 B`) | `b9bc852815d1f7ea` | **Main Facade** | Toàn cảnh mặt đứng chính 3/4 ban ngày từ khối đế lên mái; rất sắc nét |
| 8 | `p_6.jpg` | `references/niko-tower/exterior/facade/p_6.jpg` | JPEG | `2200 × 3111` | `2.59 MB` (`2,712,748 B`) | `2ae2c541dedd768f` | **Main Facade** *(phụ: Surrounding)* | Toàn cảnh mặt đứng đối diện 3/4 lúc hoàng hôn + cảnh sông & khu thấp tầng xung quanh |
| 9 | `p_16.jpg` | `references/niko-tower/exterior/facade/p_16.jpg` | JPEG | `2200 × 3111` | `1.90 MB` (`1,992,531 B`) | `461f45a7eb6bc40f` | **Main Facade** *(phụ: Details)* | Trang ghép 3 ảnh: mặt đứng 3/4, cận cảnh mái sảnh cong, góc thấp nhìn lên từ phố |
| 10 | `Screenshot 2026-12-11 210233.png` | `references/niko-tower/exterior/rooftop/Screenshot 2026-12-11 210233.png` | PNG | `622 × 241` | `272.1 KB` (`278,600 B`) | `2c2a5aeb5988a1a1` | **Rooftop** | **Bản cắt độ phân giải thấp** phần mái đêm từ ảnh `935832215_..._n.jpg` |
| 11 | `Screenshot 2026-12-11 210334.png` | `references/niko-tower/exterior/rooftop/Screenshot 2026-12-11 210334.png` | PNG | `1402 × 710` | `1.03 MB` (`1,080,064 B`) | `afbdf3d7d9e1e417` | **Rooftop** | Ảnh cắt ngang phần mái pergola & 6–7 tầng trên lúc sáng/hoàng hôn; thấy rõ cột vòm mái |
| 12 | `p_13.jpg` | `references/niko-tower/architecture/details/p_13.jpg` | JPEG | `2200 × 3111` | `1.32 MB` (`1,387,005 B`) | `03eeeadd5efd0a09` | **Architectural Details** *(phụ: Rooftop, Facade)* | Trang ghép 3 ảnh: cận cảnh viền mái hoàng hôn + góc hất từ dưới lên mặt đứng đêm rất sắc |
| 13 | `p_20.jpg` | `references/niko-tower/architecture/details/p_20.jpg` | JPEG | `2200 × 3111` | `2.37 MB` (`2,489,317 B`) | `abc18338970ad293` | **Architectural Details** | Chi tiết sảnh mái cong kim loại đồng & khối đế 4 tầng phủ cây xanh ban ngày |
| 14 | `p_21.jpg` | `references/niko-tower/architecture/details/p_21.jpg` | JPEG | `2200 × 3111` | `2.46 MB` (`2,577,648 B`) | `4acf234f13f006e1` | **Architectural Details** | Trang ghép 4 góc cận cảnh khối đế cong, viền LED tầng đế và bảng tên chân tháp |
| 15 | `p_25.jpg` | `references/niko-tower/architecture/details/p_25.jpg` | JPEG | `2200 × 3111` | `2.51 MB` (`2,627,698 B`) | `a490f1e30b13fb8e` | **Architectural Details** | Toàn cảnh góc bo cong khối đế 4 tầng & chuyển tiếp lên thân tháp ban ngày |
| 16 | `p_18.jpg` | `references/niko-tower/architecture/materials/p_18.jpg` | JPEG | `2200 × 3111` | `1.71 MB` (`1,795,944 B`) | `571b9a8266eb85e7` | **Interior Inspiration** | Trang ghép nội thất: gỗ óc chó, sofa vải be, đá marble trắng vân mây, thảm sáng |
| 17 | `p_19.jpg` | `references/niko-tower/architecture/materials/p_19.jpg` | JPEG | `2200 × 3111` | `1.71 MB` (`1,792,530 B`) | `a46b023e82a5fc7f` | **Interior Inspiration** | Trang ghép nội thất: đá marble đen vân vàng, đảo bếp vân travertine sọc, ốp gỗ óc chó |
| 18 | `p_22.jpg` | `references/niko-tower/architecture/materials/p_22.jpg` | JPEG | `2200 × 3111` | `1.16 MB` (`1,214,600 B`) | `1a7927059164ac21` | **Interior Inspiration** | Trang ghép nội thất: tường ốp gỗ sồi sáng có rãnh dọc, sàn xương cá gỗ sồi + đá đen vân vàng |
| 19 | `p_23.jpg` | `references/niko-tower/architecture/materials/p_23.jpg` | JPEG | `2200 × 3111` | `884.1 KB` (`905,353 B`) | `8a007d1210bffce2` | **Interior Inspiration** | Trang ghép nội thất: sàn marble đen vân vàng, ốp gỗ sồi hắt LED ấm dọc vách |
| 20 | `p_26.jpg` | `references/niko-tower/architecture/materials/p_26.jpg` | JPEG | `2200 × 3111` | `1012.2 KB` (`1,036,512 B`) | `3123dcf5dafa6427` | **Interior Inspiration** | Trang ghép nội thất: vách gỗ óc chó bo cong, tủ kính khung đồng tối, vách lưới kim loại, sàn gỗ bản rộng |
| 21 | `p_27.jpg` | `references/niko-tower/architecture/materials/p_27.jpg` | JPEG | `2200 × 3111` | `824.5 KB` (`844,281 B`) | `235a756b79d3e294` | **Interior Inspiration** | Trang ghép nội thất: vách gỗ cong hắt sáng vàng ấm, đầu giường vải dệt kem, sàn gỗ sáng |
| 22 | `p_37.jpg` | `references/niko-tower/architecture/materials/p_37.jpg` | JPEG | `2200 × 3111` | `1.57 MB` (`1,645,415 B`) | `e0e38c79343acb2b` | **Interior Inspiration** | Trang ghép 4 góc cận cảnh vật liệu: đá marble kem vân vàng nổi, gỗ nan dọc, sàn marble đen, LED ấm |
| 23 | `p_47.jpg` | `references/niko-tower/architecture/materials/p_47.jpg` | JPEG | `2200 × 3111` | `1.86 MB` (`1,949,891 B`) | `491fa646cacdfe4e` | **Interior Inspiration** | Trang ghép vật liệu phòng tắm: đá marble kem vân nâu vàng, đá marble xanh ngọc lục bảo xẻ rãnh, vách lưới đồng |
| 24 | `p_28.jpg` | `references/niko-tower/architecture/materials/p_28.jpg` | JPEG | `2200 × 3111` | `892.7 KB` (`914,122 B`) | `35ce42b9e6ecff02` | **Floor-Plan Inspiration** | Mặt bằng tầng căn hộ thương mại (nửa trái, Tầng 3–6) — **không sao chép bố cục** |
| 25 | `p_29.jpg` | `references/niko-tower/architecture/materials/p_29.jpg` | JPEG | `2200 × 3111` | `558.0 KB` (`571,386 B`) | `77fa41f60bc0501d` | **Floor-Plan Inspiration** | Mặt bằng tầng căn hộ thương mại (nửa phải, Tầng 3–6) + sơ đồ định hướng khu đất nhỏ |
| 26 | `p_30.jpg` | `references/niko-tower/architecture/materials/p_30.jpg` | JPEG | `2200 × 3111` | `920.7 KB` (`942,780 B`) | `0ff30dea51ed605f` | **Floor-Plan Inspiration** | Mặt bằng tầng căn hộ thương mại (nửa trái, Tầng 7) — **không sao chép bố cục** |
| 27 | `p_31.jpg` | `references/niko-tower/architecture/materials/p_31.jpg` | JPEG | `2200 × 3111` | `576.2 KB` (`590,043 B`) | `877395f697c3d6aa` | **Floor-Plan Inspiration** | Mặt bằng tầng căn hộ thương mại (nửa phải, Tầng 7) + sơ đồ định hướng khu đất nhỏ |
| 28 | `p_32.jpg` | `references/niko-tower/architecture/materials/p_32.jpg` | JPEG | `2200 × 3111` | `883.3 KB` (`904,493 B`) | `28f448da3bb33da8` | **Floor-Plan Inspiration** | Mặt bằng tầng căn hộ thương mại (nửa trái, Tầng 8–27) — **không sao chép bố cục** |
| 29 | `p_33.jpg` | `references/niko-tower/architecture/materials/p_33.jpg` | JPEG | `2200 × 3111` | `574.8 KB` (`588,555 B`) | `806474d3a3c3e560` | **Floor-Plan Inspiration** | Mặt bằng tầng căn hộ thương mại (nửa phải, Tầng 8–27) + sơ đồ định hướng khu đất nhỏ |
| 30 | `p_34.jpg` | `references/niko-tower/architecture/materials/p_34.jpg` | JPEG | `2200 × 3111` | `970.9 KB` (`994,236 B`) | `b51cbc5123af871d` | **Floor-Plan Inspiration** | Mặt bằng căn hộ bán hàng 3PN (`CHS-01`, `CHS-02`) — **không sao chép** |
| 31 | `p_35.jpg` | `references/niko-tower/architecture/materials/p_35.jpg` | JPEG | `2200 × 3111` | `792.8 KB` (`811,825 B`) | `48ff2cb15746eb86` | **Floor-Plan Inspiration** | Mặt bằng căn hộ bán hàng 2PN (`CHS-03/05`, `CHS-04`) — **không sao chép** |
| 32 | `p_36.jpg` | `references/niko-tower/architecture/materials/p_36.jpg` | JPEG | `2200 × 3111` | `951.0 KB` (`973,869 B`) | `9410dde367486d67` | **Floor-Plan Inspiration** | Mặt bằng căn hộ bán hàng 2PN/3PN (`CHS-06`, `CHS-07`) — **không sao chép** |
| 33 | `p_38.jpg` | `references/niko-tower/architecture/materials/p_38.jpg` | JPEG | `2200 × 3111` | `933.1 KB` (`955,526 B`) | `d3f9cff4ee0bc3b0` | **Floor-Plan Inspiration** | Mặt bằng căn hộ bán hàng 3PN/2PN (`CHS-08`, `CHS-09`) — **không sao chép** |
| 34 | `p_45.jpg` | `references/niko-tower/architecture/materials/p_45.jpg` | JPEG | `2200 × 3111` | `770.3 KB` (`788,756 B`) | `ea87bcd420003b7a` | **Floor-Plan Inspiration** | Mặt bằng căn hộ bán hàng 2PN/3PN (`CHS-10`, `CHS-11`) — **bản chính trong cặp trùng lặp với `p_45 (1).jpg`** |
| 35 | `p_45 (1).jpg` | `references/niko-tower/architecture/materials/p_45 (1).jpg` | JPEG | `2200 × 3111` | `770.3 KB` (`788,756 B`) | `ea87bcd420003b7a` | **Floor-Plan Inspiration** *(DUPLICATE)* | **EXACT DUPLICATE** của `p_45.jpg` (`SHA-256` trùng khớp 100%; giữ nguyên file, bỏ qua khi chọn input AI) |

---

## 4. Tóm tắt nhanh các ảnh mạnh nhất & tư liệu còn thiếu

- **Top 6 ảnh tham khảo giá trị cao nhất cho tạo ảnh AI:**
  1. `exterior/top-down/935832215_1720617346517234_3180555644573668766_n.jpg` — Góc cao ban đêm sạch chữ, ánh vàng champagne rất gần định hướng **Golden Luxury**.
  2. `exterior/facade/p_4.jpg` — Mặt đứng chính 3/4 ban ngày rõ nhất từ khối đế lên mái, chuẩn xác về hình khối và nhịp tầng.
  3. `exterior/facade/p_1.jpg` — Tham khảo ánh sáng đêm (viền sáng đứng/ngang, mái phát sáng champagne) rõ nhất.
  4. `exterior/facade/p_6.jpg` — Mặt đứng đối diện toàn khối lúc hoàng hôn + bối cảnh đô thị/sông xung quanh.
  5. `exterior/surrounding/p_11.jpg` — Góc nhìn **Top-down 90°** duy nhất có hình khối khu đất bo cong và quầng sáng viền quanh khu đất.
  6. `architecture/details/p_13.jpg` & `exterior/rooftop/Screenshot 2026-12-11 210334.png` — Chi tiết rõ nhất của hệ mái pergola, cột vòm đỉnh và lan can phát sáng đêm.
- **Bộ tuyển chọn tham khảo chuẩn (Master / Supporting / Inspiration Only):** Xem chi tiết tại [ARCHITECTURAL_MASTER_REFERENCES.md](./ARCHITECTURAL_MASTER_REFERENCES.md).
- **Tư liệu còn thiếu quan trọng:** Xem phân tích chi tiết tại Mục 5 trong [ARCHITECTURAL_REFERENCE_ANALYSIS.md](./ARCHITECTURAL_REFERENCE_ANALYSIS.md) (thiếu ảnh top-down 90° ban đêm sạch chữ khung `16:9`, thiếu ảnh mặt đứng đêm toàn khối khung ngang `16:9` cho Hero/Floor Selector, thiếu cận cảnh mái độ phân giải cao không dính chữ chủ đầu tư, và thiếu ảnh khối đế ban đêm không có biển hiệu thương hiệu bán lẻ).
