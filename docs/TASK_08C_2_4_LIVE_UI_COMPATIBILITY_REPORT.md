# TASK 08C-2.4 — BÁO CÁO KIỂM TRA TƯƠNG THÍCH GIAO DIỆN THỰC TẾ (LIVE UI COMPATIBILITY CHECK)

- **Ngày thực hiện:** 2026-12-13
- **Trạng thái tổng thể:** **`BLOCKED AT STEP 5 — NOT READY FOR GENERATION (Cần quyết định chính sách về báo giá tường minh "0 credits")`**
  *(Không đánh dấu `READY FOR PROJECT DIRECTOR REVIEW` theo Mục 6 vì Credit Gate hiện hành trả về `CREDIT_QUOTE_INVALID` đối với báo giá thực tế `"Generating will use 0 credits"`.)*
- **Xác nhận an toàn:** **`flow_generate` CHƯA ĐƯỢC GỌI — `Start generation` KHÔNG BỊ NHẤN (`startGenerationClicked: false`) — Số credits tiêu thụ: `0 credits` (số dư trước và sau đều là `1050 credits`).**
- **Không sửa mã nguồn plugin hay dự án website, không cài dependency, không thay đổi cấu hình MCP, không xóa 4 ảnh tham chiếu đã tải lên project Flow.**

---

## 1. SHA-256 & Trạng thái MCP sau Reload (Bước 1 — `PASS`)

- **File kiểm tra:** [flow-driver.mjs](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs)
- **SHA-256 kỳ vọng:** `11C7E8E4D98CF9FE89B67BE795B5BDAFC83A0671EA0D90C188C65932AB9D2F42`
- **SHA-256 thực tế:** `11C7E8E4D98CF9FE89B67BE795B5BDAFC83A0671EA0D90C188C65932AB9D2F42` (**KHỚP 100%**)
- **Cơ chế Reload MCP chính thức:** Gọi `RefreshMcpServers` qua Antigravity Language Server (`localhost:53602`), kiểm tra lại bằng `GetMcpServerStates`.
- **Trạng thái MCP sau reload:**
  - Server: `google-flow_studio` (`v1.0.6`, `C:\Users\ADMIN\.gemini\config\plugins\google-flow\server\index.mjs`)
  - Status: **`MCP_SERVER_STATUS_READY`**
  - Tools: **27 tools** sẵn sàng; không lỗi.

---

## 2. Trạng thái phiên đăng nhập, số dư và hàng đợi (Bước 2 — `PASS`)

Kiểm tra trực tiếp bằng công cụ đọc trạng thái `flow_get_account_status({ refresh: true })` và `flow_list_models({})`:

| Thời điểm kiểm tra | Trạng thái đăng nhập | Tài khoản | Số dư live | Hàng đợi | Active Project |
|---|---|---|---|---|---|
| **Trước kiểm tra UI** (`2026-12-13T03:00:50Z`) | `logged_in` | `nvhlong1807@gmail.com` | **`1050 credits`** *(reset: `2026-12-14T03:00:47Z`)* | `0 running / 0 total` | `Tháng 12 09 - 11:41` (`d490b0c8-1881-4dd5-8781-022e9c9e8944`) |
| **Sau kiểm tra UI** (`2026-12-13T03:07Z`) | `logged_in` | `nvhlong1807@gmail.com` | **`1050 credits`** *(chênh lệch: **`0 credits`**)* | `0 running / 0 total` | `Tháng 12 09 - 11:41` (`d490b0c8-1881-4dd5-8781-022e9c9e8944`) |

- Model `Nano Banana 3` xác nhận khả dụng. Không gặp login wall, 2FA hay CAPTCHA (`authCheck.blocked = false`, `recaptchaReady = true`).

---

## 3. Cấu hình Composer thực tế (Bước 3 — `PASS`)

Kiểm tra trực tiếp trên `https://flow.google.com/project/d490b0c8-1881-4dd5-8781-022e9c9e8944?hl=en` bằng kịch bản dry-run không có nút submit ([live_ui_compat_check.mjs](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/scratch/live_ui_compat_check.mjs)):

| Tham số | Yêu cầu đã duyệt | Thực tế xác nhận trên Live UI | Kết quả |
|---|---|---|---|
| **Composer Mode** | `Classic Composer` | `classic` | **PASS** |
| **Ngôn ngữ trang (`html[lang]`)** | `?hl=en` | `en` *(giao diện hiển thị tiếng Anh chuẩn dù tên project tiếng Việt)* | **PASS** |
| **Mode** | `Image` | `Image` (`modeImage: true`) | **PASS** |
| **Model** | `Nano Banana 3` | `🍌 Nano Banana 3` (`model: true`) | **PASS** |
| **Aspect Ratio** | `16:9` | `16:9` (`aspectRatio: true`) | **PASS** |
| **Resolution** | `2K` | `2k` (`resolution: true`) | **PASS** |
| **Thinking Level** | `Medium` | `Medium` (*Balanced depth*, `thinking: true`) | **PASS** |
| **Image Count** | `1` | `x1` (`count: true`) | **PASS** |
| **Active Project** | Giữ nguyên project hiện tại | `Tháng 12 09 - 11:41` (`d490b0c8-1881-4dd5-8781-022e9c9e8944`) | **PASS** |

*(Lưu ý: Bước điền text prompt từ `MASTER_01_NANOBANANA_GENERATION_BRIEF.md` chưa thực hiện vì tiến trình dừng đúng quy tắc ngay khi Bước 5 bị Credit Gate chặn; 4 ảnh tham chiếu đã upload vẫn được giữ nguyên trong project Flow, không xóa.)*

---

## 4. Kết quả Reference Upload & Đếm Chip trên Live DOM (Bước 4 — `PASS`)

### 4.1. Cấu trúc DOM thực tế của chip đính kèm trong `flow-prompt-box`
Quan sát trực tiếp trên live DOM Google Flow xác nhận cơ chế `FIX-02` hoạt động **khớp tuyệt đối 1-1** (không đếm trùng cha–con, không nhận nhầm ảnh trang trí hay nút action):
- Mỗi ảnh tham chiếu được render thành đúng **01 phần tử gốc** `<flow-ingredient-chip class="reference-ingredient-chip">` (nằm trong `<flow-ingredient-bar>`), chứa `<flow-image-ingredient-chip>` → `<button class="chip-container"><div class="chip-image-wrapper"><img class="chip-image" alt="Ingredient image" src="https://flow.google.com/asb/..."></div></button>`.
- Hàm `inspectAttachmentChips(page)` từ `server/flow-driver.mjs` trả về `count === rawMatchedCount` ở mọi bước (`0 → 1 → 2 → 3 → 4`).

### 4.2. Chi tiết từng lần upload (4/4 ảnh tham chiếu chính)

- **Số chip ban đầu (`initialChips`):** `0` (`verifiable: true`, `rawMatchedCount: 0`, `imgCount: 0`).

| Thứ tự | Tên file & Đường dẫn đã xác minh | RPC `maseQ` | Chip trước | Chip sau | `rawMatchedCount` | `imgCount` trong prompt box | URL asset riêng biệt trên Flow (`/asb/...`) |
|:-:|:--|:-:|:-:|:-:|:-:|:-:|:--|
| **1** | `p_4.jpg` ([p_4.jpg](file:///D:/Hotel%20web/niko-tower-hotel/references/niko-tower/exterior/facade/p_4.jpg)) | HTTP `200` (`ok`) | `0` | **`1`** (`+1`) | `1` | `1` | `.../asb/AEOJRHfolXbZVRCqgtnX31DdjGw0FfLgmTtYtlJB29pH6puHHMZO3TtsfmLHXT` |
| **2** | `935832215_1720617346517234_3180555644573668766_n.jpg` ([top-down](file:///D:/Hotel%20web/niko-tower-hotel/references/niko-tower/exterior/top-down/935832215_1720617346517234_3180555644573668766_n.jpg)) | HTTP `200` (`ok`) | `1` | **`2`** (`+1`) | `2` | `2` | `.../asb/AEOJRHeZsLBL8j2ojimHecPeO6go-pAEc6dLgQpcuUba8yyxrYT3ZuXA1wdvNS` |
| **3** | `p_27.jpg` ([p_27.jpg](file:///D:/Hotel%20web/niko-tower-hotel/references/niko-tower/architecture/materials/p_27.jpg)) | HTTP `200` (`ok`) | `2` | **`3`** (`+1`) | `3` | `3` | `.../asb/AEOJRHdkJ5ZrnYUU-Vzu3KQtcdWnzAIDLIPzNqbvuif-lYxjmG61SeynknY2GL` |
| **4** | `p_37.jpg` ([p_37.jpg](file:///D:/Hotel%20web/niko-tower-hotel/references/niko-tower/architecture/materials/p_37.jpg)) | HTTP `200` (`ok`) | `3` | **`4`** (`+1`) | `4` | `4` | `.../asb/AEOJRHfeiHgNWumoAQLix7wfuKfRuYLunDZcwtQhz0jN1xfjFEr9Anm1h-huCs` |

- **Tổng chip cuối (`finalChips`):** **`4`** (`initial 0 + 4 = 4`, `verifiable: true`, `rawMatchedCount: 4`).
- Xác minh trực quan trên ảnh chụp màn hình [live_check_02_after_4_uploads.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/live_check_02_after_4_uploads.png): cả 4 ảnh đúng nội dung (mặt đứng NIKO Tower, ảnh đêm top-down, nội thất phòng ngủ, vật liệu đá/gỗ) hiển thị đầy đủ thành 4 chip trong Composer.

---

## 5. Đọc Credit Quote thực tế & Kết quả Credit Gate (Bước 5 — `FAIL` / Dừng Fail-Closed)

### 5.1. Nguyên văn báo giá và nguồn DOM thực tế sau khi upload đủ 4 ảnh
- **Nguồn DOM chuyên dụng (Dedicated selector):**
  - Tag/Class: `<flow-credit-cost-label class="settings-credit-cost">` → `<span class="credit-cost-label"><span>Generating will use <a class="credit-cost-link">0 credits</a></span></span>`
  - **Nguyên văn nội dung (verbatim):** **`"Generating will use 0 credits"`**
- **Toàn văn Settings overlay (`.cdk-overlay-pane`):**
  ```text
  image
  Image
  videocam
  Video
  16:9
  arrow_drop_down
  🍌 Nano Banana 3
  arrow_drop_down
  1k
  2k
  Thinking level
  Low
  Medium
  High
  Balanced depth
  x1
  x2
  x3
  x4
  Generating will use 0 credits
  ```
- **Ghi nhận quan trọng:** Giá trị `"Generating will use 0 credits"` xuất hiện nhất quán cả trước upload lẫn sau khi upload đủ 4 ảnh tham chiếu, không có dấu hiệu đơn giá (`per image`), phụ phí (`+`), khoảng giá hay ước lượng. Mức `0 credits` nằm trong giới hạn ngân sách (`100 credits`) và nhỏ hơn số dư hiện tại (`1050 credits`).

### 5.2. Kết quả chạy thực tế Parser & Credit Gate hiện hành (`11C7E8E4...`)
- **`readCreditQuoteFromOverlay(page)` trả về:**
  ```json
  {
    "status": "invalid",
    "quote": null,
    "unit": null,
    "locale": null,
    "reason": "unrecognized_or_ambiguous_credit_label",
    "raw": "Generating will use 0 credits",
    "warningVisible": false
  }
  ```
- **`evaluateCreditGate({ composerMode: "classic", quoteResult, maxCredits: 100, liveCredits: 1050 })` trả về:**
  - **`ok: false`**
  - **Mã lỗi:** **`CREDIT_QUOTE_INVALID`**
  - **Thông báo:** `Fail-Closed Credit Gate: invalid or ambiguous post-upload credit quote (unrecognized_or_ambiguous_credit_label: "Generating will use 0 credits"). Generation aborted before Start generation.`

### 5.3. Phân tích nguyên nhân (Vì sao dừng tại Bước 5)
1. Theo yêu cầu cứng ở Task 08C-2.1 (`0 < quote <= 100`, chặn mọi số `<= 0`) và Task 08C-2.3 (`STRICT_TOTAL_COST_EN_RE` yêu cầu `[1-9]\d*` và `parseNumericCreditToken` từ chối `0`), Credit Gate hiện tại **từ chối tường minh chuỗi `"Generating will use 0 credits"`** để ngăn nguy cơ hiểu nhầm `null` thành `0`.
2. Trên tài khoản Google Flow thực tế (`nvhlong1807@gmail.com`), cấu hình **Nano Banana 3 / Image / 2k / 16:9 / Medium / x1 + 4 reference images** đang được Google Flow báo giá hợp lệ là **`0 credits`** (nằm trong hạn mức gói tài khoản không trừ credit).
3. Hệ quả vận hành:
   - **Điểm tốt:** Credit Gate đã chứng minh hoạt động **Fail-Closed thực sự trên trình duyệt live**, dừng ngay lập tức trước khi nhập prompt hay nhấn `Start generation`.
   - **Điểm chặn hiện tại:** Nếu gọi `flow_generate` với bản `flow-driver.mjs` hiện hành (`11C7E8E4...`), lệnh tạo ảnh Master 01 sẽ **bị chặn 100%** với lỗi `CREDIT_QUOTE_INVALID` dù chi phí Google Flow báo là `0 credits`.

*(Lưu ý minh bạch theo Mục 2 Bước 5: `maxCredits` là cơ chế guard phía client của plugin, **không phải** hard cap được Google bảo đảm ở phía server; không có tuyên bố bảo đảm tuyệt đối về mức trừ credits phía máy chủ Google Flow.)*

---

## 6. Bảng tổng hợp PASS / FAIL / NOT VERIFIED

| Bước / Hạng mục | Phân loại | Bằng chứng |
|---|---|---|
| **Bước 1 — SHA-256 & Reload MCP (`google-flow_studio`)** | **PASS** | SHA-256 khớp `11C7E8E4...`; `RefreshMcpServers` thành công; `MCP_SERVER_STATUS_READY` (27 tools). |
| **Bước 2 — Phiên đăng nhập, số dư & hàng đợi** | **PASS** | `logged_in` (`nvhlong1807@gmail.com`), `1050 credits` trước & sau, queue `0/0`, `Nano Banana 3` sẵn sàng. |
| **Bước 3 — Cấu hình Classic Composer** | **PASS** | `composerMode: classic`, `lang=en`, chọn đủ `Image / Nano Banana 3 / 16:9 / 2k / Medium / x1` (xác nhận trên ảnh chụp màn hình). |
| **Bước 4 — Reference Upload (4 ảnh) & đếm chip top-level** | **PASS** | `initialChips: 0` → `1` → `2` → `3` → `4` (`maseQ HTTP 200` cả 4 ảnh; 4 thẻ `<flow-ingredient-chip>` khớp 1-1; không đếm trùng). |
| **Bước 5 — Credit Quote Parser & Credit Gate** | **FAIL** | Live DOM hiển thị tường minh `"Generating will use 0 credits"` từ `<flow-credit-cost-label class="settings-credit-cost">`; parser hiện tại yêu cầu `quote > 0` nên chặn với `CREDIT_QUOTE_INVALID`. |
| **Chèn Prompt vào Composer (chưa submit)** | **NOT VERIFIED** | Dừng đúng quy tắc tại Bước 5 trước khi điền prompt (`promptFilled` chưa chạy). |
| **Độ khớp trừ credit phía máy chủ Google Flow** | **NOT VERIFIED** | Không chạy `flow_generate`; không có server-side hard cap từ Google Flow. |
| **Cam kết 0 submit / 0 credits tiêu thụ** | **PASS** | `flow_generate` không được gọi; `startGenerationClicked: false`; số dư sau kiểm tra vẫn là `1050 credits`; queue `0/0`. |

---

## 7. Ảnh chụp màn hình & Log bằng chứng

1. **Settings Composer đã cấu hình đúng (`Image`, `16:9`, `Nano Banana 3`, `2k`, `Medium`, `x1`):** [live_check_01_settings_configured.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/live_check_01_settings_configured.png)
2. **Sau khi upload đủ 4 ảnh tham chiếu (hiển thị 4 chip rõ nét trong Composer):** [live_check_02_after_4_uploads.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/live_check_02_after_4_uploads.png)
3. **Settings overlay mở lại sau upload 4 ảnh — hiển thị nguyên văn `"Generating will use 0 credits"`:** [live_check_03_post_upload_credit_quote.png](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/live_check_03_post_upload_credit_quote.png)
4. **Dữ liệu DOM & log JSON đầy đủ:** [live_ui_compat_result.json](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/scratch/live_ui_compat_result.json)

---

## 8. Đề xuất bước tiếp theo cho Project Director (Không tự ý sửa mã nguồn)

Do toàn bộ luồng MCP, đăng nhập, cấu hình Classic Composer và upload 4/4 ảnh tham chiếu đã đạt **PASS 100% trên Live UI**, điểm nghẽn duy nhất là chính sách đối với báo giá tường minh **`"Generating will use 0 credits"`** từ `<flow-credit-cost-label class="settings-credit-cost">`:

- **Đề xuất:** Project Director phê duyệt một bản điều chỉnh hẹp trong duy nhất `server/flow-driver.mjs` để cho phép **`quote === 0`** **CHỈ KHI** số `0` được đọc tường minh từ cụm báo giá đầy đủ (`"Generating will use 0 credits"` / `"0 credits"` trên dedicated `<flow-credit-cost-label>`), trong khi **vẫn giữ chặn Fail-Closed tuyệt đối** đối với `quote === null`, chuỗi thiếu/mơ hồ, số âm, `080`, đơn giá, phụ phí, ước lượng và `quote > maxCredits` (chuyển điều kiện hợp lệ từ `0 < quote <= maxCredits` sang `0 <= quote <= maxCredits` với nguồn tường minh, tuyệt đối không quy `null` thành `0`).

**Đang dừng tại đây** để Project Director đánh giá báo cáo Task 08C-2.4 và quyết định bước tiếp theo.
