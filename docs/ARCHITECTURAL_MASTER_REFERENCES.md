# ARCHITECTURAL MASTER REFERENCES — NIKO TOWER HOTEL

> **Dự án:** NIKO TOWER HOTEL  
> **Ngày tuyển chọn:** 2026-12-11 *(đồng bộ nhãn asset Master Floor ngày 2026-12-14)*  
> **Nguồn dữ liệu:** Toàn bộ `35` ảnh gốc đã kiểm kê tại `references/niko-tower/` (đối chiếu [REFERENCE_ASSET_INVENTORY.md](./REFERENCE_ASSET_INVENTORY.md) và [ARCHITECTURAL_REFERENCE_ANALYSIS.md](./ARCHITECTURAL_REFERENCE_ANALYSIS.md)).  
> **Bảo toàn tư liệu:** Toàn bộ tên file và đường dẫn gốc trong `references/niko-tower/` được giữ nguyên tuyệt đối; không di chuyển, không đổi tên, không chỉnh sửa và không xóa bất kỳ ảnh gốc nào.

---

## 1. Nguyên tắc quản trị & ranh giới bắt buộc

1. **Khách sạn giả định (Fictional Hotel Concept):** **NIKO TOWER HOTEL** là một thương hiệu khách sạn cao cấp giả định do nhóm sáng tạo; công trình NIKO Tower thực tế không phải khách sạn và chỉ đóng vai trò nguồn tham khảo kiến trúc bên ngoài.
2. **Không sao chép mặt bằng căn hộ & biển hiệu thương mại:** Tuyệt đối **không sao chép** bố cục căn hộ thực tế, mã căn (`CHS-01`–`CHS-12`), số liệu diện tích (`m²`), chữ chủ đầu tư (`HOANG DUONG GROUP`), biển hiệu bán lẻ (`Highlands Coffee`, `Haidilao`, `Circle K`, `Tous les Jours`, `Long Châu`, `California`), tên đường/pin bản đồ hay văn bản brochure thành yêu cầu của khách sạn.
3. **Không suy diễn số tầng thực tế từ tài liệu mâu thuẫn:** Phối cảnh ngoại thất (`p_4.jpg`, `p_6.jpg`) thể hiện khoảng `19–20` tầng nổi trong khi bản vẽ brochure (`p_32.jpg`, `p_33.jpg`) ghi tới `Tầng 8–27`. Do đó **không suy diễn hoặc công bố số tầng thực tế** từ các hình minh họa mâu thuẫn này; số tầng hiển thị của khách sạn giả định trong **Floor Selector** do chủ dự án chốt độc lập tại `OD-03`.
4. **Định hướng ngoại thất đã được phê duyệt (`[APPROVED]`):** **Nighttime Golden Luxury** (kết hợp **HYBRID LUXURY** và **Opening Cinematic – Golden Luxury**) là định hướng thị giác ngoại thất chính thức của dự án — tòa nhà nổi bật bằng ánh sáng vàng champagne giữa nền đô thị ban đêm/chạng vạng dịu.

---

## 2. Định nghĩa 3 cấp độ trạng thái tham khảo (Reference Statuses)

| Trạng thái | Ý nghĩa & cách sử dụng trong sản xuất AI |
| :--- | :--- |
| **`MASTER REFERENCE`** | Nguồn chuẩn ưu tiên cao nhất để khóa hình khối ngoại thất, phần mái, ánh sáng Golden Luxury hoặc bố cục top-down khi tạo ảnh bằng **Nano Banana / Google Flow**. |
| **`SUPPORTING REFERENCE`** | Nguồn bổ trợ giúp kiểm chứng chi tiết cục bộ (khối đế, mặt đối diện, bối cảnh ven sông, cận cảnh mái), luôn dùng kèm `MASTER REFERENCE` và phải lọc bỏ nhiễu/biển hiệu. |
| **`INSPIRATION ONLY`** | Chỉ dùng tham khảo cảm hứng vật liệu, không khí nội thất hoặc đường bao hình khối tổng quát; **tuyệt đối không sao chép trực tiếp** bố cục, mặt bằng hay thông số thực tế vào sản phẩm. |

---

## 3. Chuẩn hóa thuật ngữ phân loại (Classification Terminology Alignment)

So với bước kiểm kê ban đầu ở Task 06B, phân loại khái niệm được chuẩn hóa lại (trong khi **giữ nguyên đường dẫn vật lý** của mọi tệp trong `references/niko-tower/`):

- **`Architectural Materials` → đổi thành `Interior Inspiration` (`8` ảnh):** Các ảnh `p_18.jpg`, `p_19.jpg`, `p_22.jpg`, `p_23.jpg`, `p_26.jpg`, `p_27.jpg`, `p_37.jpg`, `p_47.jpg` (nằm trong thư mục vật lý `architecture/materials/`) thực chất là phối cảnh nội thất căn hộ mẫu thể hiện cảm hứng vật liệu và bầu không khí nội thất, không phải ảnh cận cảnh vật liệu mặt đứng ngoại thất.
- **Tách riêng `Floor-Plan Inspiration` (`12` ảnh, gồm `11` bản duy nhất + `1` bản trùng lặp `DUPLICATE`) khỏi `Other / Unclassified` (`0` ảnh):** Các ảnh `p_28.jpg`–`p_36.jpg`, `p_38.jpg`, `p_45.jpg`, `p_45 (1).jpg` được nhận diện rõ là mặt bằng tầng/căn hộ bán hàng, tách biệt hoàn toàn khỏi ảnh chưa phân loại và gắn chặt trạng thái `INSPIRATION ONLY`.

---

## 4. Bộ tuyển chọn tham khảo chuẩn theo 6 nhóm

### 4.1. Primary Exterior Architecture References *(Tham khảo kiến trúc ngoại thất chủ đạo)*

| Đường dẫn tương đối chính xác | Trạng thái | Vai trò tham khảo | Đặc điểm kiến trúc hỗ trợ | Giới hạn & yếu tố KHÔNG được sao chép |
| :--- | :---: | :--- | :--- | :--- |
| `references/niko-tower/exterior/facade/p_4.jpg` | **`MASTER REFERENCE`** | Chuẩn hình học mặt đứng chính 3/4 toàn khối cho **Hero View** và **Floor Selector** | Xác lập đầy đủ 3 tầng bậc kiến trúc từ khối đế 4 tầng xanh, thân tháp bo góc có băng ngang nâu đồng + trụ đứng trắng xám + bồn cây rủ so le, trục đứng đồng đen đến mái pergola trồng cọ. | Ảnh ban ngày khung dọc A4 (`2200×3111`); **không sao chép** ánh sáng ban ngày, chữ mái `HOANG DUONG GROUP`, biển `Highlands Coffee`, dòng disclaimer đáy ảnh, và không suy diễn số tầng chính thức. |
| `references/niko-tower/exterior/facade/p_6.jpg` | **`MASTER REFERENCE`** | Chuẩn hình học mặt đứng dài đối diện (3/4 phía sau/bên) | Thể hiện tính bất đối xứng của tòa tháp: mặt dài đối diện là lưới khung đồng–trắng đều đặn (không có cây rủ so le), góc cong + trục đứng đồng đen ở cạnh phải, khối đế 4 tầng xanh và tương quan đô thị thấp tầng ven sông. | Ảnh hoàng hôn khung dọc A4; **không sao chép** chữ ngược của `HOANG DUONG GROUP` trên mái, ánh nắng vàng gắt ban chiều hay dòng disclaimer đáy ảnh. |
| `references/niko-tower/exterior/facade/p_2.jpg` | **`SUPPORTING REFERENCE`** | Bổ trợ tỷ lệ nửa trên thân tháp, góc bo tròn và liên kết thân–mái | Làm rõ cấu trúc lan can đốm sáng lấp lánh ở mũi cong, nhịp cây xanh rủ bên mặt dài và giằng chéo dưới mái pergola. | Khuyết khối đế; **không sao chép** chữ `Trải nghiệm TOUR 360 / NIKO360.COM`, `A Project by HOANG DUONG GROUP`, đốm bokeh lóa xanh và ánh nắng gắt bên phải. |
| `references/niko-tower/exterior/facade/p_16.jpg` | **`SUPPORTING REFERENCE`** | Bổ trợ góc nhìn thấp từ mặt phố và tỷ lệ mũi tháp hẹp | Ảnh dưới cùng xác nhận độ thanh mảnh của đầu mũi tháp nhìn qua tán cây; ảnh giữa cho thấy rõ mái sảnh đón cong phát sáng ở tầng trệt. | Là trang ghép 3 ảnh trên nền kem brochure; **không sao chép** chữ `TRONG BỘ SƯU TẬP CAO CẤP CỦA HOÀNG DƯƠNG LAND`, biển `Haidilao`, `California` và bố cục ghép. |

### 4.2. Nighttime / Golden Luxury References *(Tham khảo ngoại thất ban đêm & ánh vàng champagne — Định hướng `[APPROVED]`)*

| Đường dẫn tương đối chính xác | Trạng thái | Vai trò tham khảo | Đặc điểm kiến trúc & ánh sáng hỗ trợ | Giới hạn & yếu tố KHÔNG được sao chép |
| :--- | :---: | :--- | :--- | :--- |
| `references/niko-tower/exterior/top-down/935832215_1720617346517234_3180555644573668766_n.jpg` | **`MASTER REFERENCE`** | Chuẩn bầu không khí **Nighttime Golden Luxury** và góc cao xiên (~`45°–55°`) cho **Opening Cinematic** | Toàn khối tòa tháp nổi bật hoàn toàn trên nền đô thị thấp tầng tối dịu có vệt sáng giao thông uốn quanh góc giao lộ; thể hiện rõ vườn cọ mái phát sáng vàng champagne, trục đứng phát sáng và khối đế xanh được rọi sáng ấm. Không có chữ brochure. | Độ phân giải trung bình (`1400×875`), góc xiên chưa phải 90° top-down, sắc vàng trên thân tháp hơi bão hòa mạnh (cần tiết chế tinh tế hơn theo Hybrid Luxury); **không sao chép** chữ mái `HOANG DUONG GROUP`. |
| `references/niko-tower/exterior/facade/p_1.jpg` | **`MASTER REFERENCE`** | Chuẩn kịch bản chiếu sáng kiến trúc ban đêm trên toàn mặt đứng | Định hướng rõ vị trí dải LED dọc theo trục đứng/góc tháp, dải LED ngang hắt dưới ban công, viền mái pergola phát sáng vàng champagne và ánh sáng ấm trên 3 tầng đế xanh. | Bị nền chữ brochure (`THÁP ÁNH SÁNG Thịnh Vượng`) che 55% bên trái và có đường cắt vát ở góc dưới phải; **không sao chép** bố cục bìa, slogan brochure, chữ `HOANG DUONG GROUP` và biển bán lẻ tầng trệt. |
| `references/niko-tower/architecture/details/p_13.jpg` | **`MASTER REFERENCE`** | Chuẩn độ sắc nét ánh sáng đêm trên mặt đứng cong, lan can và lưới mái *(đồng thời là Master cho nhóm 4.3)* | Ảnh lớn bên phải thể hiện rõ nền trời đêm xanh sâu dịu, lưới giằng quả trám vàng champagne dưới mái pergola, dải ánh sáng trục đứng đồng đen và hiệu ứng đốm sáng tinh tế trên các ban công mũi cong. | Trang ghép 3 ảnh có chữ brochure phía trên; **không sao chép** tiêu đề `KỂ NÊN CÂU CHUYỆN THỊNH VƯỢNG`, chữ mái `HOANG DUONG GROUP` hay bố cục cắt ghép. |

### 4.3. Rooftop and Architectural Detail References *(Tham khảo phần mái & chi tiết kiến trúc)*

| Đường dẫn tương đối chính xác | Trạng thái | Vai trò tham khảo | Đặc điểm kiến trúc hỗ trợ | Giới hạn & yếu tố KHÔNG được sao chép |
| :--- | :---: | :--- | :--- | :--- |
| `references/niko-tower/architecture/details/p_13.jpg` | **`MASTER REFERENCE`** | Chuẩn chi tiết lưới mái pergola, viền đèn kép và mặt đứng ban đêm | Hai ảnh cận cảnh cho thấy chính xác cấu tạo mép mái vươn ra ngoài, viền đèn vàng champagne kép, cột vòm loe đầu và lưới giằng quả trám dưới mái. | Bố cục trang ghép brochure; **không sao chép** chữ `HOANG DUONG GROUP` và văn bản tiếp thị. |
| `references/niko-tower/exterior/rooftop/Screenshot 2026-12-11 210334.png` | **`MASTER REFERENCE`** | Chuẩn hình học cột vòm mái pergola và tỷ lệ cây cọ trên sân thượng | Ảnh cắt ngang rõ nét (`1402×710`) cho thấy chính xác dáng cột mảnh loe hình vòm đỡ mái cong và độ vươn của hàng cây cọ trên đỉnh tháp. | Ánh sáng chiều/sáng nhạt (cần chuyển sang Nighttime Golden Luxury); **không sao chép** chữ nổi `HOANG DUONG GROUP` trên mép mái. |
| `references/niko-tower/exterior/rooftop/Screenshot 2026-12-11 210233.png` | **`SUPPORTING REFERENCE`** | Bổ trợ nhanh cách hắt sáng bên trong vườn mái ban đêm | Cho thấy khu ngồi thư giãn và tán cọ được chiếu sáng vàng ấm từ phía trong khung mái pergola. | Độ phân giải rất thấp (`622×241`), là ảnh cắt trực tiếp từ `935832215_..._n.jpg`; không dùng độc lập để sinh chi tiết sắc nét và **không sao chép** chữ `HOANG DUONG GROUP`. |
| `references/niko-tower/architecture/details/p_20.jpg` | **`SUPPORTING REFERENCE`** | Bổ trợ kiến trúc sảnh đón cong và khối đế phủ cây xanh | Làm rõ chi tiết mái sảnh đón cong ốp đồng tối có trần đèn lưới/pha lê ấm và nhịp 3 tầng đế phủ cây xanh chạy viền LED ngang. | Ảnh ban ngày có chữ brochure (`HỆ THỐNG TIỆN ÍCH ĐẲNG CẤP`); **không sao chép** biển hiệu `Haidilao`, `Circle K`, khách đi bộ quảng cáo và ánh sáng ngày. |
| `references/niko-tower/architecture/details/p_21.jpg` | **`SUPPORTING REFERENCE`** | Bổ trợ chi tiết bo cong góc khối đế và viền đèn tầng đế | Thể hiện độ cong kính–khung đồng ở tầng trệt và đường viền LED kép chạy dọc mép các tầng khối đế. | Trang ghép 4 ảnh ban ngày; **không sao chép** biển hiệu `Highlands Coffee`, `Tous les Jours`, `Long Châu`, hay bia đá `By HOANG DUONG GROUP`. |
| `references/niko-tower/architecture/details/p_25.jpg` | **`SUPPORTING REFERENCE`** | Bổ trợ liên kết chuyển tiếp từ khối đế cong 4 tầng lên thân tháp | Xác nhận cách khối đế bo tròn ôm góc giao lộ và chuyển nhịp lên mặt đứng thân tháp phía trên. | Ảnh ban ngày kèm khoảng trống brochure và xe cộ tiền cảnh; **không sao chép** biển `Tous les Jours`, `Circle K`, xe cộ hay ánh sáng ban ngày. |

### 4.4. Surrounding Environment References *(Tham khảo bối cảnh đô thị & khu đất)*

| Đường dẫn tương đối chính xác | Trạng thái | Vai trò tham khảo | Đặc điểm kiến trúc & bối cảnh hỗ trợ | Giới hạn & yếu tố KHÔNG được sao chép |
| :--- | :---: | :--- | :--- | :--- |
| `references/niko-tower/exterior/surrounding/p_11.jpg` | **`MASTER REFERENCE`** | Chuẩn duy nhất cho góc nhìn **Top-down 90°**, hình khối khu đất và hiệu ứng quầng sáng quanh khu đất cho **Opening Cinematic** | Xác nhận chính xác mặt bằng khu đất bo góc tại ngã tư, cách bố trí sân vườn trên mái nhìn từ thẳng đứng, tỷ lệ đường phố/nhà thấp tầng xanh xung quanh và ý tưởng **quầng sáng vàng dịu ôm quanh khu đất**. | Khung dọc A4, ánh sáng ngày/trung tính; **không sao chép** pin vị trí trắng lớn (`NIKO TOWER`), tên đường (`P. Bùi Quốc Khải`, `P. Bằng Liệt`), slogan `TỔ HỢP ĐIỂM CHẠM THỊNH VƯỢNG` và dòng disclaimer. |
| `references/niko-tower/exterior/top-down/p_17.jpg` | **`SUPPORTING REFERENCE`** | Bổ trợ bối cảnh đô thị mở rộng ven sông và tương quan độ cao tháp | Thể hiện sự tương phản chiều cao giữa tòa tháp nổi bật với khu nhà thấp tầng, hàng cọ và nhánh sông uốn cong xung quanh. | Góc xiên rộng ban ngày/bình minh, nửa dưới là văn bản brochure (`NIKO TOWER LÀ TUYÊN NGÔN...`); **không sao chép** ánh nắng sáng hay chữ brochure. |
| `references/niko-tower/exterior/surrounding/p_17.jpg` | **`SUPPORTING REFERENCE`** | Bổ trợ mật độ công trình thấp tầng, mảng xanh và dòng sông nền xa | Giữ được chi tiết hình thái nhà phố thấp tầng, đường cây xanh và mặt nước ven đô thị. | Là bản cắt (crop) nửa trái của `exterior/top-down/p_17.jpg`, **không có hình tòa tháp**; không dùng làm ảnh tham khảo kiến trúc tháp. |

### 4.5. Interior Inspiration References *(Cảm hứng nội thất & vật liệu — đổi tên từ `Architectural Materials`, trạng thái `INSPIRATION ONLY`)*

> **Lưu ý bắt buộc:** Toàn bộ `8` ảnh dưới đây nằm trong đường dẫn vật lý `references/niko-tower/architecture/materials/`. Tất cả chỉ mang trạng thái **`INSPIRATION ONLY`** để gợi ý cảm giác vật liệu và ánh sáng ấm cho nội thất khách sạn sáng tạo độc lập (chờ chốt tại `OD-04` và `OD-05`), **không** ràng buộc phòng khách sạn giống căn hộ thực tế.

| Đường dẫn tương đối chính xác | Trạng thái | Vai trò tham khảo | Đặc điểm cảm hứng hỗ trợ | Giới hạn & yếu tố KHÔNG được sao chép |
| :--- | :---: | :--- | :--- | :--- |
| `references/niko-tower/architecture/materials/p_37.jpg` | **`INSPIRATION ONLY`** *(Ưu tiên cảm hứng)* | Cảm hứng chủ đạo cho bảng vật liệu đá marble kem vân vàng, gỗ nan dọc, đá marble đen vân vàng và LED hắt ấm | Gợi ý trực quan độ tương phản giữa đá vân ấm, sàn đá tối và ánh sáng vàng champagne ăn nhập với Hybrid Luxury. | Trang ghép nội thất căn hộ mẫu; **không sao chép** bố cục phòng khách/bếp căn hộ hay chữ disclaimer. |
| `references/niko-tower/architecture/materials/p_22.jpg` | **`INSPIRATION ONLY`** *(Ưu tiên cảm hứng)* | Cảm hứng phối sàn gỗ sồi xương cá kết hợp sàn đá đen vân vàng và vách gỗ sồi sáng chạy rãnh | Hữu ích khi đề xuất các phương án bề mặt sàn tương phản cho **Floor Material Switcher** (`OD-05`). | Trang ghép căn hộ có khu bếp ăn gia đình; **không sao chép** bố cục căn hộ vào phòng khách sạn. |
| `references/niko-tower/architecture/materials/p_26.jpg` | **`INSPIRATION ONLY`** *(Ưu tiên cảm hứng)* | Cảm hứng không gian phòng ngủ/tủ thay đồ sang trọng với vách gỗ óc chó bo cong, khung kính đồng tối và sàn gỗ bản rộng | Phù hợp định hướng phòng nghỉ suite khách sạn ấm áp, có điểm nhấn kim loại đồng tối và ánh sáng hắt khe. | Có chữ brochure `CÁ NHÂN HÓA CHO TỪNG CHỦ NHÂN`; **không sao chép** chữ hay bố cục căn hộ mẫu. |
| `references/niko-tower/architecture/materials/p_47.jpg` | **`INSPIRATION ONLY`** *(Ưu tiên cảm hứng)* | Cảm hứng vật liệu đá cao cấp (đá marble kem vân nâu vàng, đá marble xanh ngọc xẻ rãnh, vách lưới đồng) | Mở rộng ý tưởng chất liệu đá sang trọng nếu dùng cho khu vực suite/bathroom concept. | Không bắt buộc đưa không gian phòng tắm vào MVP; **không sao chép** bố cục ghép. |
| `references/niko-tower/architecture/materials/p_18.jpg` | **`INSPIRATION ONLY`** | Cảm hứng hệ cửa kính cong tầm nhìn đô thị rộng, sofa vải be trung tính và gỗ óc chó | Gợi ý tỷ lệ mảng kính cong và tông vải trung tính ấm (Quiet Luxury). | Nền đô thị ngoài cửa sổ là ban ngày sáng gắt và bố cục phòng khách căn hộ lớn; **không sao chép** layout. |
| `references/niko-tower/architecture/materials/p_19.jpg` | **`INSPIRATION ONLY`** | Cảm hứng vật liệu đá đen vân vàng, đá vân travertine sọc và gỗ óc chó tối | Bổ sung ví dụ cách ánh sáng LED hắt đáy phản chiếu nhẹ trên bề mặt sàn đá tối bóng. | Chứa không gian bếp/bàn ăn gia đình lớn và dòng disclaimer ở đỉnh ảnh; **không sao chép** công năng bếp căn hộ. |
| `references/niko-tower/architecture/materials/p_23.jpg` | **`INSPIRATION ONLY`** | Cảm hứng vách gỗ sồi sáng hắt LED dọc kết hợp sàn đá tối vân vàng | Minh họa cảm giác ấm áp và ánh sáng gián tiếp mềm trên vách gỗ phẳng. | Có chữ `BOUTIQUE LIVING`; **không sao chép** khẩu hiệu brochure hay bố cục phòng khách căn hộ. |
| `references/niko-tower/architecture/materials/p_27.jpg` | **`INSPIRATION ONLY`** | Cảm hứng đầu giường vải dệt kem, vách gỗ cong hắt sáng ấm và sàn gỗ sáng matte | Gợi ý không khí phòng ngủ êm dịu và tông sàn gỗ sáng tự nhiên. | Bố cục ghép brochure; chỉ lấy cảm hứng ánh sáng/vật liệu, **không sao chép** trực tiếp. |

### 4.6. Floor-Plan Inspiration References *(Tách riêng khỏi `Other / Unclassified`, trạng thái `INSPIRATION ONLY`)*

> **Cảnh báo ranh giới bắt buộc:** Toàn bộ `12` tệp dưới đây là bản vẽ mặt bằng căn hộ bán hàng thực tế của NIKO Tower. Tuyệt đối **không sao chép** bố cục phòng, số lượng căn trên tầng, mã căn (`CHS-xx`), diện tích (`m²`) hay lấy nhãn `Tầng 8–27` làm số tầng khách sạn giả định.

| Đường dẫn tương đối chính xác | Trạng thái | Vai trò tham khảo | Đặc điểm được phép tham khảo | Giới hạn & yếu tố KHÔNG được sao chép |
| :--- | :---: | :--- | :--- | :--- |
| `references/niko-tower/architecture/materials/p_28.jpg` | **`INSPIRATION ONLY`** | Tham khảo đường bao hình khối mặt bằng tổng thể (nửa trái, nhóm tầng thấp) | Chỉ dùng để hiểu đường cong bo góc và độ vát hình thang của mặt bằng tòa tháp. | **Không sao chép** bố cục căn hộ, mã `CHS-01`–`CHS-09`, diện tích `DT TT`/`DT Tim` và sơ đồ lõi căn hộ. |
| `references/niko-tower/architecture/materials/p_29.jpg` | **`INSPIRATION ONLY`** | Tham khảo đường bao mặt bằng (nửa phải) & sơ đồ định hướng khu đất nhỏ | Sơ đồ góc dưới phải giúp đối chiếu hướng vát của khối tháp với hai trục đường giao nhau. | **Không sao chép** bố cục căn hộ, nhãn `CĂN HỘ FLAT`, `TẦNG/LEVEL 3-6`, tên đường thực tế hay thông số diện tích. |
| `references/niko-tower/architecture/materials/p_30.jpg` | **`INSPIRATION ONLY`** | Tham khảo đường bao mặt bằng tổng thể (nửa trái, tầng chuyển tiếp) | Chỉ đối chiếu nhẹ sự thay đổi đường bao ban công giữa phần đế và thân tháp. | **Không sao chép** bố cục căn hộ hay thông số kỹ thuật bán hàng. |
| `references/niko-tower/architecture/materials/p_31.jpg` | **`INSPIRATION ONLY`** | Tham khảo đường bao mặt bằng (nửa phải, tầng chuyển tiếp) | Đối chiếu sự nhất quán của đường bao bo tròn đầu đối diện. | **Không sao chép** nhãn `TẦNG/LEVEL 07`, mã căn, diện tích hay bố cục căn hộ. |
| `references/niko-tower/architecture/materials/p_32.jpg` | **`INSPIRATION ONLY`** | Tham khảo đường bao mặt bằng điển hình thân tháp (nửa trái) | Chỉ đối chiếu nét bao ngoài của thân tháp điển hình. | **Không sao chép** sơ đồ căn hộ và **không suy diễn tổng số tầng** từ hình minh họa góc dưới trái. |
| `references/niko-tower/architecture/materials/p_33.jpg` | **`INSPIRATION ONLY`** | Tham khảo đường bao mặt bằng điển hình thân tháp (nửa phải) | Đối chiếu sơ đồ vị trí khối tháp tổng quát. | **Không sao chép** nhãn `TẦNG/LEVEL 8-27` (mâu thuẫn với số tầng nhìn thấy trên phối cảnh `p_4.jpg`/`p_6.jpg`) và dữ liệu căn hộ. |
| `references/niko-tower/architecture/materials/p_34.jpg` | **`INSPIRATION ONLY`** | Lưu trữ đối chiếu nội bộ *(không dùng thiết kế phòng khách sạn)* | Không có giá trị ngoại thất; chỉ ghi nhận tồn tại trong bộ brochure nguồn. | **Cấm sao chép** mặt bằng `CHS-01`, `CHS-02`, diện tích `152.5 m²` / `130.8 m²` và bố cục căn hộ 3PN. |
| `references/niko-tower/architecture/materials/p_35.jpg` | **`INSPIRATION ONLY`** | Lưu trữ đối chiếu nội bộ *(không dùng thiết kế phòng khách sạn)* | Chỉ ghi nhận trong kho nguồn; không dùng làm mẫu phòng khách sạn. | **Cấm sao chép** mặt bằng `CHS-03/05`, `CHS-04` và thông số căn hộ 2PN. |
| `references/niko-tower/architecture/materials/p_36.jpg` | **`INSPIRATION ONLY`** | Lưu trữ đối chiếu nội bộ *(không dùng thiết kế phòng khách sạn)* | Chỉ ghi nhận đường cong ban công góc ở mức hình khối rất tổng quát. | **Cấm sao chép** mặt bằng `CHS-06`, `CHS-07` và dữ liệu bán hàng. |
| `references/niko-tower/architecture/materials/p_38.jpg` | **`INSPIRATION ONLY`** | Lưu trữ đối chiếu nội bộ *(không dùng thiết kế phòng khách sạn)* | Chỉ ghi nhận trong kho nguồn; không dùng làm mẫu phòng khách sạn. | **Cấm sao chép** mặt bằng `CHS-08`, `CHS-09` và thông số căn hộ. |
| `references/niko-tower/architecture/materials/p_45.jpg` | **`INSPIRATION ONLY`** | Lưu trữ đối chiếu nội bộ *(bản chính trong cặp trùng lặp)* | Chỉ ghi nhận trong kho nguồn; không dùng làm mẫu phòng khách sạn. | **Cấm sao chép** mặt bằng `CHS-10`, `CHS-11` và thông số `TẦNG 7-27 / 8-27`. |
| `references/niko-tower/architecture/materials/p_45 (1).jpg` | **`INSPIRATION ONLY` · `DUPLICATE`** | **Bản trùng lặp chính xác (Exact Duplicate)** của `p_45.jpg` | Không cung cấp thông tin mới (`SHA-256: ea87bcd420003b7a`, `788,756 bytes`). | **Đánh dấu trùng lặp để bỏ qua khi chọn input AI**; giữ nguyên file gốc trên ổ đĩa (không xóa). |

---

## 5. Ghi nhận cặp tệp trùng lặp chính xác (Exact Duplicate Record)

| Tệp bản chính (Ghi nhận) | Tệp trùng lặp (Đánh dấu `DUPLICATE`) | Kích thước | Mã băm `SHA-256` (8 byte đầu) | Xử lý theo quy tắc |
| :--- | :--- | :---: | :---: | :--- |
| `references/niko-tower/architecture/materials/p_45.jpg` | `references/niko-tower/architecture/materials/p_45 (1).jpg` | `788,756 bytes` (`2200×3111`) | `ea87bcd420003b7a` | Giữ nguyên cả hai file trên đĩa (không xóa); bỏ qua `p_45 (1).jpg` trong mọi danh sách đầu vào AI. |

---

## 6. Bản đồ ghép nhanh cho giai đoạn tạo asset AI (`public/media/`)

| Asset mục tiêu trong `public/media/` (`[PROPOSED]` / đồng bộ `OD-03`) | `MASTER REFERENCE` ưu tiên dùng | `SUPPORTING REFERENCE` / `INSPIRATION ONLY` bổ trợ |
| :--- | :--- | :--- |
| `exterior-topdown-golden.webp` *(Opening Cinematic fallback)* | `exterior/surrounding/p_11.jpg` (hình học 90° + quầng đất) + `exterior/top-down/935832215_..._n.jpg` (ánh sáng đêm Golden Luxury) | `exterior/top-down/p_17.jpg` (tỷ lệ bối cảnh đô thị ven sông) |
| `exterior-hero-golden.webp` / `exterior-floor-selector.webp` *(2.5D Building Explorer & Floor Selector)* | `exterior/facade/p_4.jpg` (hình khối mặt đứng chính) + `exterior/facade/p_6.jpg` (đối chiếu mặt bên & tỷ lệ tháp) + `exterior/facade/p_1.jpg` & `architecture/details/p_13.jpg` (ánh sáng đêm) + `exterior/rooftop/Screenshot 2026-12-11 210334.png` (mái) | `exterior/facade/p_2.jpg`, `architecture/details/p_20.jpg`, `p_25.jpg` *(Ghi chú: Task 08G đã sinh ảnh gốc `references/generated/exterior/EXTERIOR_BUILDING_V1.webp` từ `p_4.jpg` + `p_6.jpg`, chờ duyệt xử lý production WebP)* |
| `master-{masterId}-overview.webp` & `master-{masterId}-zone-{zoneId}.webp` *(và `master-{masterId}-zone-{zoneId}-floor-{materialId}.webp` khi chốt `OD-05`)* | Sáng tạo độc lập theo mô hình **5 Master Floors (`OD-03 [APPROVED]`)** *(Master 01 đã tích hợp `master-01-overview.webp` và 3 ảnh `master-01-zone-*.webp`; không dùng `MASTER REFERENCE` ngoại thất làm mặt bằng phòng)* | `INSPIRATION ONLY`: `architecture/materials/p_37.jpg`, `p_27.jpg`, `p_22.jpg`, `p_26.jpg`, `p_47.jpg` (riêng Master 02–05 & vật liệu sàn chờ chốt `OD-04`, `OD-05`) |

> **Ghi chú đồng bộ (2026-12-14):** Đã gỡ nhãn khung trung gian cũ của PoC tiền-08B (do kiến trúc tương tác Web-Native `[APPROVED]` không dùng khung chuyển tiếp trung gian rời cho Floor Selector) và chuẩn hóa nhãn ảnh nội thất theo quy ước Master Floor (`master-{masterId}-overview.webp`, `master-{masterId}-zone-{zoneId}.webp`).

---

## 7. Tổng kết phân bổ toàn bộ 35 ảnh gốc

- **`MASTER REFERENCE`:** `7` ảnh (`p_4.jpg`, `p_6.jpg`, `935832215_..._n.jpg`, `p_1.jpg`, `p_13.jpg`, `Screenshot 2026-12-11 210334.png`, `p_11.jpg`)
- **`SUPPORTING REFERENCE`:** `8` ảnh (`p_2.jpg`, `p_16.jpg`, `Screenshot 2026-12-11 210233.png`, `p_20.jpg`, `p_21.jpg`, `p_25.jpg`, `exterior/top-down/p_17.jpg`, `exterior/surrounding/p_17.jpg`)
- **`INSPIRATION ONLY`:** `20` ảnh (`8` ảnh **Interior Inspiration** + `11` ảnh **Floor-Plan Inspiration** duy nhất + `1` ảnh **Floor-Plan Inspiration (`DUPLICATE`)** là `p_45 (1).jpg`)
- **Tổng kiểm chứng:** `7 + 8 + 20 = 35 ảnh` (khớp 100% số tệp ảnh trong `references/niko-tower/`).
