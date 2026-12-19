# TASK 08C-2.3 — BÁO CÁO KHẮC PHỤC CREDIT PARSER & REFERENCE CHIP COUNTING

- **Ngày thực hiện:** 2026-12-13
- **Mục tiêu:** Khắc phục triệt để 02 lỗi `FAIL` (`FAIL-01`, `FAIL-02`) và giảm false-positive `WARNING-03` được phát hiện trong kiểm toán độc lập Task 08C-2.2.
- **Trạng thái thực thi tạo ảnh:** **KHÔNG gọi `flow_generate` — KHÔNG reload MCP để tạo ảnh — KHÔNG tạo job thật — `0 credits` tiêu thụ.**

---

## 1. Sao lưu, Hash & Phạm vi file thay đổi

### 1.1. File mã nguồn duy nhất đã chỉnh sửa
- **File:** [flow-driver.mjs](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs) (`main` @ `a536cc64bb4dc5d486ed583b228b48ba371ae3c4`, `git diff --stat`: `+694 / -81` so với commit gốc `a536cc64`)
- **SHA-256 gốc (`a536cc64`):** `8F2546B38D2685292C22F6A33F51B24243AC6F0DC235EFE784572C7D71FA0525`
- **SHA-256 trước Task 08C-2.3 (bản Task 08C-2.1):** `B35E0C8F640E3D4EC994C4CF932BDF73A1A8A270734495B2B7A4442ED67B6E73`
- **SHA-256 sau Task 08C-2.3:** `11C7E8E4D98CF9FE89B67BE795B5BDAFC83A0671EA0D90C188C65932AB9D2F42`
- **Git status plugin sau khi sửa:**
  - `M package-lock.json` *(có sẵn từ cài đặt, không chạm tới)*
  - `M server/flow-driver.mjs` *(duy nhất file sửa)*

### 1.2. Các bản sao lưu được bảo toàn
- **Backup bản gốc `a536cc64` (giữ nguyên không ghi đè):** [flow-driver.mjs.a536cc64.bak](file:///C:/Users/ADMIN/.gemini/antigravity/plugin_data/google-flow/backups/flow-driver.mjs.a536cc64.bak) (`SHA-256: 8F2546B38D2685292C22F6A33F51B24243AC6F0DC235EFE784572C7D71FA0525`)
- **Backup bản Task 08C-2.1 (trước Task 08C-2.3):** [flow-driver.mjs.task08c2_1.bak](file:///C:/Users/ADMIN/.gemini/antigravity/plugin_data/google-flow/backups/flow-driver.mjs.task08c2_1.bak) (`SHA-256: B35E0C8F640E3D4EC994C4CF932BDF73A1A8A270734495B2B7A4442ED67B6E73`)

### 1.3. File ngoài plugin
- **Bộ test cô lập (scratch):** [credit-gate.test.mjs](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/scratch/credit-gate.test.mjs)
- **Script probe đối kháng (scratch):** [audit_adversarial_probes.mjs](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/scratch/audit_adversarial_probes.mjs)
- **Báo cáo này:** [TASK_08C_2_3_CREDIT_GATE_FIX_REPORT.md](file:///D:/Hotel%20web/niko-tower-hotel/docs/TASK_08C_2_3_CREDIT_GATE_FIX_REPORT.md)
- **Không sửa source code/assets website NIKO TOWER HOTEL, không sửa `index.mjs` hay `ui/src/App.tsx`, không cài dependency, không cập nhật plugin.**

---

## 2. Nguyên nhân chính xác & Giải pháp thiết kế

### A. `FIX-01` — Credit Quote Parser ([flow-driver.mjs:394-556](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L394-L556))
- **Nguyên nhân gốc rễ:** Ở bản Task 08C-2.1, `enCostRe` và `viCostRe` khớp **chuỗi con (substring)** nằm bên trong một dòng text rồi bỏ qua toàn bộ nội dung đứng sau đơn vị (`per image`, `/ image`, `each`, `per second`, `mỗi ảnh`, `+ 40 credits`, `plus 40 credits`, `credits+`, `(estimated)`, `(approx)`, `(ước tính)`). Đồng thời `APPROX_CREDIT_RE` chỉ kiểm tra từ khóa ước lượng đứng trước con số.
- **Giải pháp (Allowlist toàn dòng `^...$` — KHÔNG dùng blacklist):**
  1. Thay regex khớp chuỗi con bằng **Allowlist toàn dòng neo hai đầu (`^...$`)** chỉ chấp nhận các biểu thức **tổng chi phí hoàn chỉnh** (`STRICT_TOTAL_COST_EN_RE`, `STRICT_TOTAL_COST_VI_RE`, và `STRICT_STANDALONE_EN_RE` / `STRICT_STANDALONE_VI_RE` riêng cho dedicated selector `flow-credit-cost-label` / `.settings-credit-cost`), chỉ cho phép tối đa dấu chấm kết câu tùy chọn (`\.?`).
  2. Trong `parseNumericCreditToken` ([flow-driver.mjs:418-447](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L418-L447)), bổ sung chặn số có số 0 dẫn đầu (`080 credits` → `leading_zero_not_allowed`).
  3. Mọi dòng có nhắc tới `credits` / `tín dụng` / `điểm tín dụng` (trừ dòng số dư thuần túy `BALANCE_CONTEXT_RE` không chứa từ khóa chi phí, và trừ bản echo đứng một mình hợp lệ trong container chung) mà **không khớp chính xác 100% Allowlist toàn dòng** đều trả về `{ kind: "invalid", reason: "unrecognized_or_ambiguous_credit_expression" }` → chặn `CREDIT_QUOTE_INVALID`.
  4. **Lý do chọn giải pháp:** Mọi hậu tố đơn giá, phụ phí, dấu `+`, chú thích ước lượng, mức tối thiểu hoặc bất kỳ văn bản bổ sung chưa từng thấy trước đó đều tự động bị chặn Fail-Closed mà không phụ thuộc danh sách đen.

### B. `FIX-02` — Reference Attachment Chip Counting ([flow-driver.mjs:760-1285](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L760-L1285))
- **Nguyên nhân gốc rễ:** `chipLocator` cũ ghép selector cha–con `"flow-prompt-box img, flow-prompt-box .attachment-chip, flow-prompt-box [data-testid*='ingredient' i]"`. Một chip ảnh thực tế (ví dụ `<div class="attachment-chip"><span data-testid="ingredient-thumb"><img/></span></div>`) bị `.count()` đếm thành 2–3 phần tử DOM, đồng thời ảnh trang trí (`<img>`) trong `flow-prompt-box` cũng bị tính nhầm là chip.
- **Giải pháp (Đếm phần tử chip gốc top-level theo cây DOM thực tế):**
  1. Loại bỏ hoàn toàn selector `flow-prompt-box img` khỏi định nghĩa chip; chỉ sử dụng semantic chip selector `ATTACHMENT_CHIP_ITEM_SELECTOR` (`".attachment-chip, [data-testid*='ingredient' i], flow-ingredient-chip, .ingredient-chip"`) giới hạn trong `flow-prompt-box`.
  2. Xây dựng `inspectAttachmentChips(page)` ([flow-driver.mjs:827-916](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L827-L916)) và helper thuần `countTopLevelAttachmentChipsFromDescriptors` ([flow-driver.mjs:768-820](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L768-L820)):
     - Loại bỏ `.empty-chip` / `[data-empty='true']` (slot trống Start/End), phần tử ẩn (`hidden`, `aria-hidden="true"`, `display: none`, `visibility: hidden`), và các nút hành động (`button.add-menu-trigger`, nút `add/upload/remove/delete/clear/close`).
     - **Khử trùng lặp cha–con (Top-Level Root Deduplication):** Chỉ đếm các phần tử hợp lệ **không có bất kỳ tổ tiên nào** bên trong `flow-prompt-box` cùng khớp tập hợp chip hợp lệ. Không dùng tỷ lệ cố định để chia lại.
     - Trả về `{ verifiable: false, count: null, reason }` nếu `flow-prompt-box` không tồn tại, `page.evaluate` lỗi, hoặc cấu trúc trả về không hợp lệ → chặn ngay với `REFERENCE_UPLOAD_INCOMPLETE`.
  3. **Kiểm tra tăng từng bước và tổng cuối chính xác theo trạng thái ban đầu:**
     - Trong `uploadSingleFileViaTrigger` ([flow-driver.mjs:918-1090](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L918-L1090)): yêu cầu `afterState.verifiable === true` và **`afterState.count === beforeChipCount + 1`** (chặn cả không tăng `<=` lẫn tăng bất thường `> +1`).
     - Trong `uploadReferenceFiles` ([flow-driver.mjs:1092-1204](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L1092-L1204)) và `executeFlowGeneration` ([flow-driver.mjs:1545-1565](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L1545-L1565)): ghi nhận `initialChipCount` trước vòng upload và yêu cầu **đẳng thức chính xác**: `attachedDelta === expectedCount` và `finalChipCount === initialChipCount + expectedCount`. Chip cũ có sẵn trước upload không thể che giấu việc thiếu ảnh mới upload.

### C. `WARNING-03` — Thu hẹp Cost Context ([flow-driver.mjs:411-416](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L411-L416), [flow-driver.mjs:550-555](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L550-L555))
- **Nguyên nhân gốc rễ:** `COST_CONTEXT_EN_RE` cũ tìm `Uses <số>` hoặc `Cost <số>` ở bất kỳ vị trí nào trong câu nên nhận nhầm `"Model uses 2K upscaler"` và `"Low cost 2K preset"`.
- **Giải pháp:** Neo đầu dòng (`^`) trong `ANCHORED_COST_NO_UNIT_EN_RE` / `ANCHORED_COST_NO_UNIT_VI_RE`, yêu cầu dấu `:` với `Cost:` khi đứng không có đơn vị `credits`, và loại trừ hậu tố thông số kỹ thuật (`2K`, `720p`, `fps`, `px`, `ms`, `mb`, `gb`) sau `Uses` đầu dòng — vẫn chặn 100% các câu báo giá thiếu/sai đơn vị như `"Uses 80 tokens"`, `"Cost: 80"`, `"Generating will use 80 points"`, `"Sử dụng 80 điểm"`.

---

## 3. Kết quả kiểm thử Trước / Sau

### 3.1. Syntax Check & Bộ test cô lập (`18/18 PASS`, `0 FAIL`, `630.4ms`)
- `node --check server/flow-driver.mjs` & `server/index.mjs`: **PASS**.
- `node --test credit-gate.test.mjs`: **18/18 PASS** (toàn bộ 10 case gốc từ Task 08C-2.1, 12 case bắt buộc FIX-01, 15 biến thể đối kháng chưa có trong danh sách, 4 nhóm test FIX-02 về DOM cha–con / chip cũ / DOM không xác định được, nhóm test WARNING-03, và các test an toàn bổ sung).

### 3.2. So sánh Trước / Sau — 12 trường hợp bắt buộc FIX-01 (Mục 2A)

| Input | Trước Task 08C-2.3 | Sau Task 08C-2.3 | `startBtnClicked` | Phân loại |
|---|---|---|---|---|
| `Generating will use 80 credits` | `ALLOW(80)` | `ALLOW(80)` | `true` | **PASS** |
| `Uses 80 credits per image` | **`ALLOW(80)` (LỖI)** | `BLOCK(CREDIT_QUOTE_INVALID)` | `false` | **PASS** |
| `Cost: 80 credits / image` | **`ALLOW(80)` (LỖI)** | `BLOCK(CREDIT_QUOTE_INVALID)` | `false` | **PASS** |
| `Uses 80 credits each` | **`ALLOW(80)` (LỖI)** | `BLOCK(CREDIT_QUOTE_INVALID)` | `false` | **PASS** |
| `Uses 20 credits per second` | **`ALLOW(20)` (LỖI)** | `BLOCK(CREDIT_QUOTE_INVALID)` | `false` | **PASS** |
| `Sử dụng 80 tín dụng mỗi ảnh` | **`ALLOW(80)` (LỖI)** | `BLOCK(CREDIT_QUOTE_INVALID)` | `false` | **PASS** |
| `Generating will use 80 credits + 40 credits` | **`ALLOW(80)` (LỖI)** | `BLOCK(CREDIT_QUOTE_INVALID)` | `false` | **PASS** |
| `Cost: 80 credits plus 40 credits` | **`ALLOW(80)` (LỖI)** | `BLOCK(CREDIT_QUOTE_INVALID)` | `false` | **PASS** |
| `Cost: 80 credits+` | **`ALLOW(80)` (LỖI)** | `BLOCK(CREDIT_QUOTE_INVALID)` | `false` | **PASS** |
| `Generating will use 80 credits (estimated)` | **`ALLOW(80)` (LỖI)** | `BLOCK(CREDIT_QUOTE_INVALID)` | `false` | **PASS** |
| `Generating will use 80 credits (approx)` | **`ALLOW(80)` (LỖI)** | `BLOCK(CREDIT_QUOTE_INVALID)` | `false` | **PASS** |
| `Tạo sẽ sử dụng 80 tín dụng (ước tính)` | **`ALLOW(80)` (LỖI)** | `BLOCK(CREDIT_QUOTE_INVALID)` | `false` | **PASS** |

### 3.3. Kết quả kiểm thử đối kháng mở rộng (15 biến thể chưa có trong danh sách + 25 probe Task 08C-2.2)

- **15 biến thể chưa có trong danh sách** (`Uses 80 credits per render`, `Cost: 80 credits / output`, `Cost: 80 credits minimum`, `Starting at 80 credits`, `At least 80 credits`, `Generating will use 80 credits plus upscaling fee`, `Generating will use 80 credits + tax`, `Generating will use 80 credits (subject to change)`, `Generating will use 80 credits (1050 credits remaining)`, `Balance: 1050 credits | Cost: 80 credits`, `Tạo sẽ sử dụng 80 tín dụng chưa gồm phụ phí`, `Sử dụng từ 80 tín dụng trở lên`, `Chi phí: 80 tín dụng mỗi giây`, `Uses 20 credits/frame`, `Cost: 80 credits (min)`): **15/15 BLOCK (`CREDIT_QUOTE_INVALID`, `startBtnClicked === false`) — PASS**.
- **Chạy lại đủ 25 probe của `audit_adversarial_probes.mjs`:**
  - 13/13 tình huống trước đây bị lọt (`per image`, `/ image`, `each`, `per second`, `/sec`, `mỗi ảnh`, `+ 40`, `plus 40`, `credits+`, `(estimated)`, `(approx)`, `(ước tính)`, `080 credits`) đều chuyển thành **`BLOCK(CREDIT_QUOTE_INVALID)`** — **PASS**.
  - 2/2 tình huống false-positive của `WARNING-03` (`"Model uses 2K upscaler"`, `"Low cost 2K preset"` đi kèm `"Generating will use 80 credits"`) chuyển từ `BLOCK` sai sang **`ALLOW(quote=80)`** — **PASS**.
  - Dòng hỗn hợp `"Generating will use 120 credits (80 credits remaining)"` và `"Balance: 1050 credits | Cost: 80 credits"` đều bị chặn **`BLOCK(CREDIT_QUOTE_INVALID)`** — **PASS**.

### 3.4. Kết quả kiểm thử FIX-02 (Reference Chip Counting)

| Tình huống FIX-02 | Kết quả thực tế | `startBtnClicked` | Phân loại |
|---|---|---|---|
| Cây DOM cha–con có 3 chip (mỗi chip gồm cha `.attachment-chip` + con `.ingredient-chip` + `<img>` + nút remove), kèm 2 ảnh trang trí + nút Add + `.empty-chip` + chip ẩn | `countTopLevelAttachmentChipsFromDescriptors` và `inspectAttachmentChips` trả về đúng **`3`** (`rawMatchedCount >= 6`) | N/A | **PASS** |
| 4 chip độc lập có DOM cha–con lồng nhau | `inspectAttachmentChips` trả về đúng **`4`** (`rawMatchedCount > 4`); job hợp lệ qua Credit Gate | `true` | **PASS** |
| 3 chip thực tế (nhưng sinh >= 6 node DOM con) khi yêu cầu 4 ảnh | `inspectAttachmentChips` đếm đúng `3 !== 4` → **BLOCK (`REFERENCE_UPLOAD_INCOMPLETE`)** | `false` | **PASS** |
| Có sẵn 1 chip cũ trước upload (`initialChips = 1`), chỉ upload được 3 ảnh mới (`final = 4, delta = 3 !== 4`) | **BLOCK (`REFERENCE_UPLOAD_INCOMPLETE`)** — chip cũ không che được ảnh thiếu | `false` | **PASS** |
| Có sẵn 1 chip cũ trước upload (`initialChips = 1`), upload đủ 4 ảnh mới (`final = 5, delta = 4 === 4`) | **ALLOW** (`creditsCost: 80`) | `true` | **PASS** |
| DOM không xác định được: thiếu `flow-prompt-box`, `page.evaluate` lỗi, chỉ có `<img>` trần không có container chip, hoặc 1 file tăng bất thường `+2` chip | Cả 4/4 biến thể đều **BLOCK (`REFERENCE_UPLOAD_INCOMPLETE`)** | `false` (4/4) | **PASS** |

---

## 4. Bằng chứng không thể đi tới `Start generation` khi bị chặn (`PASS`)

1. **Bất biến luồng điều khiển trong [executeFlowGeneration](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L1287-L1687):**
   - Lệnh nhấn submit duy nhất `await startBtn.click({ timeout: 8000 })` nằm ở dòng **1687**, đứng sau cả 4 chốt chặn ném `FlowBrowserError` không bị nuốt:
     1. `resolveMaxCreditsBudget(job.maxCredits)` (dòng 1291).
     2. `composerMode !== "classic"` (dòng 1422).
     3. `uploadReferenceFiles(...)` với `inspectAttachmentChips(page)` top-level + kiểm tra `attachedCount === totalFiles && finalChipCount === initialChipCount + totalFiles` (dòng 1545–1565).
     4. Bước 4.5 đọc báo giá sau upload → `parseCreditQuoteFromTexts` (allowlist toàn dòng) → `evaluateCreditGate(...)` (dòng 1570–1596).
2. **Bằng chứng thực nghiệm:** Trên toàn bộ các case bị chặn trong `credit-gate.test.mjs` (18/18 test suite PASS, gồm hàng chục sub-cases bị chặn ở FIX-01, FIX-02, Case 3–10, Extra), assertion `assert.equal(h.getMetrics().startBtnClicked, false)` đạt **100%**.

---

## 5. Kết quả Regression Test bộ test sẵn có của plugin (`PASS` — 0 hồi quy)

Chạy đầy đủ cả 5 file test sẵn có (`store.test.mjs`, `browser-protocol.test.mjs`, `ui-render.test.mjs`, `updater.test.mjs`, `mcp-server.test.mjs`) mà không chỉnh sửa bất kỳ file test nào:
- **Tổng kết:** **28/33 PASS, 5 FAIL** (y hệt kết quả kiểm toán Task 08C-2.2 trước khi sửa).
- **5 lỗi vẫn là 5 hạn chế môi trường Windows cố hữu ở các test không liên quan `flow-driver.mjs`:**
  1. `browser-protocol.test.mjs:184` — `fs.symlinkSync` gặp `EPERM` trên Windows.
  2. `store.test.mjs:432` — `fs.symlinkSync` gặp `EPERM` trên Windows.
  3. `mcp-server.test.mjs:481` — `fs.symlinkSync` gặp `EPERM` trên Windows (test 1 của `mcp-server.test.mjs` kiểm tra đủ 27 MCP tools vẫn **PASS**).
  4. `store.test.mjs:381` — test ghi đè `process.env.HOME` trong khi `os.homedir()` trên Windows đọc `USERPROFILE`.
  5. `ui-render.test.mjs:42/312` — hardcode tìm binary `chrome-linux64/chrome` trong `~/.cache/ms-playwright`.

---

## 6. Bảng phân loại trạng thái hiện tại & Rủi ro chưa xác minh trên Google Flow live

| Hạng mục | Phân loại | Chi tiết |
|---|---|---|
| **FIX-01 (Parser allowlist toàn dòng)** | **PASS** | Chặn 100% đơn giá, phụ phí, dấu `+`, ước lượng hậu tố và 15 biến thể chưa gặp trước đó. |
| **FIX-02 (Đếm chip top-level & trạng thái ban đầu)** | **PASS** | Khử trùng lặp cha–con, bỏ ảnh trang trí/slot trống/nút action, kiểm tra `+1` mỗi ảnh và đẳng thức tổng cuối có tính `initialChipCount`. |
| **WARNING-03 (Giảm false-positive văn bản mô tả)** | **PASS** | Không còn chặn nhầm `"Model uses 2K upscaler"` / `"Low cost 2K preset"` / `"Uses 2K resolution"` trong khi vẫn chặn báo giá thiếu/sai đơn vị. |
| **Regression test plugin** | **PASS** | 28/33 PASS, 0 hồi quy mới. |
| **WARNING-01 (Studio Side-Pane UI chưa truyền `maxCredits`)** | **WARNING** | Giữ nguyên ngoài phạm vi theo Mục 4 (không sửa `ui/src/App.tsx` và `index.mjs`). |
| **WARNING-04 (Tiến trình MCP đang chạy chưa nạp code mới)** | **WARNING** | Theo Mục 8 chưa reload MCP trong nhiệm vụ này; cần Reload MCP (`/mcp`) sau khi Project Director phê duyệt và trước khi chạy generation thật. |
| **Live DOM selector của attachment chip trên Google Flow** | **NOT VERIFIED** | Chưa quan sát live DOM thực tế của `flow-prompt-box` sau khi gắn 4 ảnh tham chiếu. Nếu Google Flow đặt class/attribute hoàn toàn khác `ATTACHMENT_CHIP_ITEM_SELECTOR` (chỉ render thẻ `<img>` trần không có wrapper chip nào khớp), cơ chế mới sẽ tự động **Fail-Closed** (`REFERENCE_UPLOAD_INCOMPLETE`). |
| **Live DOM báo giá thực tế (EN/VI) & tách dòng HTML** | **NOT VERIFIED** | Chưa xác minh live DOM báo giá trên Google Flow thật (bao gồm việc Google Flow có chèn hậu tố phụ hay tách `<span>80</span><span>credits</span>` sang 2 dòng hay không). Nếu khác allowlist toàn dòng, cơ chế sẽ **Fail-Closed** (`CREDIT_QUOTE_INVALID` / `CREDIT_QUOTE_UNAVAILABLE`). |
| **Hành vi cache RPC `maseQ` & khớp trừ credit phía máy chủ Google Flow** | **NOT VERIFIED** | Không thể xác minh không phát sinh credit; Google Flow không có server-side `maxCredits` hard cap. |

---

**Điểm dừng bắt buộc:** Đã hoàn tất sửa đổi, sao lưu và kiểm thử cô lập. **KHÔNG reload MCP để tạo ảnh, KHÔNG gọi `flow_generate`, `0 credits` tiêu thụ.** Đang dừng chờ Project Director đánh giá báo cáo Task 08C-2.3.
