# TASK 08C-2.1 — BÁO CÁO HARDENING GOOGLE FLOW CREDIT GATE (FAIL-CLOSED)

- **Ngày thực hiện:** 2026-12-13
- **Phạm vi:** Sửa cục bộ cơ chế kiểm soát `maxCredits` trong plugin `google-flow` từ **Fail-Open** sang **Fail-Closed** và kiểm thử cô lập (mock/stub).
- **Trạng thái thực thi tạo ảnh:** **KHÔNG gọi `flow_generate` — KHÔNG tạo job thật — KHÔNG tiêu thụ credits (`0 credits`).**
- **Điểm dừng:** Dừng hoàn toàn sau kiểm thử để Project Director đánh giá trước khi giao nhiệm vụ tạo ảnh Master 01.

---

## 1. File đã chỉnh sửa & Trạng thái sao lưu

### 1.1. File trong plugin cục bộ (duy nhất 01 file mã nguồn)
- **Thư mục plugin:** `C:\Users\ADMIN\.gemini\config\plugins\google-flow`
- **Git branch & commit gốc:** `main` @ `a536cc64bb4dc5d486ed583b228b48ba371ae3c4` (`v1.0.6`)
- **File đã chỉnh sửa:** [flow-driver.mjs](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs) (`+472 / -69` dòng theo `git diff --stat`)
- **SHA-256 trước khi sửa:** `8F2546B38D2685292C22F6A33F51B24243AC6F0DC235EFE784572C7D71FA0525`
- **SHA-256 sau khi sửa:** `B35E0C8F640E3D4EC994C4CF932BDF73A1A8A270734495B2B7A4442ED67B6E73`
- **Git status plugin trước khi sửa:** `M package-lock.json` *(phát sinh từ bước cài đặt `npm install --omit=dev` ở Task 08C-1.2, giữ nguyên không đụng tới)*
- **Git status plugin sau khi sửa:**
  - `M package-lock.json` *(không đổi)*
  - `M server/flow-driver.mjs` *(duy nhất file sửa trong Task 08C-2.1)*
- **Không cập nhật phiên bản plugin, không cài thêm dependency, không sửa module khác trong plugin.**

### 1.2. File sao lưu nguyên trạng
- **Đường dẫn backup:** [flow-driver.mjs.a536cc64.bak](file:///C:/Users/ADMIN/.gemini/antigravity/plugin_data/google-flow/backups/flow-driver.mjs.a536cc64.bak)
- **SHA-256 file backup:** `8F2546B38D2685292C22F6A33F51B24243AC6F0DC235EFE784572C7D71FA0525` *(khớp 100% với bản gốc trước khi chỉnh sửa)*

### 1.3. File liên quan ngoài plugin
- **Script test cô lập (scratch, không ghi vào plugin hay repo website):** [credit-gate.test.mjs](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/scratch/credit-gate.test.mjs)
- **Báo cáo (tài liệu dự án):** [TASK_08C_2_1_CREDIT_GATE_HARDENING_REPORT.md](file:///D:/Hotel%20web/niko-tower-hotel/docs/TASK_08C_2_1_CREDIT_GATE_HARDENING_REPORT.md)
- **Source code / assets / package của website NIKO TOWER HOTEL:** Không thay đổi.

---

## 2. Cơ chế Credit Gate: Trước và Sau khi sửa

| Hạng mục | Trước khi sửa (Fail-Open — `a536cc64`) | Sau khi sửa (Fail-Closed — Task 08C-2.1) |
|---|---|---|
| **Yêu cầu `job.maxCredits`** | Không bắt buộc; `null` bỏ qua kiểm tra | Bắt buộc truyền số nguyên dương (`> 0`) trực tiếp theo từng job; thiếu hoặc sai định dạng → chặn sớm (`CREDIT_BUDGET_REQUIRED`), không dùng fallback |
| **Composer Mode** | Nếu `composerMode === "agent_only"`, bỏ qua toàn bộ khối `if (composerMode === "classic")` và vẫn chạy xuống `Start generation` | Bắt buộc `composerMode === "classic"`; bất kỳ chế độ nào khác (`agent_only`, v.v.) → dừng ngay (`COMPOSER_MODE_UNSUPPORTED`) trước cấu hình, upload và submit |
| **Thứ tự Upload & Đọc báo giá** | Đọc báo giá ở Bước 3 **trước** khi upload ảnh tham chiếu (Bước 4) | **Bước 3a:** cấu hình model/tham số → **Bước 4:** upload đủ ảnh tham chiếu & xác minh đủ số chip → **Bước 4.5:** mở lại Settings overlay đọc báo giá **sau upload** và quyết định Credit Gate → **Bước 5:** chỉ nhập prompt & nhấn `Start generation` khi đã qua gate |
| **Xác minh Upload ảnh tham chiếu** | Bỏ qua nếu RPC `maseQ` timeout (`null`); chỉ kiểm tra `chipCount === 0` (thiếu ảnh như 3/4 vẫn lọt) | Yêu cầu `maseQ` RPC trả về phản hồi hợp lệ (`ok()`), chip tăng sau từng ảnh, không còn spinner/busy (`aria-busy`, `mat-progress-spinner`), và số chip đính kèm cuối cùng phải `>= expectedCount` (đủ 4/4). Thất bại → chặn (`REFERENCE_UPLOAD_INCOMPLETE`) |
| **Khi `quote === null`** | Khối `if (quote !== null)` bị bỏ qua âm thầm, tiếp tục bấm `Start generation` | Chặn tuyệt đối (`CREDIT_QUOTE_UNAVAILABLE`). Không bao giờ coi `null` là `0 credits` |
| **Khi `quote` không hợp lệ / mơ hồ** | Regex cũ `/\b(\d+)\s*credits?\b/i` dễ cắt cụt số có dấu phẩy (`1,050` → `50`), nhận nhầm số âm/thập phân/khoảng giá hoặc số dư tài khoản (`remaining`) | Tách riêng nhãn chuyên dụng (`flow-credit-cost-label, .settings-credit-cost`) và container; loại trừ ngữ cảnh số dư (`remaining/balance/còn lại/số dư`); chặn số `<= 0`, số âm, số thập phân, khoảng giá (`50-80`), ước lượng (`~80`, `up to`), thiếu/sai đơn vị (`80`, `80 tokens`, `80 điểm`), xung đột nhiều giá → chặn (`CREDIT_QUOTE_INVALID`) |
| **Ngôn ngữ EN / VI** | Chỉ khớp regex tiếng Anh đơn giản | Hỗ trợ EN chuẩn (kể cả ngăn cách hàng nghìn `1,050 credits` → `1050` để chặn vượt ngân sách thay vì cắt thành `50`) và cụm chi phí VI số nguyên dương rõ đơn vị (`tín dụng`, `điểm tín dụng`). Mọi dấu phân cách mơ hồ ở VI (`1.050 tín dụng`, `80,5 tín dụng`) hoặc đơn vị lạ (`điểm`) đều bị chặn Fail-Closed (`CREDIT_QUOTE_INVALID`) |
| **Ngưỡng ngân sách** | Chỉ kiểm tra `quote > maxCredits` nếu `quote !== null` | Chỉ cho phép đi tiếp khi xác minh đồng thời: `composerMode === "classic"`, `0 < quote <= maxCredits` (số nguyên dương), `quote <= liveCredits` (nếu có số dư), `!warningVisible` |

---

## 3. Các thay đổi code quan trọng trong `server/flow-driver.mjs`

1. **Bộ phân tích báo giá chặt (`parseCreditQuoteFromTexts`, `parseNumericCreditToken`, `parseSingleCreditLine`)** — [flow-driver.mjs](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L394-L641):
   - Tách riêng nguồn text từ dedicated selector (`flow-credit-cost-label, .settings-credit-cost`) và container tổng quát (`.cdk-overlay-pane, flow-prompt-box`).
   - Chỉ chấp nhận dạng `<N> credits` / `<N> tín dụng` đứng một mình khi nằm trong dedicated selector; trong container tổng quát bắt buộc đi kèm cụm ngữ cảnh chi phí (`Generating will use`, `will use`, `Uses`, `Cost:`, `Tạo sẽ sử dụng`, `Sẽ sử dụng`, `Sẽ dùng`, `Sử dụng`, `Chi phí:`, `Tiêu tốn`).
   - Loại trừ các dòng số dư (`remaining`, `left`, `balance`, `available`, `còn lại`, `số dư`, `khả dụng`).
   - Chặn tuyệt đối các mẫu rủi ro: khoảng giá (`50-80`, `50 to 80`, `50 đến 80`), số xấp xỉ (`~`, `≈`, `up to`, `khoảng`, `tối đa`), số âm, số `0`, số thập phân (`80.5`, `80,5`), dấu phân cách mơ hồ ở tiếng Việt (`1.050 tín dụng`), thiếu/sai đơn vị, và nhiều báo giá mâu thuẫn nhau trong cùng overlay.
   - Đảm bảo số hàng nghìn tiếng Anh (`1,050 credits`) được phân tích thành `1050` thay vì bị cắt cụt thành `50`.

2. **Bộ đánh giá Credit Gate thuần (`resolveMaxCreditsBudget`, `evaluateCreditGate`, `readCreditQuoteFromOverlay`)** — [flow-driver.mjs](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L643-L761):
   - Phân biệt rõ ràng 6 mã lỗi chặn trước `Start generation`:
     - `CREDIT_BUDGET_REQUIRED`: `job.maxCredits` thiếu, `null`, `<= 0` hoặc không phải số nguyên dương.
     - `COMPOSER_MODE_UNSUPPORTED`: `composerMode !== "classic"` (ví dụ `agent_only`).
     - `REFERENCE_UPLOAD_INCOMPLETE`: upload RPC `maseQ` timeout/lỗi HTTP, spinner chưa dừng, hoặc số chip xác nhận `< expectedCount`.
     - `CREDIT_QUOTE_UNAVAILABLE`: không đọc được báo giá sau upload (`quote === null`) hoặc không mở lại được Settings overlay sau upload.
     - `CREDIT_QUOTE_INVALID`: báo giá `<= 0`, sai định dạng, thiếu/sai đơn vị, mơ hồ hoặc xung đột.
     - `CREDIT_CAP_EXCEEDED`: báo giá hợp lệ nhưng `quote > maxCredits` (ví dụ `101 > 100`).
     - `INSUFFICIENT_CREDITS`: `quote > liveCredits` hoặc trang Flow hiển thị cảnh báo thiếu credit (`warningVisible`).

3. **Siết xác minh upload ảnh tham chiếu (`uploadSingleFileViaTrigger`, `uploadReferenceFiles`)** — [flow-driver.mjs](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L763-L995):
   - Nếu `uploadRpcPromise` trả về `null` (timeout) hoặc `!uploadRes.ok()` → ném `REFERENCE_UPLOAD_INCOMPLETE`.
   - Sau từng file, xác minh `afterChipCount > beforeChipCount`; nếu không tăng → ném `REFERENCE_UPLOAD_INCOMPLETE`.
   - Sau vòng lặp upload, kiểm tra không còn trạng thái bận (`[aria-busy='true']`, `.uploading`, `mat-progress-spinner`, `[role='progressbar']`) và xác minh đồng thời `finalChipCount >= expectedCount` và `attachedDelta >= expectedCount`.

4. **Tái cấu trúc trình tự trong `executeFlowGeneration`** — [flow-driver.mjs](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L1081-L1383):
   - Pre-flight gọi `resolveMaxCreditsBudget(job.maxCredits)` ngay đầu hàm (chặn sớm trước khi thao tác trình duyệt).
   - **Bước 3:** Chuyển Classic Composer và kiểm tra `composerMode === "classic"` (nếu không → dừng ngay). Mở Settings overlay chọn model/tham số rồi đóng trong khối `finally`. Không dùng báo giá trước upload làm căn cứ cuối cùng.
   - **Bước 4:** Xóa prompt cũ, upload toàn bộ `totalFiles` ảnh tham chiếu, xác minh `uploadResult.attachedCount >= totalFiles`.
   - **Bước 4.5 (Post-Upload Fail-Closed Credit Gate):** Mở lại Settings overlay sau upload, gọi `readCreditQuoteFromOverlay(page)`, chạy `evaluateCreditGate(...)`, và luôn đóng overlay trong `finally`.
   - **Bước 5:** Chỉ khi Bước 4.5 trả về `approved: true` mới điền prompt và nhấn nút `Start generation`.

---

## 4. Kết quả kiểm thử (Cô lập — Không gọi Google Flow thật)

### 4.1. Kiểm tra Syntax & Import
- Lệnh: `node --check server/flow-driver.mjs` và `node --check server/index.mjs`
- Kết quả: **PASS** (exit code `0`, không có lỗi cú pháp hay import).

### 4.2. Kết quả 10 tình huống bắt buộc (Mục 5) + 3 nhóm test bổ sung
Chạy qua `node --test` trên [credit-gate.test.mjs](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/scratch/credit-gate.test.mjs) với mock `page`, `browserMgr`, `store` và 4 file PNG tạm: **13/13 PASS (0 fail, 530.9ms)**.

| # | Tình huống kiểm thử | Mã lỗi / Trạng thái trả về | `startBtnClicked` | Kết quả |
|---|---|---|---|---|
| 1 | Classic Composer, quote `80` (`maxCredits: 100`) | Cho phép qua Credit Gate (`creditsCost: 80`, mở Settings 2 lần trước & sau upload) | `true` | **PASS** |
| 2 | Classic Composer, quote `100` (biên `== 100`) | Cho phép qua Credit Gate (`creditsCost: 100`) | `true` | **PASS** |
| 3 | Classic Composer, quote `101` (`> 100`) | Chặn — `CREDIT_CAP_EXCEEDED` | `false` | **PASS** |
| 4 | Quote bằng `null` (không có báo giá trong UI) | Chặn — `CREDIT_QUOTE_UNAVAILABLE` | `false` | **PASS** |
| 5 | Quote không hợp lệ (11 biến thể: `0 credits`, `-10 credits`, `80.5 credits`, `50-80 credits`, `~80 credits`, `80` thiếu đơn vị, `80 tokens`, `1.050 tín dụng`, `80,5 tín dụng`, `80 điểm`, xung đột `40` vs `80`) | Chặn cả 11/11 biến thể — `CREDIT_QUOTE_INVALID` | `false` (11/11) | **PASS** |
| 6 | Agent-only Composer (`composerMode === "agent_only"`) | Chặn ngay trước upload — `COMPOSER_MODE_UNSUPPORTED` (`uploadCalls: 0`) | `false` | **PASS** |
| 7 | Upload chưa hoàn tất (3 biến thể: `maseQ` timeout `null`, HTTP `500`, spinner bận không tắt) | Chặn cả 3/3 biến thể — `REFERENCE_UPLOAD_INCOMPLETE` | `false` (3/3) | **PASS** |
| 8 | Upload thiếu ảnh tham chiếu (gửi 4 ảnh, chỉ gắn 3 chip hoặc tụt xuống 3 chip sau vòng lặp) | Chặn cả 2/2 biến thể — `REFERENCE_UPLOAD_INCOMPLETE` | `false` (2/2) | **PASS** |
| 9 | Báo giá thay đổi sau upload: (9a) `40 → 120`; (9b) `120 → 80` | (9a) Chặn `CREDIT_CAP_EXCEEDED`; (9b) Cho phép `creditsCost: 80` — chứng minh quyết định chỉ dựa trên giá **sau upload** | (9a) `false` / (9b) `true` | **PASS** |
| 10 | Không xác định được giá sau upload (trước upload là `80`, sau upload mất quote hoặc lỗi mở lại Settings overlay) | Chặn cả 2/2 biến thể — `CREDIT_QUOTE_UNAVAILABLE` (không tái sử dụng báo giá cũ `80`) | `false` (2/2) | **PASS** |
| E1 | Thiếu / sai `job.maxCredits` (`null`, `undefined`, `0`, `-50`, `100.5`, `"abc"`) dù `settings.maxCreditsPerJob = 100` | Chặn — `CREDIT_BUDGET_REQUIRED` (không fallback) | `false` | **PASS** |
| E2 | Số hàng nghìn EN `"Generating will use 1,050 credits"` | Parse thành `1050` (không bị cắt thành `50`) → Chặn `CREDIT_CAP_EXCEEDED` | `false` | **PASS** |
| E3 | Tiếng Việt hợp lệ (`"Tạo sẽ sử dụng 80 tín dụng"`), loại trừ dòng số dư (`"Balance: 80 credits remaining"`, `"Số dư còn lại 80 tín dụng"`), văn bản UI không liên quan có từ `"uses"` | Đúng ngữ nghĩa từng trường hợp, không false-positive | N/A (unit parser) | **PASS** |

### 4.3. Kiểm tra hồi quy test sẵn có của plugin
Chạy `store.test.mjs`, `browser-protocol.test.mjs`, `ui-render.test.mjs`, `updater.test.mjs`:
- **27/31 PASS** (toàn bộ test về `FlowJobRunner`, `FlowStore`, `parseBatchExecuteResponse`, `updater`, static CSP đều PASS).
- **4 test fail đều là hạn chế môi trường Windows có sẵn ở các file test không đụng tới:**
  - 2 test gọi `fs.symlinkSync` gặp `EPERM` do Windows không bật quyền tạo symlink (`browser-protocol.test.mjs:184`, `store.test.mjs:432`).
  - 1 test `saveMediaCopy` so khớp `HOME/Downloads` kiểu POSIX trên Windows (`store.test.mjs:381`).
  - 1 test `ui-render.test.mjs:312` yêu cầu binary Chromium trong `~/.cache/ms-playwright`.

---

## 5. Bằng chứng không thể nhấn `Start generation` khi bị chặn

### 5.1. Bằng chứng luồng điều khiển (Control-Flow Invariant)
Trong [executeFlowGeneration](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L1081-L1477):
1. Thao tác `startBtn.click()` nằm ở **Bước 5** ([flow-driver.mjs](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L1477)), đặt **sau** cả 4 chốt chặn ném ngoại lệ (`throw new FlowBrowserError(...)`):
   - Chốt 1: `resolveMaxCreditsBudget(job.maxCredits)` (dòng 1085).
   - Chốt 2: `if (composerMode !== "classic") throw ...` (dòng 1216).
   - Chốt 3: `uploadReferenceFiles(...)` + kiểm tra `uploadResult.attachedCount >= totalFiles` (dòng 1337–1353).
   - Chốt 4 (Bước 4.5): mở lại Settings overlay sau upload → `readCreditQuoteFromOverlay(page)` → `evaluateCreditGate(...)` (dòng 1358–1382).
2. **Không có bất kỳ khối `try/catch` nào nuốt lỗi** của Chốt 1–4; khối `finally` chỉ gọi `closeSettingsOverlay(page)` rồi cho lỗi lan truyền ra `FlowJobRunner` để đánh dấu job `failed`.
3. Do đó, nếu bất kỳ điều kiện nào trong 4 chốt chặn thất bại (`quote === null`, `quote` không hợp lệ, `quote > maxCredits`, `composerMode !== "classic"`, upload chưa xong/thiếu ảnh), hàm **bắt buộc thoát bằng ngoại lệ trước khi tới dòng điền prompt và `startBtn.click()`**.

### 5.2. Bằng chứng thực nghiệm từ Test Harness
Trong toàn bộ các tình huống bị chặn (Cases 3, 4, 5 [11 biến thể], 6, 7 [3 biến thể], 8 [2 biến thể], 9a, 10 [2 biến thể], E1 [6 biến thể], E2), mọi assertion sau đây đều đạt 100%:
- `assert.equal(h.getMetrics().startBtnClicked, false)`
- `assert.equal(h.getMetrics().promptInserted, false)`

---

## 6. Hướng dẫn khôi phục file backup

Nếu cần khôi phục `server/flow-driver.mjs` về nguyên trạng commit `a536cc64bb4dc5d486ed583b228b48ba371ae3c4`:

### Cách 1 — Khôi phục từ file backup cục bộ (PowerShell)
```powershell
Copy-Item `
  -Path "C:\Users\ADMIN\.gemini\antigravity\plugin_data\google-flow\backups\flow-driver.mjs.a536cc64.bak" `
  -Destination "C:\Users\ADMIN\.gemini\config\plugins\google-flow\server\flow-driver.mjs" `
  -Force
(Get-FileHash -Path "C:\Users\ADMIN\.gemini\config\plugins\google-flow\server\flow-driver.mjs" -Algorithm SHA256).Hash
# Kỳ vọng: 8F2546B38D2685292C22F6A33F51B24243AC6F0DC235EFE784572C7D71FA0525
```

### Cách 2 — Khôi phục bằng Git trong thư mục plugin
```powershell
git -C "C:\Users\ADMIN\.gemini\config\plugins\google-flow" checkout -- server/flow-driver.mjs
```

---

## 7. Các giới hạn còn tồn tại của plugin và Google Flow

Báo cáo này **không tuyên bố bảo đảm chi phí tuyệt đối 100%** vì các giới hạn kiến trúc khách quan sau:

1. **Không có cơ chế giới hạn credit phía máy chủ (Server-Side Hard Cap):**
   Google Flow không cung cấp tham số API `maxCredits`. Credit Gate là cơ chế kiểm soát phía client dựa trên dữ liệu báo giá hiển thị trên giao diện web (DOM) của Google Flow trước khi nhấn `Start generation`. Nếu máy chủ Google Flow tính phí thực tế khác với con số hiển thị trên UI tại thời điểm bấm nút, client không thể ngăn sai lệch phía server.
2. **Chưa xác minh trực tiếp (Live DOM) định dạng báo giá thực tế trên Google Flow sau khi upload 4 ảnh:**
   Nhiệm vụ này không gọi Google Flow để bảo toàn `0 credits`. Dù `flow-driver.mjs` điều hướng với `?hl=en`, cấu trúc DOM thực tế của Google Flow (selector `flow-credit-cost-label` / `.settings-credit-cost`, hoặc giao diện tiếng Việt nếu tài khoản ghi đè `?hl=en`) vẫn có thể khác với giả định hiện tại. Trong trường hợp UI thay đổi selector hoặc định dạng câu chữ, bản sửa mới sẽ **Fail-Closed** (từ chối chạy và báo lỗi `CREDIT_QUOTE_UNAVAILABLE` / `CREDIT_QUOTE_INVALID`) thay vì cho lọt.
3. **Bắt buộc Reload MCP Server trước khi chạy job thật:**
   Tiến trình MCP `google-flow_studio` đang chạy trong Antigravity đã nạp bản `flow-driver.mjs` cũ vào bộ nhớ ESM. Trước khi thực hiện bất kỳ lệnh `flow_generate` nào sau này, cần **Reload MCP Server (`/mcp`) hoặc khởi động lại Antigravity** để nạp mã nguồn đã harden.
4. **Ràng buộc `job.maxCredits` bắt buộc trên mọi job:**
   Do cơ chế mới yêu cầu truyền `maxCredits` trực tiếp cho từng job (không fallback sang `settings.maxCreditsPerJob`), mọi lời gọi `flow_generate` không kèm `maxCredits` sẽ bị chặn sớm (`CREDIT_BUDGET_REQUIRED`).
5. **Tính năng tự động cập nhật plugin (`apply_plugin_update`):**
   Do `server/flow-driver.mjs` có thay đổi cục bộ (`dirty worktree`), cơ chế auto-update của plugin sẽ từ chối chạy để tránh ghi đè patch. Khi muốn nâng cấp plugin trong tương lai, cần khôi phục bản gốc theo Mục 6 trước khi cập nhật.
