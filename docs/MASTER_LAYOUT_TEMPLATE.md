# MASTER LAYOUT TEMPLATE V2 — NIKO TOWER HOTEL

> **Trạng thái tài liệu:** Bản chuẩn hóa Camera Orientation Standard & hình học thích ứng (`Draft v2.1` — kết hợp quyết định `[APPROVED]` và đặc tả hình học `[PROPOSED]`, kế thừa v2.0 và lịch sử loại bỏ tỷ lệ cứng `1:1.75` ở v1.0)  
> **Cơ sở tham chiếu:** [ARCHITECTURAL_MASTER_REFERENCES.md](./ARCHITECTURAL_MASTER_REFERENCES.md), [ARCHITECTURAL_REFERENCE_ANALYSIS.md](./ARCHITECTURAL_REFERENCE_ANALYSIS.md), [FLOOR_EXPERIENCE_BLUEPRINT.md](./FLOOR_EXPERIENCE_BLUEPRINT.md), [DESIGN_DIRECTION.md](./DESIGN_DIRECTION.md), [INTERACTION_GUIDELINES.md](./INTERACTION_GUIDELINES.md), [MVP_SCOPE.md](./MVP_SCOPE.md), [OPEN_DECISIONS.md](./OPEN_DECISIONS.md)  
> **Quy ước nhãn trạng thái:** `[APPROVED]` · `[PROPOSED]` · `[PENDING OWNER APPROVAL]` · `[OPTIONAL / POST-MVP]`

---

## 0. Ranh giới quyết định đã duyệt và đặc tả đề xuất

### `[APPROVED]` Quyết định nền tảng đã phê duyệt trước đây
- **Định hướng thương hiệu & ánh sáng:** **Hybrid Luxury** kết hợp **Nighttime Golden Luxury**; giao diện website dùng **tiếng Anh duy nhất (`OD-02`)**.
- **Mô hình 5 Master Floors (`OD-03`):** Đúng **5 Master Floors** phòng nghỉ trong MVP; mỗi tầng mẫu có **1 Floor Overview** và **1 phòng/suite đại diện**; **Master 01 — Superior** được xây dựng và kiểm thử trước khi nhân rộng; 3 zone bắt buộc là `Bedroom`, `Living Area`, `Bathroom` (kèm tùy chọn `Work & Dining`, `Walk-in Closet`, `Private Lounge`, `Balcony` ở các tầng phù hợp).
- **Web-Native Interaction Architecture:** Toàn bộ trải nghiệm khám phá tòa nhà, tầng và phòng sử dụng hiệu ứng web (**React + SVG + CSS**); **không** sản xuất video riêng cho từng thao tác tương tác; **Opening Cinematic** tách biệt hoàn toàn khỏi tương tác khám phá.
- **2.5D Hybrid Building (Phương án B):** Lấy hình ảnh kiến trúc NIKO Tower làm nền chính; SVG/React quản lý tầng và vùng tương tác; Three.js / React Three Fiber chỉ định hướng cho **prototype chiều sâu 2.5D**, **không** dựng tòa nhà hay từng tầng/Floor Overview thành mô hình 3D thật.
- **Ranh giới tham khảo:** NIKO TOWER HOTEL là khách sạn giả định; không sao chép mặt bằng căn hộ, không suy diễn diện tích (`m²`) hay số tầng thực tế từ brochure NIKO Tower.

### `[APPROVED]` Tiêu chuẩn Camera mới được chủ dự án phê duyệt (v2.1)
- **Camera Orientation Standard (Mục 2):** Chuẩn hóa hướng máy mặc định cho toàn bộ **5 Master Floors** — camera đặt ngoài phòng ở phía **front-left**, nhìn chéo vào trong hướng về phía **rear-right**, góc chiếu **architectural axonometric / near-orthographic cutaway** nghiêng xuống khoảng **`40°–45°`**, không đảo gương (no mirroring) và giữ nhất quán bố cục không gian tổng thể giữa các tầng.

### `[PROPOSED]` Giả định thị giác & đặc tả kỹ thuật đang chờ kiểm chứng bằng ảnh
- Phân tách **Building Geometry** (đường bao kiến trúc phía ngoài thích ứng NIKO Tower, gồm các archetype vát góc/bo góc/mặt phẳng) và **Room Geometry** (lõi công năng vuông góc đơn giản bên trong).
- Khung tỷ lệ tương đối linh hoạt thay thế giả định hình chữ nhật cố định `Width:Depth = 1:1.75` ở v1.0 (tất cả tỷ lệ khởi điểm như `~1:1.55` ở Master 01 chỉ là giả định kiểm chứng, chưa phải thông số kiến trúc xác nhận).
- Hệ tọa độ SVG hotspot linh hoạt (chỉ hiệu chỉnh chính thức sau khi chọn ảnh Floor Overview cuối cùng) và quy tắc tái sử dụng tối giản cho 5 Master Floors.

---

## 1. Phân tách Building Geometry & Room Geometry `[PROPOSED]`

### 1.1. Building Geometry (Đường bao kiến trúc phía ngoài)
Đối chiếu các `MASTER REFERENCE` đã duyệt (`exterior/facade/p_4.jpg`, `exterior/facade/p_6.jpg`, `exterior/surrounding/p_11.jpg`, `architecture/details/p_13.jpg`), công trình NIKO Tower có mặt bằng tổng thể thuôn dài với **các cạnh dài thẳng nhịp đều** kết hợp **góc bo cong mềm và cạnh vát nhẹ bất đối xứng** tại đầu mũi góc đường.

**Quy chuẩn Building Geometry cho Master Layout Template v2:**
1. **Thích ứng với hình dáng NIKO Tower:** Đường bao phía ngoài của phòng (mép sàn ngoại thất & vách mặt đứng) phải thể hiện mối liên hệ kiến trúc với khối tháp NIKO Tower, **không** tách phòng thành một hộp chữ nhật độc lập vô can với tòa nhà.
2. **Đa dạng hình học mặt ngoài theo vị trí/tầng:** **Không mặc định** tất cả 5 Master Floors đều có cùng bán kính bo góc hay cùng một đường bao mặt ngoài. Template hỗ trợ 3 dạng biên ngoài đơn giản hóa cho AI:
   - **Archetype A — Faceted / Chamfered Corner Envelope *(Ưu tiên thử nghiệm cho Master 01)*:** Khung chính vuông góc kết hợp **1 góc vát chéo hoặc 2–3 đoạn mặt phẳng ghép góc** ở cạnh ngoài, gợi nhắc trực tiếp góc bo cong/vát của NIKO Tower nhưng cực kỳ ổn định khi sinh ảnh AI.
   - **Archetype B — Soft Rounded Corner Envelope:** Đường bao sàn/ban công ngoài bo cong mềm nhẹ tại góc tòa nhà (chỉ áp dụng ở phần chu vi ngoài; hệ kính vẫn có thể ghép bằng nhiều tấm kính phẳng mảnh).
   - **Archetype C — Linear Facade Envelope:** Mặt ngoài phẳng thẳng có nhịp trụ đứng đồng–trắng đặc trưng (phù hợp vị trí giữa mặt đứng dài như `p_4.jpg` / `p_6.jpg`).
3. **Không suy diễn thông số thật:** Không trích xuất diện tích (`m²`), chiều dài cạnh thật hay số tầng chính thức từ mặt bằng căn hộ trong brochure.

### 1.2. Room Geometry (Lõi công năng nội thất bên trong)
Trong khi **Building Geometry** phản ánh hình khối tòa nhà, **Room Geometry** bên trong ưu tiên tối đa sự **vuông góc (`90°`), gọn gàng và dễ tái tạo bằng AI**:

1. **Lõi công năng vuông góc & đơn giản:** Tường ngăn phòng tắm, tủ âm tường, giường ngủ, sofa và lối di chuyển đặt vuông góc với trục chính; **không ép nội thất hay vách ngăn bên trong phải uốn cong** chỉ vì mặt ngoài tòa nhà có góc cong hoặc vát.
2. **Phân bổ công năng mạch lạc (không hành lang/góc chết thừa):**
   - **Bedroom:** Hướng trực diện về phía mặt ngoài / mặt cửa sổ để tối ưu tầm nhìn đêm đô thị.
   - **Living Area:** Nằm ở khu vực trung tâm, kết nối trực tiếp và thông thoáng với Bedroom.
   - **Bathroom & Entrance:** Bố trí gọn ở phía tiếp cận đầu phòng (lõi trong gần hành lang tòa nhà); `Entrance` thể hiện rõ vị trí tiếp cận nhưng không bắt buộc là hotspot độc lập.
3. **Vùng đệm thích ứng chu vi ngoài (Exterior Perimeter Adaptation Zone):** Phần diện tích sát mặt kính ngoài hấp thụ toàn bộ góc vát/bo cong của Building Geometry (làm khoảng thở sàn, góc đặt đèn đứng hoặc góc nhìn cửa sổ) để lõi nội thất bên trong luôn giữ hình học sạch, nhất quán.

### 1.3. Window & Exterior Boundary (Mặt kính & ranh giới ngoại thất)
- **Không bắt buộc kính cong thực tế:** Mặt cửa sổ có thể là **1 mặt kính phẳng** hoặc **2–3 mặt kính phẳng ghép góc** tại các thanh đố mảnh màu đồng tối (dark bronze mullions — đồng bộ mặt đứng NIKO Tower trong `p_4.jpg` và `p_13.jpg`).
- **Ưu tiên độ ổn định cho AI và chuyển cảnh:** Hệ kính phẳng ghép góc vừa giữ được cảm giác kiến trúc góc tháp trong **Floor Overview**, vừa giúp ảnh **Room Detail** không bị méo phối cảnh hay biến dạng khung cửa sổ.
- **Kết nối thị giác cho Bedroom:** Bedroom bắt buộc có trục nhìn rõ ràng hướng ra mặt kính ngoài với nền thành phố đêm ánh sáng dịu (Nighttime Golden Luxury).

### 1.4. Tỷ lệ `Width : Depth` (Đánh giá lại so với v1.0)
- **Hủy bỏ tiêu chuẩn cố định `1 : 1.75`:** Tỷ lệ `1 : 1.75` ở tài liệu v1.0 chỉ là đề xuất hình học ban đầu, **không còn là tiêu chuẩn bắt buộc**.
- **Đánh giá tính khả dụng dữ liệu:** Vì dự án không sử dụng bản vẽ kỹ thuật khách sạn thật và cấm sao chép số liệu căn hộ brochure, **chưa có cơ sở để chốt một tỷ lệ `Width : Depth` kiến trúc duy nhất cho toàn bộ tòa nhà**.
- **Nguyên tắc áp dụng `[PROPOSED]`:** Mỗi Master Floor dùng tỷ lệ tương đối linh hoạt (gợi ý khoảng **`1 : 1.35` đến `1 : 1.65`** cho phòng gọn như Superior, hoặc rộng ngang hơn cho Suite) miễn là cả 3 zone bắt buộc đọc rõ trên khung `16:9` và không tạo cảm giác hành lang quá hẹp. Tỷ lệ thực tế từng tầng chỉ chốt sau khi đánh giá trực quan bản dựng Floor Overview đầu tiên.

---

## 2. Camera Orientation Standard `[APPROVED]`

Tiêu chuẩn dưới đây là **chuẩn hướng camera mặc định tái sử dụng cho toàn bộ 5 Master Floors (`Master 01–05`)** nhằm bảo đảm tính nhất quán thị giác khi người dùng chuyển qua lại giữa các tầng, đồng thời khóa hướng nhìn rõ ràng cho công cụ sinh ảnh AI (Nano Banana).

### 2.1. Camera Position (Vị trí camera)
- Camera đặt **bên ngoài không gian phòng**, tại phía **trước–trái (front-left side)** của suite.

### 2.2. Viewing Direction (Hướng nhìn)
- Camera nhìn **chéo vào bên trong hướng về phía sau–phải (diagonally inward toward the rear-right side)** của suite.
- Hướng nhìn phải đồng thời bộc lộ rõ cả `Entrance`, `Bathroom`, `Living Area`, `Bedroom` và khu vực kính góc ngoại thất trong cùng một khung hình.
- **Cấm đảo gương / lật ngang (No Mirroring):** Không lật ngang bố cục dưới bất kỳ hình thức nào.
- **Không để AI tự chọn góc máy:** Không cho phép Nano Banana tự ý xoay hoặc chọn hướng nhìn khác ngoài chuẩn này.

### 2.3. Downward Viewing Angle (Góc nhìn nghiêng xuống)
- Góc nhìn nghiêng xuống khoảng **`40°–45°`** so với phương ngang (below the horizontal).
- **Không ép giá trị góc xoay ngang (numerical azimuth) cứng nhắc:** Sử dụng mô tả hướng camera nhất quán (`front-left` nhìn chéo về `rear-right`) thay vì áp đặt một con số azimuth tuyệt đối nếu điều đó gây mơ hồ hoặc hiểu sai giữa các công cụ sinh ảnh AI.

### 2.4. Projection (Phép chiếu)
- **Kiểu chiếu:** **Architectural axonometric / near-orthographic cutaway**.
- Tránh hiệu ứng tụ phối cảnh mạnh (avoid strong perspective convergence).
- Giữ toàn bộ các đường kiến trúc thẳng đứng (tường, khung kính, thanh đố cửa sổ) **thẳng đứng song song** (keep vertical architectural lines straight).

### 2.5. Expected Image Composition (Bố cục khung hình kỳ vọng)
Bố cục không gian hiển thị trong ảnh Floor Overview phải giữ nhất quán vị trí tương đối giữa các khu vực:
- **`Entrance Foyer`:** Tiền cảnh, bên trái (`foreground, left side`).
- **`Bathroom`:** Tiền cảnh, bên phải (`foreground, right side`).
- **`Living Area`:** Khu vực trung tâm (`central area`).
- **`Bedroom`:** Phía cuối phòng, hướng về sau/phải (`far end, toward the rear/right`).
- **Kính góc vát toàn cảnh (`Chamfered panoramic corner glazing`, khi áp dụng):** Khu vực xa ở phía sau–phải (`far/rear-right area`).

### 2.6. Cutaway Rules (Quy tắc cắt vách)
- **Các tường gần camera (Near-facing walls):** Phải được cắt thấp đủ sâu để bộc lộ rõ không gian nội thất và ranh giới sàn bên trong.
- **Các tường xa và hệ kính ngoại thất (Far walls & exterior glazing):** Có thể giữ nguyên chiều cao (full-height) tại những vị trí **không** che khuất thông tin không gian quan trọng.
- **Vách ngăn phòng tắm (`Bathroom` partitions):** Phải giữ được dấu hiệu không gian riêng tư (privacy cues) nhưng vẫn bảo đảm nhìn thấy rõ các thiết bị bên trong (lavabo, bồn cầu, buồng tắm kính) mà không bị che khuất.
- **Không trần / không mái:** Tuyệt đối không có sàn trần (`ceiling slab`) hoặc mái che chắn góc nhìn tổng quan từ trên xuống.

### 2.7. Cross-Floor Consistency Rules (Quy tắc nhất quán giữa 5 Master Floors)
- Toàn bộ 5 Master Floors (`Master 01–05`) dùng chung tiêu chuẩn `Camera Position`, `Viewing Direction`, `Downward Viewing Angle`, `Projection` và phân vùng bố cục tổng thể nêu trên.
- Đường bao kiến trúc mặt bằng (`Building Geometry` / footprint) và sự hiện diện của các `Optional Zones` (`Work & Dining`, `Walk-in Closet`, `Private Lounge`, `Balcony`) **được phép thay đổi giữa các Master Floors**, nhưng hướng camera và cấu trúc bố cục tổng thể phải giữ nhất quán để người dùng dễ định vị tức thì khi đổi tầng.

### 2.8. Exceptions Requiring Owner Approval (Ngoại lệ cần chủ dự án phê duyệt)
Mọi sai lệch dưới đây đều **không được tự ý áp dụng** và bắt buộc có phê duyệt rõ ràng từ chủ dự án trước khi sinh ảnh:
- Đổi vị trí camera khỏi phía `front-left` hoặc đổi hướng nhìn khỏi trục chéo về `rear-right`.
- Đảo gương (`mirror` / `horizontal flip`) bố cục của bất kỳ Master Floor nào.
- Thay đổi góc nghiêng đứng ra ngoài khoảng **`40°–45°`** hoặc chuyển sang phối cảnh tụ mạnh / 2D orthographic phẳng không thấy chiều cao tường.
- Giữ vách cao hoặc thêm chi tiết kiến trúc làm che khuất ranh giới giữa các zone hoặc che thiết bị phòng tắm.

---

## 3. Quy chuẩn sản xuất Floor Overview & Room Detail `[PROPOSED]`

### 3.1. Floor Overview (Ảnh tĩnh `16:9` Isometric / Axonometric Cutaway)
- **Tỷ lệ & định dạng:** Ảnh tĩnh ngang **`16:9`** (`1920×1080`, `WebP`), không yêu cầu mô hình 3D thật.
- **Tuân thủ hướng máy chuẩn:** Áp dụng trực tiếp **Camera Orientation Standard** tại Mục 2 (`[APPROVED]`) — camera tại `front-left` nhìn chéo về `rear-right`, góc nghiêng xuống `~40°–45°`, chiếu axonometric / near-orthographic, không đảo gương, không ép azimuth cứng.
- **Tham số chiều cao cắt vách gợi ý triển khai `[PROPOSED]`:**
  - Tường xa (tường đặc phía sau–trái và mặt kính ngoại thất phía sau–phải): **Full-Height** (khi không che thông tin không gian trọng yếu).
  - Các tường gần camera (mép trước–trái cửa vào và mép trước–phải dọc Bathroom → Living Area): cắt thấp (**`~15%–20%`**) để lộ rõ lối vào, mặt sàn và ranh giới zone.
  - Vách ngăn nội bộ của `Bathroom`: cắt mức trung bình (**`~35%–40%`**) để giữ dấu hiệu riêng tư mà vẫn đọc rõ đầy đủ thiết bị và không che `Living Area`.
- **Safe Area & Nền:** Toàn bộ khối phòng nằm gọn trong khoảng **`x ∈ [12%, 88%]`, `y ∈ [10%, 88%]`** trên nền tối Obsidian (`#090B10`) đồng bộ Hybrid Luxury; tuyệt đối không vẽ nhãn chữ, số liệu hay pin hotspot trực tiếp trong ảnh.

### 3.2. Room Detail (Ảnh phối cảnh nội thất theo từng khu vực)
- Mỗi khu vực tương tác (`Bedroom`, `Living Area`, `Bathroom`, và optional zones nếu có) sử dụng **1 ảnh nội thất phối cảnh riêng** tạo bằng **Nano Banana** (không bắt buộc có nhiều góc ảnh cho mỗi khu vực trong MVP).
- **Liên tục hợp lý, không ép khớp hình học 1:1:** Phong cách, bảng màu, vật liệu gỗ/đá và ánh sáng ấm (`2700K–3000K`) phải nhất quán với Floor Overview; tuy nhiên ảnh zoom-in Room Detail **không bắt buộc tái dựng chính xác 100% bán kính bo góc hay góc vát ngoại thất của Floor Overview** nếu điều đó làm AI kém ổn định.
- **Tương thích Floor Material Switcher (`OD-05`):** Các ảnh Room Detail thuộc phạm vi đổi vật liệu sàn giữ góc máy ngang tầm mắt (`~1.45m–1.55m`, ống kính `24–28mm` thẳng đứng) với khoảng sàn thông thoáng (`~25%–35%` đáy khung hình).

---

## 4. Quy tắc Hotspot SVG & Đánh giá lại tọa độ `[PROPOSED]`

1. **SVG Polygon chuẩn hóa theo ảnh:** Dùng `<svg viewBox="0 0 100 100" preserveAspectRatio="none">` (hoặc `viewBox="0 0 1920 1080"`) đặt chồng 1:1 lên khung ảnh Floor Overview `16:9` không crop.
2. **Đánh giá lại tọa độ mỗi khi hình học thay đổi:** **Không bao giờ giữ nguyên tọa độ cũ** nếu hình dáng đường bao phòng, tỷ lệ `Width : Depth` hoặc vị trí khu vực thay đổi. Mọi đa giác (4 đỉnh vuông hoặc 5–6 đỉnh ôm theo góc vát/bo ngoài) **chỉ được hiệu chỉnh chính thức sau khi đã chọn ảnh Floor Overview cuối cùng** (`Post-Generation Calibration`).
3. **Không che chi tiết quan trọng của ảnh:** Ở trạng thái nghỉ (default), polygon trong suốt hoặc viền mảnh cực nhẹ; pin/nhãn gọn gàng đặt ở vị trí khoảng thở thoáng (tránh che gối giường, mặt bàn trà hay bồn rửa mặt) và chỉ phát sáng vàng champagne dịu khi hover/focus.
4. **Dữ liệu riêng theo từng tầng — Component dùng chung:** Toàn bộ logic tương tác (`hover`, `focus`, `click`, bàn phím, `aria-live`, chuyển sang Room Detail) dùng chung 1 bộ React component; mỗi Master Floor chỉ khai báo mảng `zones[]` riêng trong `src/data/`.
5. **Tương thích Desktop, Tablet & Mobile:**
   - **Desktop / Laptop (`>= 1024px`):** Khung `16:9` không crop + SVG polygons tương tác đồng bộ 2 chiều với danh sách zone ở Info Rail.
   - **Tablet & Mobile (`<= 1023px`):** Khung `16:9` giữ nguyên toàn bộ mặt bằng (không crop làm lệch tọa độ SVG), pin chạm đạt tối thiểu `44×44px` đi kèm **thanh chọn zone đồng bộ (`min-height: 44px`)** ngay bên dưới ảnh để chạm chính xác bằng một tay.

---

## 5. Khả năng tái sử dụng cho 5 Master Floors & Giới hạn MVP `[PROPOSED]`

| Thành phần | Quy tắc giữ chung (5 Master Floors) | Quy tắc biến thể được phép |
| :--- | :--- | :--- |
| **Camera Orientation Standard `[APPROVED]`** | Dùng chung vị trí camera (`front-left`), hướng nhìn chéo về `rear-right`, góc nghiêng xuống `~40°–45°`, chiếu axonometric / near-orthographic, không đảo gương, bố cục vùng nhất quán. | Mọi ngoại lệ phải có phê duyệt rõ ràng từ chủ dự án (xem Mục 2.8). |
| **Building Geometry** | Đều phản ánh ngôn ngữ mặt đứng NIKO Tower (đố đồng tối, cảm hứng góc bo/vát hoặc nhịp mặt đứng thẳng, cảnh đêm Golden Luxury). | Đường bao mặt ngoài **có thể khác nhau** giữa các Master Floors (Archetype A/B/C) tùy vị trí giả định và phân hạng. |
| **Room Geometry** | Lõi công năng vuông góc, đơn giản; giữ trục tiếp cận rõ ràng (`Entrance/Bathroom` → `Living Area` → `Bedroom` hướng ra mặt ngoài); 3 zone bắt buộc (`Bedroom`, `Living Area`, `Bathroom`). | Tỷ lệ tương đối, bố cục nội thất, bảng vật liệu/màu sắc thay đổi vừa phải theo cá tính từng Master Floor; bổ sung optional zones (`Work & Dining`, `Walk-in Closet`, `Private Lounge`, `Balcony`) chỉ khi phù hợp. |
| **Hotspot System** | Dùng chung 1 bộ React component + SVG overlay + CSS transitions. | Dữ liệu `polygonPoints`, `anchor`, số lượng zone, nhãn tiếng Anh và đường dẫn ảnh Floor Overview / Room Detail quản lý riêng theo từng `masterFloorId`. |
| **Derived Floors** | Tái sử dụng trọn bộ ảnh & cấu hình hotspot của 1 trong 5 Master Floors; giữ riêng `floorId`, `floorNumber` và metadata tầng. | Không tạo ảnh riêng cho Derived Floors; ưu tiên tối giản asset và tránh xây hệ thống tổng quát quá phức tạp vượt nhu cầu MVP. |

---

## 6. Lịch sử thay đổi (Changelog)

| Phiên bản | Trạng thái | Tóm tắt thay đổi chính |
| :--- | :---: | :--- |
| **v1.0** | Historical | Đề xuất ban đầu với hình học chữ nhật đơn giản `Width:Depth = 1:1.75` và hệ tọa độ khởi điểm. |
| **v2.0** | Historical | Phân tách `Building Geometry` và `Room Geometry` thích ứng kiến trúc NIKO Tower; hủy bỏ tiêu chuẩn cứng `1:1.75`; bổ sung Web-Native Interaction & 2.5D Hybrid Building. |
| **v2.1** | Current | Bổ sung mục chuyên biệt **Camera Orientation Standard (`[APPROVED]`)** làm chuẩn mặc định cho `Master 01–05`; loại bỏ thông số cũ `pitch ~38°–42°, azimuth ~35°–40°`; tách bạch rõ quyết định đã duyệt trước đây, chuẩn camera mới duyệt và các giả định thị giác chờ kiểm chứng bằng ảnh. |
