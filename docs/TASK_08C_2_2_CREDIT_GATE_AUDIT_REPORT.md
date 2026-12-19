# TASK 08C-2.2 — BÁO CÁO KIỂM TOÁN ĐỘC LẬP GOOGLE FLOW CREDIT GATE

- **Ngày kiểm toán:** 2026-12-13
- **Đối tượng kiểm toán:** Plugin cục bộ tại `C:\Users\ADMIN\.gemini\config\plugins\google-flow` (`main` @ `a536cc64bb4dc5d486ed583b228b48ba371ae3c4` + bản sửa cục bộ `server/flow-driver.mjs` từ Task 08C-2.1, `SHA-256: B35E0C8F640E3D4EC994C4CF932BDF73A1A8A270734495B2B7A4442ED67B6E73`).
- **Chế độ thực hiện:** **READ-ONLY hoàn toàn trên plugin và mã nguồn website.** Không sửa `flow-driver.mjs`, không sửa test, không cài dependency, không gọi `flow_generate`, không tạo job, không tiêu thụ credits (`0 credits`).

---

## 1. Bảng tổng hợp kết quả kiểm toán

| Hạng mục kiểm toán | Phân loại | Tóm tắt bằng chứng |
|---|---|---|
| **A1. Toàn bộ đường đi tới `Start generation` / submit RPC** | **PASS** | Duy nhất 01 điểm nhấn `Start generation` (`flow-driver.mjs:1477`) và 01 điểm enqueue (`index.mjs:718`). Không có đường đi bypass. |
| **A2. Queue, Retry, Batch, Cancellation & `create_job`** | **PASS** | `FlowJobRunner` chạy FIFO đơn luồng, không có auto-retry; `create_job` chỉ ghi store, không chạy generation; cancellation kiểm tra `assertNotAborted(signal)` trước mỗi bước. |
| **A3. Bắt buộc `job.maxCredits` trên mọi job** | **PASS** | `executeFlowGeneration` gọi `resolveMaxCreditsBudget(job.maxCredits)` ngay dòng 1085 trước khi mở trình duyệt; không có fallback. |
| **B1. Không tái sử dụng quote trước upload** | **PASS** | Bước 3a không đọc quote; `postUploadQuoteResult` chỉ được đọc tại Bước 4.5 (dòng 1372) sau khi upload xong. |
| **B2. Không nuốt ngoại lệ trước khi submit** | **PASS** | Cả 4 chốt chặn (dòng 1085, 1216, 1337–1353, 1358–1382) đều ném `FlowBrowserError`; không có `catch` nào nuốt lỗi rồi đi tiếp xuống Bước 5. |
| **B3. Phân biệt `quote === null`, `agent_only`, số dư, `1,050 credits`** | **PASS** | Đã kiểm chứng trực tiếp bằng mã nguồn và 13/13 unit test + script probe đối kháng. |
| **B4. Parser báo giá với hậu tố đơn giá, phụ phí cộng thêm & ước lượng hậu tố** | **FAIL** | **FAIL-01:** `enCostRe`/`viCostRe` bỏ qua hậu tố `per image`, `/ image`, `each`, `/sec`, `mỗi ảnh`, `+ 40 credits`, `credits+`, `(estimated)`, `(approx)`, `(ước tính)` → trả về `ALLOW` (Fail-Open). |
| **B5. Đếm chính xác số lượng ảnh tham chiếu (`chipLocator`)** | **FAIL** | **FAIL-02:** `chipLocator` ghép selector cha–con (`flow-prompt-box img, flow-prompt-box .attachment-chip, ...`) có thể đếm 01 chip chứa `<img>` thành 2–3 phần tử DOM, làm sai lệch kiểm tra `finalChipCount >= expectedCount`. |
| **C1. Ảnh hưởng chức năng cũ trên Google Flow Studio Side-Pane UI** | **WARNING** | **WARNING-01:** `ui/src/App.tsx` (`handleDirectGenerate`, `handleRetryJob`) không truyền `maxCredits`, khiến mọi thao tác tạo/thử lại từ giao diện Studio UI sẽ luôn bị chặn (`CREDIT_BUDGET_REQUIRED`). |
| **C2. Bước cấu hình tham số (Bước 3a) không kiểm tra kết quả chọn UI** | **WARNING** | **WARNING-02:** `clickOverlayItem` / `selectDropdownOption` trả về `false` bị bỏ qua im lặng (không gây vượt ngân sách nhưng có thể sinh ảnh sai tham số nếu UI đổi nhãn). |
| **C3. Nguy cơ chặn nhầm (False-Positive Fail-Closed) trên UI thực tế** | **WARNING** | **WARNING-03:** `COST_CONTEXT_EN_RE` match nhầm văn bản UI như `"Model uses 2K upscaler"` / `"Low cost 2K preset"`; DOM tách dòng (`80\ncredits`), badge `"0 credits"`, hoặc ảnh cache không gửi `maseQ` sẽ bị chặn Fail-Closed. |
| **C4. Tiến trình MCP chưa nạp code mới & lệch tầng schema `index.mjs`** | **WARNING** | **WARNING-04:** Tiến trình `google-flow_studio` đang chạy vẫn giữ bản cũ trong RAM cho đến khi Reload MCP (`/mcp`); `index.mjs:671` vẫn để `maxCredits` optional/min(0). |
| **C5. Trạng thái overlay & cleanup khi xảy ra timeout/lỗi** | **WARNING** | **WARNING-05:** `closeSettingsOverlay` nuốt lỗi sau 3 phím `Escape`; nếu Bước 3a không đóng được overlay, Bước 4.5 sẽ tự đóng rồi Fail-Closed (`CREDIT_QUOTE_UNAVAILABLE`), để lại ảnh đã upload trong prompt box. |
| **D1. Kiểm tra hồi quy bộ test có sẵn của plugin** | **PASS** | 28/33 PASS trên cả 5 file test (`store`, `browser-protocol`, `ui-render`, `updater`, `mcp-server`); cả 5 test fail đều xác minh trực tiếp là lỗi môi trường Windows/Linux-hardcode có sẵn, 0 hồi quy từ `flow-driver.mjs`. |
| **E1. Xác minh Live DOM báo giá & chip trên Google Flow thật** | **NOT VERIFIED** | Không gọi generation thật; chưa kiểm chứng trực tiếp DOM báo giá (EN/VI), DOM attachment chip, hành vi cache `maseQ`, và đối khớp trừ credit phía máy chủ Google Flow. |

---

## 2. Kiểm toán chi tiết

### A. Kiểm tra toàn bộ đường đi generation (`PASS`)

Đã quét toàn bộ mã nguồn `server/*.mjs` và `ui/src/**/*.{ts,tsx}` tìm tất cả vị trí liên quan tới `Start generation`, `.click(`, `callBatchExecute`, `runner.enqueue`, `flow_generate`, `create_job` và các RPC sinh ảnh/video (`ogiZ0b`, `YhhmEf`, `eb1hJf`, `nprQif`, `MZZa6b`):

1. **Đường thực thi duy nhất:**
   - MCP tool `flow_generate` ([index.mjs:650-718](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/index.mjs#L650-L718)) → `store.createJob(...)` → `runner.enqueue(job.id)` → `FlowJobRunner._drain()` ([job-runner.mjs:151-184](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/job-runner.mjs#L151-L184)) → `executeFlowGeneration(...)` ([flow-driver.mjs:1081](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L1081)) → `startBtn.click()` ([flow-driver.mjs:1477](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L1477)).
2. **Các đường khác đã loại trừ:**
   - `create_job` ([index.mjs:276-310](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/index.mjs#L276-L310)): chỉ ghi bản ghi vào `FlowStore`, **không** gọi `runner.enqueue()`.
   - `server/browser.mjs`: tất cả lệnh `callBatchExecute` chỉ là `nzlxg` (đọc credit, dòng 1495, 1727), `UpteDb` (liệt kê project, dòng 1506, 1913), `HTrJv` (liệt kê model, dòng 1521), `pGCYOe` (lưu trữ/xóa media, dòng 2816, 3124). Không có bất kỳ RPC tạo ảnh/video hay click nút Generate nào.
   - `server/job-runner.mjs`: hàng đợi FIFO chạy tuần tự từng job, **không có cơ chế auto-retry** khi `executor` ném lỗi; hủy job dùng `AbortController` được kiểm tra qua `assertNotAborted(signal)` trước các bước 3, 4, 4.5, 5 và đua `Promise.race` khi chờ submit RPC.
   - **Batch (`count: 1..4`):** Gửi chung trong một lần nhấn `Start generation` sau khi chọn `x{count}` ở Bước 3a và kiểm tra báo giá sau upload ở Bước 4.5. *(Lưu ý: chịu ảnh hưởng từ `FAIL-01` nếu Google Flow hiển thị đơn giá mỗi ảnh thay vì tổng giá.)*
   - **Bắt buộc `maxCredits`:** `resolveMaxCreditsBudget(job.maxCredits)` chạy tại [flow-driver.mjs:1085](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L1085) ngay đầu `executeFlowGeneration` (và kiểm tra lại lần 2 trong `evaluateCreditGate` tại dòng 678), không fallback sang `settings.maxCreditsPerJob`.

---

### B. Kiểm toán tính đúng đắn của Credit Gate (`FAIL` — 02 lỗi được chứng minh trực tiếp)

Đã đọc trực tiếp 8 hàm mục tiêu trong [flow-driver.mjs](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L394-L1480) và chạy bộ kiểm thử đối kháng độc lập [audit_adversarial_probes.mjs](file:///C:/Users/ADMIN/.gemini/antigravity/brain/1a09ff5b-3d60-441f-b58c-e2bc22e5f51f/scratch/audit_adversarial_probes.mjs) (25 tình huống đối kháng):

#### 1. Các nội dung đạt yêu cầu (`PASS`)
- **Luồng điều khiển không có nhánh nuốt lỗi:** 4 chốt chặn trong `executeFlowGeneration` đều ném `FlowBrowserError` ra ngoài hàm; `try/catch` duy nhất ở Bước 4.5 ([flow-driver.mjs:1361-1370](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L1361-L1370)) chuyển lỗi mở lại Settings overlay thành `CREDIT_QUOTE_UNAVAILABLE` rồi ném tiếp.
- **Không tái sử dụng quote trước upload:** Bước 3a không gọi `readCreditQuoteFromOverlay`; chỉ Bước 4.5 đọc báo giá sau khi upload hoàn tất.
- **Tách biệt số dư & chống cắt cụt:** `"Balance: 80 credits remaining"`, `"Số dư còn lại 80 tín dụng"`, `"80 credits"` trong container chung đều bị chặn (`CREDIT_QUOTE_UNAVAILABLE`); `"Generating will use 1,050 credits"` được parse đúng thành `1050` → chặn `CREDIT_CAP_EXCEEDED`; xung đột `"40 credits"` vs `"Generating will use 80 credits"` bị chặn `CREDIT_QUOTE_INVALID`.

#### 2. `FAIL-01` — Lỗ hổng Fail-Open trong `parseSingleCreditLine` với đơn giá, phụ phí cộng thêm và hậu tố ước lượng
- **Vị trí mã nguồn:** [flow-driver.mjs:402-403](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L402-L403) và [flow-driver.mjs:459-490](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L459-L490).
- **Cơ chế lỗi:** `enCostRe` và `viCostRe` chỉ khớp cụm `<từ khóa chi phí> <số> <đơn vị>` mà không kiểm tra phần hậu tố ngay sau đơn vị hoặc khoản chi phí cộng thêm không có từ khóa dẫn. `APPROX_CREDIT_RE` chỉ kiểm tra từ khóa ước lượng đứng **trước** con số.
- **Bằng chứng thực nghiệm từ `audit_adversarial_probes.mjs` (đều cho kết quả `ALLOW` dù không xác định được tổng chi phí chắc chắn):**

| Chuỗi đầu vào thử nghiệm | Trạng thái parser | Quyết định Credit Gate (`maxCredits=100`) | Lý do lỗi |
|---|---|---|---|
| `"Uses 80 credits per image"` | `valid` (`quote=80`) | **`ALLOW(quote=80)`** | Bỏ qua hậu tố đơn giá `per image` (nếu `count > 1`, tổng vượt `100`) |
| `"Cost: 80 credits / image"` | `valid` (`quote=80`) | **`ALLOW(quote=80)`** | Bỏ qua hậu tố `/ image` (chỉ kiểm tra `/\d+`, không kiểm tra `/ word`) |
| `"Uses 80 credits each"` | `valid` (`quote=80`) | **`ALLOW(quote=80)`** | Bỏ qua hậu tố `each` |
| `"Uses 20 credits per second"` / `"Cost: 20 credits/sec"` | `valid` (`quote=20`) | **`ALLOW(quote=20)`** | Bỏ qua đơn giá theo giây (video 8s = `160 > 100`) |
| `"Sử dụng 80 tín dụng mỗi ảnh"` | `valid` (`quote=80`) | **`ALLOW(quote=80)`** | Bỏ qua hậu tố đơn giá tiếng Việt `mỗi ảnh` |
| `"Generating will use 80 credits + 40 credits"` | `valid` (`quote=80`) | **`ALLOW(quote=80)`** | Bỏ qua khoản cộng `+ 40 credits` (tổng thực = `120 > 100`) |
| `"Cost: 80 credits plus 40 credits"` | `valid` (`quote=80`) | **`ALLOW(quote=80)`** | Bỏ qua phụ phí `plus 40 credits` |
| `"Cost: 80 credits+"` | `valid` (`quote=80`) | **`ALLOW(quote=80)`** | Bỏ qua dấu `+` (mức tối thiểu, không phải trần chắc chắn) |
| `"Generating will use 80 credits (estimated)"` / `(approx)` / `(ước tính)` | `valid` (`quote=80`) | **`ALLOW(quote=80)`** | Không kiểm tra từ khóa ước lượng đứng sau đơn vị |

*(Ghi chú phụ: `"080 credits"` cũng được chấp nhận thành `80`; riêng `"Generating will use 80+ credits"` đã bị chặn đúng `CREDIT_QUOTE_INVALID`.)*

#### 3. `FAIL-02` — Nguy cơ đếm trùng (Double/Triple-Counting) số lượng ảnh tham chiếu trong `chipLocator`
- **Vị trí mã nguồn:** [flow-driver.mjs:766-768](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L766-L768), [flow-driver.mjs:904-907](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L904-L907), [flow-driver.mjs:962-969](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L962-L969).
- **Cơ chế lỗi:** Bộ chọn `chipLocator` gộp cả phần tử cha lẫn phần tử con:
  ```js
  "flow-prompt-box img, flow-prompt-box .attachment-chip, flow-prompt-box [data-testid*='ingredient' i]"
  ```
- **Hệ quả:** Trong một ứng dụng Angular thực tế, mỗi chip ảnh tham chiếu thường có dạng `<div class="attachment-chip" data-testid="ingredient-0"><img src="..."/></div>`. Một ảnh duy nhất sẽ khớp **2 đến 3 phần tử DOM** trong `.count()`. Do đó, nếu 4 ảnh được upload (`count = 8`) rồi 2 ảnh bị mất/không gắn thành công ở trạng thái cuối (chỉ còn 2 ảnh thực = 4 phần tử DOM), biểu thức `finalChipCount < expectedCount || attachedDelta < expectedCount` (`4 < 4`) vẫn cho **qua** dù thiếu ảnh tham chiếu!
- *(Lưu ý: Kiểm tra từng bước `afterChipCount <= beforeChipCount` ở dòng 891 vẫn chặn được nếu lần upload thứ `i` không tạo thêm node nào, nhưng điều kiện tổng cuối ở dòng 964 không bảo đảm chính xác tỷ lệ 1 ảnh = 1 chip.)*

---

### C. Kiểm tra chất lượng sửa đổi & ảnh hưởng chức năng cũ (`WARNING`)

Đã đọc toàn bộ `git diff server/flow-driver.mjs` (`+472 / -69` dòng, chỉ chạm duy nhất file `server/flow-driver.mjs`, không thêm import/dependency ngoài phạm vi):

1. **`WARNING-01` — Hồi quy chức năng đối với Google Flow Studio Side-Pane UI:**
   - Tại [ui/src/App.tsx:1120-1182](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/ui/src/App.tsx#L1120-L1182) (`handleRetryJob`) và [ui/src/App.tsx:1459-1510](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/ui/src/App.tsx#L1459-L1510) (`handleDirectGenerate`), giao diện Studio **không truyền `maxCredits`** khi gọi `flow_generate`.
   - Sau bản sửa Task 08C-2.1, bất kỳ thao tác bấm **Generate** hay **Retry** nào từ giao diện Studio UI đều sẽ thất bại ngay lập tức với `CREDIT_BUDGET_REQUIRED`. Chỉ lệnh gọi MCP `flow_generate` có truyền tường minh `maxCredits` mới chạy được.
2. **`WARNING-02` — Lỗi chọn tham số ở Bước 3a không bị ném lỗi:**
   - [flow-driver.mjs:1278-1320](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L1278-L1320) không kiểm tra giá trị trả về `false` từ `clickOverlayItem` / `selectDropdownOption`. Không gây bypass ngân sách (báo giá được đọc theo trạng thái thực tế của UI ở Bước 4.5), nhưng có thể tạo ảnh sai model/resolution nếu Google Flow thay đổi text nút chọn.
3. **`WARNING-03` — Khả năng chặn nhầm (False-Positive Fail-Closed) trên UI thực:**
   - Bằng chứng từ `audit_adversarial_probes.mjs`:
     - Văn bản UI không phải chi phí như `"Model uses 2K upscaler"` hoặc `"Low cost 2K preset"` khớp `COST_CONTEXT_EN_RE` (`uses 2`, `cost 2`) → gây `BLOCK(CREDIT_QUOTE_INVALID)` dù overlay có báo giá hợp lệ `"Generating will use 80 credits"`.
     - DOM tách dòng (`<span>80</span><span>credits</span>` → `"80\ncredits"`) → `splitLines` tách thành 2 dòng → `BLOCK(CREDIT_QUOTE_INVALID)` / `BLOCK(CREDIT_QUOTE_UNAVAILABLE)`.
     - Badge `"0 credits"` trong container không có chữ `"remaining"` → kích hoạt Rule 5 (dòng 542–553) → `BLOCK(CREDIT_QUOTE_INVALID)` ngay cả khi dedicated label là `"80 credits"`.
     - Nếu Google Flow bỏ qua RPC `maseQ` khi tái sử dụng ảnh đã upload trước đó, `uploadRpcPromise` sẽ timeout 45s và chặn với `REFERENCE_UPLOAD_INCOMPLETE`.
   - Tất cả đều ở phía an toàn (Fail-Closed, không tiêu thụ credit), nhưng có rủi ro cản trở chạy thật.
4. **`WARNING-04` — Tiến trình MCP đang sống chưa nạp code mới & lệch tầng validate:**
   - Tiến trình MCP `google-flow_studio` hiện vẫn giữ `flow-driver.mjs` bản trước trong ESM cache; bắt buộc Reload MCP (`/mcp`) hoặc restart Antigravity trước khi chạy thực tế.
   - Schema Zod của `flow_generate` ([index.mjs:671](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/index.mjs#L671)) vẫn cho phép `maxCredits` là `optional`/`nullable`/`0`; với `wait: false`, job vẫn được đưa vào queue rồi mới fail bất đồng bộ tại `FlowJobRunner`.
5. **`WARNING-05` — Trạng thái overlay & browser khi lỗi/timeout:**
   - `closeSettingsOverlay(page)` ([flow-driver.mjs:301-310](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs#L301-L310)) gửi `Escape` tối đa 3 lần và nuốt lỗi. Nếu Bước 3a không đóng được overlay, Bước 4.5 nhấn `.settings-trigger-button` sẽ đóng overlay thay vì mở, làm `waitFor` timeout 5s và bị chặn Fail-Closed (`CREDIT_QUOTE_UNAVAILABLE`). Ngoài ra, nếu Bước 4.5 hủy job sau khi đã upload 4 ảnh, các chip ảnh tham chiếu vẫn nằm trong prompt box cho tới lần chạy tiếp theo gọi `clearBtn`.

---

### D. Kiểm tra hồi quy toàn bộ test sẵn có của plugin (`PASS`)

Đã chạy toàn bộ 5 file test sẵn có trong `tests/*.test.mjs` mà không sửa test hay cài thêm dependency (tổng cộng **28/33 PASS**, **5 FAIL**):

| File test | Kết quả | Phân tích nguyên nhân các test FAIL | Liên quan Task 08C-2.1? |
|---|---|---|---|
| `tests/updater.test.mjs` | 3/3 PASS | — | Không |
| `tests/browser-protocol.test.mjs` | 13/14 PASS | Dòng 184: `fs.symlinkSync(...)` gặp `EPERM: operation not permitted` (Windows không bật Developer Mode / quyền tạo symlink) | **Không** (lỗi môi trường Windows) |
| `tests/store.test.mjs` | 10/12 PASS | (1) Dòng 432: `fs.symlinkSync(...)` gặp `EPERM` trên Windows; (2) Dòng 381: test gán `process.env.HOME = fakeHome`, nhưng [store.mjs:1477](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/store.mjs#L1477) gọi `os.homedir()` (trên Windows dùng `USERPROFILE`, không đọc `HOME`), nên `saveMediaCopy` rơi vào fallback `exports/` | **Không** (lỗi tương thích Windows có sẵn) |
| `tests/ui-render.test.mjs` | 1/2 PASS | Dòng 42/312: `findChromiumExecutable()` chỉ tìm `~/.cache/ms-playwright/chromium-*/chrome-linux64/chrome` (hardcode đường dẫn Linux) hoặc `CHROME_PATH`, không hỗ trợ Microsoft Edge trên Windows | **Không** (lỗi môi trường Windows) |
| `tests/mcp-server.test.mjs` | 1/2 PASS | Test 1 (kiểm tra đủ 27 MCP tools, bao gồm `flow_generate({ wait: false })` → `flow_cancel_job`): **PASS**. Test 2 dòng 481: `fs.symlinkSync(...)` gặp `EPERM` trên Windows | **Không** (lỗi môi trường Windows) |

**Kết luận hồi quy:** Cả 4 test fail ghi nhận ở Task 08C-2.1 (và 1 test fail tương tự ở `mcp-server.test.mjs`) đều được chứng minh trực tiếp là do giới hạn môi trường Windows (`symlink EPERM`, `HOME` vs `USERPROFILE`, thiếu binary Linux Chromium), **không có bất kỳ hồi quy test nào do thay đổi trong `server/flow-driver.mjs`**.

---

### E. Các hạng mục `NOT VERIFIED` (Không suy đoán)

1. **DOM báo giá thực tế trên Google Flow (EN & VI) sau khi đính kèm 4 ảnh tham chiếu:** `NOT VERIFIED` — chưa quan sát live DOM thực tế xem selector `flow-credit-cost-label` / `.settings-credit-cost`, câu chữ báo giá, cấu trúc thẻ (có tách dòng hay không) và ngôn ngữ hiển thị thực tế khi mở `?hl=en` trên tài khoản hiện tại.
2. **Cấu trúc DOM thực tế của chip đính kèm trong `flow-prompt-box`:** `NOT VERIFIED` — chưa xác minh 01 ảnh tham chiếu khớp bao nhiêu phần tử với `chipLocator` trên live DOM (trực tiếp chi phối mức độ thực tế của `FAIL-02`).
3. **Hành vi RPC `maseQ` khi upload 4 ảnh liên tiếp / ảnh trùng lặp trên Google Flow live:** `NOT VERIFIED`.
4. **Độ khớp giữa báo giá hiển thị trên UI và số credit trừ thực tế phía máy chủ Google Flow:** `NOT VERIFIED` (Google Flow không có tham số `maxCredits` phía server).

---

## 3. Kết luận cuối cùng

1. **Có thể nghiệm thu bản sửa Task 08C-2.1 hay chưa?**
   - **CHƯA NGHIỆM THU HOÀN TOÀN.** Khung kiến trúc Fail-Closed cốt lõi (chặn `agent_only`, chặn `quote === null`, chặn `quote > maxCredits`, bắt buộc `maxCredits`, đọc giá sau upload, không nuốt lỗi, không có đường bypass submit) đã đạt `PASS`. Tuy nhiên, kiểm toán độc lập phát hiện **02 lỗi `FAIL`** trực tiếp trong mã nguồn mới (`FAIL-01` về parser bỏ qua hậu tố đơn giá/phụ phí/ước lượng hậu tố, và `FAIL-02` về selector `chipLocator` đếm trùng cha–con).

2. **Có thể tiến tới kiểm tra generation thật hay chưa?**
   - **CHƯA.** Cần xử lý dứt điểm `FAIL-01` và `FAIL-02` trước, sau đó nạp lại tiến trình MCP rồi mới tiến hành chạy generation thật (hoặc kiểm tra đọc live UI không submit).

3. **Những điều kiện nào còn thiếu?**
   - Khắc phục `FAIL-01` và `FAIL-02` kèm test chứng minh trong bộ test cô lập.
   - Xác nhận của Project Director đối với `WARNING-01` (có chấp nhận tạm khóa Generate/Retry trực tiếp trên Studio Side-Pane UI khi không truyền `maxCredits` trong phạm vi hiện tại hay không).
   - **Reload MCP Server (`google-flow_studio`)** qua `/mcp` hoặc khởi động lại Antigravity sau khi hoàn tất bản sửa cuối cùng để tiến trình đang chạy nạp mã nguồn mới.
   - Ghi nhận rủi ro `NOT VERIFIED` đối với Live DOM của Google Flow (lần chạy thật đầu tiên có thể dừng Fail-Closed nếu DOM thực khác giả định — đây là hành vi an toàn mong muốn).

4. **Có cần sửa tiếp không? Phạm vi và lý do:**
   - **CÓ — chỉ cần 01 vòng sửa hẹp trong duy nhất file [flow-driver.mjs](file:///C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/flow-driver.mjs)** (không sửa module khác, không cài dependency):
     1. **Khắc phục `FAIL-01` (`parseSingleCreditLine`):** Chặn Fail-Closed mọi báo giá có hậu tố đơn giá (`per image`, `/ image`, `each`, `per second`, `/sec`, `mỗi ảnh`, `mỗi giây`), dấu `+` sau đơn vị (`credits+`), khoản phụ phí cộng thêm (`+ <N> credits`, `plus <N> credits`), và hậu tố ước lượng (`estimated`, `approx`, `ước tính`).
     2. **Khắc phục `FAIL-02` (`uploadSingleFileViaTrigger` & `uploadReferenceFiles`):** Thay đổi cách đếm attachment chip để chỉ đếm các phần tử chip gốc độc lập (loại trừ phần tử con nằm bên trong phần tử cha đã khớp selector, ví dụ đếm qua `page.evaluate` lọc top-level matched elements) nhằm bảo đảm chính xác 1 ảnh = 1 chip.
     3. *(Khuyến nghị kèm theo trong cùng file để giảm false-positive — `WARNING-03`):* Thu hẹp `COST_CONTEXT_EN_RE` để không match nhầm cụm văn bản UI như `"Model uses 2K upscaler"` / `"Low cost 2K preset"`.

---

**Điểm dừng:** Báo cáo kiểm toán độc lập đã hoàn tất. Không thực hiện chỉnh sửa mã nguồn hay gọi `flow_generate`; đang chờ Project Director đánh giá và chỉ đạo bước tiếp theo.
