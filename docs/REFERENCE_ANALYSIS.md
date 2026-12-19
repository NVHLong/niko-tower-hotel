# REFERENCE ANALYSIS — NIKO TOWER

> **Trạng thái tài liệu:** Bản khởi tạo (Draft v1.0)  
> **Mục đích:** Xác lập cách sử dụng hình ảnh và kiến trúc NIKO Tower làm nguồn cảm hứng thị giác, đồng thời phân tách rạch ròi giữa yếu tố tham khảo thực tế và nội dung sáng tạo của khách sạn giả định **NIKO TOWER HOTEL**.

---

## 1. Nguyên tắc sử dụng nguồn tham khảo

1. **Chỉ dùng làm nguồn tham khảo hình ảnh, kiến trúc và cảm hứng thiết kế:** NIKO Tower đóng vai trò điểm tựa về ngôn ngữ khối kiến trúc, tỷ lệ mặt đứng và dấu ấn thị giác bên ngoài.
2. **NIKO TOWER HOTEL là khách sạn giả định do nhóm sáng tạo:** Toàn bộ thương hiệu, câu chuyện, trải nghiệm lưu trú, phân hạng phòng và dịch vụ đều là nội dung hư cấu phục vụ concept.
3. **Không sao chép dữ liệu căn hộ thực tế thành thông tin khách sạn:** Tuyệt đối không lấy diện tích căn hộ, mặt bằng bán hàng, pháp lý, giá bán, danh sách tiện ích cư dân hoặc thông số thương mại của công trình thực tế để gán thành thông tin khách sạn.
4. **Không yêu cầu phòng khách sạn phải giống căn hộ thực tế:** Không gian nội thất phòng (bố cục, phong cách, vật liệu sàn, ánh sáng) được tự do thiết kế theo chuẩn mực trải nghiệm khách sạn cao cấp thay vì mô phỏng lại căn hộ thực tế.
5. **Phương pháp thể hiện hình ảnh:** Không dựng mô hình 3D thật; sử dụng hình ảnh AI được định hướng từ ảnh tham khảo kết hợp kỹ thuật 2D giả lập chiều sâu 3D.

---

## 2. Khung phân tích hình ảnh và kiến trúc NIKO Tower

> **Lưu ý kiểm chứng:** Tại thời điểm khởi tạo tài liệu, bộ ảnh tham khảo chính thức của NIKO Tower chưa được lưu trong repository (`docs/` hoặc `src/assets/`). Các hạng mục dưới đây là khung phân tích kiến trúc cần được đối chiếu và điền chi tiết ngay khi chủ dự án cung cấp/xác nhận bộ ảnh chuẩn (xem mục `OD-01` trong [OPEN_DECISIONS.md](./OPEN_DECISIONS.md)).

| Hạng mục phân tích | Giá trị khai thác cho NIKO TOWER HOTEL | Lưu ý áp dụng trong thiết kế |
| :--- | :--- | :--- |
| **Tỷ lệ & hình khối tổng thể (Massing & Silhouette)** | Tạo nhận diện đặc trưng ngay từ góc nhìn top-down và góc nhìn chính diện | Giữ đường nét tổng thể dễ nhận ra khi áp dụng ánh sáng vàng champagne |
| **Phần mái (Crown / Rooftop)** | Điểm nhấn sáng quan trọng nhất trong Opening Cinematic – Golden Luxury | Nhấn ánh sáng dọc mép mái và tạo độ nổi bật rõ từ góc nhìn trên cao |
| **Đường viền & nhịp mặt đứng (Facade Lines)** | Dẫn hướng thị giác theo phương đứng/ngang và hỗ trợ phân tầng trong Floor Selector | Nhấn sáng nhẹ theo đường viền kiến trúc; tránh làm rối chi tiết mặt đứng |
| **Tương quan với khu đất & đô thị xung quanh** | Tạo chiều sâu cho khung hình top-down mở đầu | Thành phố xung quanh giữ ánh sáng dịu; khu đất quanh chân tháp có quầng sáng nhẹ làm nổi bật tâm điểm |
| **Bầu không khí ánh sáng (Lighting Mood)** | Định hình cảm giác sang trọng (Golden Luxury) | Ưu tiên sắc vàng champagne ấm trên thân và viền công trình thay vì ánh sáng chói gắt |

---

## 3. Phân biệt thông tin thực tế và nội dung sáng tạo

Bảng dưới đây xác định ranh giới bắt buộc trong suốt quá trình thiết kế nội dung, tạo ảnh AI và phát triển giao diện:

| Khía cạnh | Yếu tố tham khảo thực tế (từ NIKO Tower) | Nội dung sáng tạo (của NIKO TOWER HOTEL) |
| :--- | :--- | :--- |
| **Tên gọi & thương hiệu** | Chỉ là nguồn gốc tên cảm hứng ("inspired by NIKO Tower") | Thương hiệu **NIKO TOWER HOTEL**, logo, tagline, bộ nhận diện riêng |
| **Ngoại thất tòa nhà** | Tham khảo hình khối, tinh thần kiến trúc, đường nét mặt đứng và phần mái từ ảnh tham khảo | Tái diễn giải bằng ảnh AI theo phong cách ánh sáng **Golden Luxury** (vàng champagne, nền đô thị dịu) |
| **Cấu trúc tầng (Floor Selector)** | Không sao chép sơ đồ căn hộ thực tế | Tự sáng tạo phân khu tầng khách sạn giả định (phục vụ tương tác chọn tầng) |
| **Nội thất phòng (Room Experience)** | **Không bắt buộc giống căn hộ thực tế** | Sáng tạo hoàn toàn không gian phòng khách sạn cao cấp, bố cục, ánh sáng và phong cách nội thất |
| **Vật liệu sàn** | Không phụ thuộc danh mục bàn giao căn hộ thực tế | Sáng tạo các phương án vật liệu sàn cao cấp để người xem chuyển đổi trực quan |
| **Thông số, giá & đặt phòng** | **Cấm sao chép** dữ liệu dự án bất động sản/căn hộ thực tế | Toàn bộ giá, hạng phòng, lịch trống và xác nhận đặt phòng đều là dữ liệu giả định mô phỏng |
| **Địa chỉ & pháp lý** | Không sử dụng làm thông tin vận hành khách sạn thật | Thể hiện rõ tính chất concept / khách sạn giả định |

---

## 4. Hướng dẫn áp dụng cho giai đoạn tạo ảnh AI

Khi dự án bước sang giai đoạn sản xuất tư liệu hình ảnh (sau khi chủ dự án phê duyệt các quyết định mở):

- Sử dụng bộ ảnh tham khảo NIKO Tower đã được chủ dự án chốt làm hình ảnh đối chiếu ngoại thất cho:
  - Khung hình **top-down** mở đầu (Opening Cinematic).
  - Các góc máy trung gian phục vụ hiệu ứng nghiêng góc, hạ thấp và tiến gần (2D giả lập 3D).
  - Khung hình **góc nhìn chủ đạo** (Hero View) và hình chiếu phục vụ **Floor Selector**.
- Riêng hình ảnh **Room Experience** và các biến thể **vật liệu sàn** phải đảm bảo cùng một góc máy/bố cục phòng để khi người dùng chuyển vật liệu sàn, sự thay đổi chỉ tập trung vào bề mặt sàn và độ phản chiếu ánh sáng liên quan.
- Không gắn nhãn hay tuyên bố các hình ảnh/thông tin này là hình ảnh căn hộ hoặc khách sạn vận hành thực tế của NIKO Tower.
