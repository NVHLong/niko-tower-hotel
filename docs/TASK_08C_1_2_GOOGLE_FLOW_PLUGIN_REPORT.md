# BÁO CÁO TASK 08C-1.2 — AUDIT, INSTALL & VALIDATE GOOGLE FLOW STUDIO FOR ANTIGRAVITY

> **Dự án:** NIKO TOWER HOTEL  
> **Ngày thực hiện:** `2026-12-12`  
> **Phạm vi:** Kiểm tra môi trường, Security Audit mã nguồn, cài đặt plugin cộng đồng `LanceHE6/agy-google-flow` vào thư mục cấu hình Antigravity, xác thực kết nối MCP server và chuẩn bị quy trình đăng nhập Google Flow.  
> **Ràng buộc đã tuân thủ:** **KHÔNG** tạo ảnh, **KHÔNG** tạo video, **KHÔNG** upscale, **KHÔNG** tiêu thụ credit, **KHÔNG** xóa/sửa dữ liệu trên Google Flow, **KHÔNG** chỉnh sửa source code hay dependencies của repository website NIKO TOWER HOTEL, **KHÔNG** commit/push Git.

---

## 1. Môi trường trước cài đặt (Phase A)

| Hạng mục | Trạng thái quan sát thực tế trước khi cài |
| :--- | :--- |
| **Hệ điều hành** | Windows |
| **Antigravity Plugin & MCP App** | **Hỗ trợ đầy đủ.** Language Server đang chạy (`localhost:60466`, `/healthz` = `OK`); `GetAllPlugins` hoạt động và đã có plugin sẵn có (`swarm`); built-in skill `mcp-app-development` và `plugin` hiện diện. |
| **Node.js** | `v26.13.1` *(đáp ứng yêu cầu `>= 18`)* |
| **npm** | `11.20.0` |
| **Git** | `git version 2.56.0.windows.4` |
| **Chrome / Chromium / Edge** | Không tìm thấy `Google Chrome` (`chrome.exe`) và chưa có cache `ms-playwright`. **Tìm thấy Microsoft Edge (nhân Chromium)** tại `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` (phiên bản `159.0.4402.55`). Qua audit `server/browser.mjs` (dòng 561–562), plugin hỗ trợ tự động sử dụng `msedge.exe` làm Chromium executable hợp lệ trên Windows. |
| **Thư mục plugin đích** | `C:\Users\ADMIN\.gemini\config\plugins\google-flow` — **chưa tồn tại** trước cài đặt. |
| **Thư mục dữ liệu plugin** | `C:\Users\ADMIN\.gemini\antigravity\plugin_data\google-flow` — **chưa tồn tại** trước cài đặt (`plugin_data` trước đó chỉ có `swarm`). |
| **Cấu hình MCP người dùng** | `C:\Users\ADMIN\.gemini\config\mcp_config.json` — tồn tại, dung lượng **`0 bytes`** (trống, `LastWriteTime: 2026-12-10 18:26:50`). **Không sửa đổi, không ghi đè file này** vì Antigravity tự động nạp `mcp_config.json` nằm bên trong thư mục plugin. |
| **Plugin Google Flow trước đó** | **Chưa cài đặt.** |

---

## 2. Repository URL và Commit SHA đã kiểm tra

- **Repository URL:** `https://github.com/LanceHE6/agy-google-flow.git`
- **Branch:** `main`
- **Commit SHA đã audit & cài cố định:** `a536cc64bb4dc5d486ed583b228b48ba371ae3c4`
- **Commit tiêu đề:** `feat(ui,docs): themed custom settings dropdowns & bilingual README with showcase screenshots (v1.0.6)`
- **Phiên bản manifest (`plugin.json` / `package.json`):** `1.0.6` (`private: true`, ESM `"type": "module"`)
- **Ngày kiểm tra:** `2026-12-12`
- **Bản clone tạm dùng để audit trước cài:** `C:\Users\ADMIN\.gemini\antigravity\brain\1a09ff5b-3d60-441f-b58c-e2bc22e5f51f\scratch\agy-google-flow-audit`

---

## 3. Kết quả Security Audit (Phase B)

Toàn bộ **12 file bắt buộc** (`plugin.json`, `mcp_config.json`, `package.json`, `package-lock.json`, `server/index.mjs`, `server/browser.mjs`, `server/flow-driver.mjs`, `server/store.mjs`, `server/job-runner.mjs`, `server/updater.mjs`, `skills/google-flow/SKILL.md`, `rules/AGENTS.md`) cùng `README.md`, `ui/build.mjs`, `ui/src/components/studio/AuthModal.tsx`, `ui/src/lib/mcp-client.ts` và bundle dựng sẵn `ui/dist/studio.html` (`997,425 bytes`) đã được kiểm tra trực tiếp trước khi cài đặt.

### 3.1. Tổng hợp đánh giá từng hạng mục bảo mật

| Hạng mục kiểm tra | Kết quả thực tế từ mã nguồn | Đánh giá |
| :--- | :--- | :---: |
| **Đăng nhập & lưu phiên Google** | Dùng profile Chromium cục bộ tách biệt tại `<dataDir>/chrome-profile/`. `browser_open_login_window` đóng trình duyệt headless rồi mở cửa sổ trình duyệt hiển thị trực tiếp tới `https://flow.google.com/?hl=en` để người dùng tự đăng nhập. `state.json` chỉ lưu metadata phi bí mật (`email`, `avatarDataUrl`, `credits`, `projects`, `settings`, `jobs`), không lưu mật khẩu hay raw cookie. `AuthModal.tsx` xóa trắng ô nhập cookie ngay khi bấm submit. `sanitizeErrorMessage()` tự che `Cookie`, `Authorization`, `x-goog-api-key`, `Bearer`, các cookie phiên Google (`SID`, `SAPISID`, `__Secure-*`, `__Host-*`) và token query string. | **Đạt** |
| **Chính sách chống bypass Google** | `detectChallengeOrAuthWall()` và `classifyPublicError()` dừng ngay khi gặp `accounts.google.com`/login wall (`AUTH_REQUIRED`), 2FA/chọn tài khoản (`NEEDS_ATTENTION`), CAPTCHA tương tác hoặc `PUBLIC_ERROR_UNUSUAL_ACTIVITY` (`CAPTCHA_OR_CHALLENGE`). Không có mã giải/vượt CAPTCHA. | **Đạt** |
| **Network endpoints & đích đến** | Chỉ kết nối tới: (1) loopback CDP `http://127.0.0.1:<port>/json/version`; (2) tên miền chính thức của Google (`https://flow.google.com`, `https://accounts.google.com/ServiceLogin?passive=true...`, `https://labs.google/fx/api/trpc/media.getMediaUrlRedirect`, CDN media Google `flow-content.google`, `*.googleusercontent.com`, `storage.googleapis.com`); (3) GitHub (`api.github.com` và `raw.githubusercontent.com` cho repo `LanceHE6/agy-google-flow`) **chỉ khi người dùng tự bấm Check Updates**. Quét toàn bộ `ui/dist/studio.html`: không có URL bên thứ ba, không telemetry, không tracking. | **Đạt** |
| **Tải ảnh, lưu ảnh & đồng bộ dữ liệu** | Chỉ tải media từ URL ảnh/video của project Flow (`FLOW_MEDIA_URL_RE` / DOM tile), kiểm tra `content-type` (từ chối `text/html` và `application/json`), lưu vào `outputDir`. Các tool `get_media_preview`, `save_media_copy`, `delete_media` đều kiểm tra `_assertRecordedOutput()` (chỉ cho phép thao tác trên file đã ghi nhận trong `state.json`). `browse_directories` chặn `.ssh`, `.gnupg`, `.aws`, `.config/gh` (có kiểm tra `realpathSync` chống symlink). | **Đạt** |
| **MCP tools xóa media / sửa dữ liệu Google Flow** | `delete_job` (`deleteRemote: true`) và `delete_media` (`deleteRemote: true`) có khả năng xóa asset trên Google Flow (qua UI delete hoặc RPC `pGCYOe`, gồm fallback so khớp SHA-256). **Biện pháp bảo vệ có sẵn:** cả 2 tool đều đặt `visibility: ["app"]` (**App-only** — agent chat không gọi trực tiếp được, chỉ kích hoạt khi người dùng thao tác trong UI và chọn tùy chọn xóa remote). `flow_create_project` được mở cho model (chỉ tạo project mới, không xóa dữ liệu, không tốn credit). | **Kiểm soát được** |
| **Cơ chế Updater (`server/updater.mjs`)** | Gồm `check_plugin_update` và `apply_plugin_update`, đều là `visibility: ["app"]` (không tự động chạy ngầm khi khởi động). `apply_plugin_update` kiểm tra worktree sạch (`git status --porcelain`), chỉ dùng `git pull --ff-only` từ `origin`, chỉ chạy `npm install --omit=dev` (tham số cố định, không nội suy input người dùng) khi hash `dependencies`/`package-lock.json` thay đổi. | **Rủi ro trung bình — có kiểm soát** |
| **Lifecycle scripts npm (`package-lock.json`)** | Kiểm tra toàn bộ 114 runtime packages (`prod`) và 74 `dev` packages: **`0` runtime package có `hasInstallScript`**. Duy nhất `esbuild` có install script nhưng thuộc `devDependencies` và **không** được cài khi chạy `npm install --omit=dev`. | **Đạt** |
| **`npm audit --omit=dev`** | Phát hiện **1 cảnh báo High**: `zod < 4.6.6` (`GHSA-mrhx-c7xc-m3w5` — nguy cơ cạn kiệt bộ nhớ khi validate collection cực lớn có ràng buộc; bản vá `zod@4.6.7` là breaking change). | **Rủi ro thấp trong bối cảnh local stdio** |
| **Rủi ro tiêu thụ credit ngoài ý muốn** | `flow_generate` được mở cho cả model và app; mặc định `maxCreditsPerJob: null` (chưa đặt trần credit). Nếu gọi nhầm `flow_generate`, job sẽ gửi lên Google Flow và tiêu thụ credit. Đã có cơ chế kiểm tra quote (`readCreditQuoteFromOverlay`) và so với `maxCredits` / `liveCredits` trước khi bấm Generate. | **Cần kỷ luật vận hành** |

**Kết luận Phase B:** Không phát hiện dấu hiệu credential exfiltration, gửi cookie/token ra bên thứ ba, thực thi mã từ xa đáng ngờ hay xóa dữ liệu không kiểm soát. Đủ điều kiện an toàn để chuyển sang Phase C (lưu ý: không tuyên bố plugin "an toàn tuyệt đối", cần áp dụng các biện pháp kiểm soát ở Mục 4).

---

## 4. Các rủi ro đã phát hiện và cách xử lý

1. **Rủi ro 1 — Cảnh báo `npm audit` trên `zod < 4.6.6` (`GHSA-mrhx-c7xc-m3w5`, High):**
   - *Bản chất:* Lỗi DoS bộ nhớ khi validate dữ liệu collection cực lớn từ nguồn không tin cậy.
   - *Cách xử lý:* Trong cấu trúc stdio MCP cục bộ, input chỉ đến từ Antigravity và Studio UI nội bộ với schema phẳng; không tự ý nâng cấp ép `zod@4.6.7` (sẽ vi phạm ràng buộc không sửa mã nguồn/dependency plugin và có thể gây breaking change). Ghi nhận và theo dõi bản cập nhật chính thức của upstream.
2. **Rủi ro 2 — One-click Updater (`apply_plugin_update`) kéo mã mới chưa audit:**
   - *Bản chất:* Nếu người dùng bấm `Pull Update` trong Studio Settings, plugin sẽ `git pull --ff-only` commit mới từ GitHub mà chưa qua kiểm tra mã nguồn.
   - *Cách xử lý:* Giữ nguyên commit SHA đã audit (`a536cc64bb4dc5d486ed583b228b48ba371ae3c4`); **không** bấm `Pull Update` nếu chưa audit diff upstream trước.
3. **Rủi ro 3 — Tiêu thụ credit ngoài ý muốn qua `flow_generate`:**
   - *Bản chất:* `flow_generate` hiển thị cho agent chat và `maxCreditsPerJob` mặc định là `null`.
   - *Cách xử lý:* Trong Task 08C-1.2 tuyệt đối không gọi `flow_generate`. Khuyến nghị chủ dự án sau khi đăng nhập có thể đặt ngưỡng trần `Max credits per job` trong **Settings** của Studio nếu muốn kiểm soát chi phí.
4. **Rủi ro 4 — Cờ `--no-sandbox` ở chế độ headless Chromium (`server/browser.mjs:1085`):**
   - *Bản chất:* Trình duyệt headless được khởi chạy với `--no-sandbox` để tương thích môi trường Linux/container.
   - *Cách xử lý:* Trình duyệt chỉ truy cập trang chính thức Google Flow / Google Accounts (không dùng để duyệt web bên thứ ba); cửa sổ Standalone Login Window (`openLoginWindow`) **không** dùng `--no-sandbox`.
5. **Rủi ro 5 — Máy Windows chưa cài Google Chrome, sẽ dùng fallback Microsoft Edge:**
   - *Bản chất:* `findChromeExecutable()` tự động chọn `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` (`v159.0.4402.55`).
   - *Cách xử lý:* Hoàn toàn được mã nguồn plugin hỗ trợ chính thức trên Windows. Nếu chủ dự án muốn dùng Google Chrome riêng sau này, có thể cài Chrome hoặc thiết lập biến môi trường `GOOGLE_FLOW_CHROME_PATH`.
6. **Ghi chú nhỏ về tài liệu nguồn:** File `skills/google-flow/SKILL.md` trong repo có ghi ví dụ đường dẫn Linux `/home/hycer/...` của tác giả trong phần mô tả, nhưng mã chạy thực tế (`mcp_config.json` dùng `${PLUGIN_DATA}` và `server/index.mjs` dùng `os.homedir()`) đã trỏ chính xác về `C:\Users\ADMIN\.gemini\antigravity\plugin_data\google-flow`.

---

## 5. Trạng thái cài đặt plugin (Phase C)

- **Trạng thái:** **ĐÃ CÀI ĐẶT THÀNH CÔNG**
- **Thư mục cài đặt:** `C:\Users\ADMIN\.gemini\config\plugins\google-flow`
- **Branch & Commit SHA đang cài:** `main` @ `a536cc64bb4dc5d486ed583b228b48ba371ae3c4` *(khớp 100% commit đã audit)*
- **Cài đặt runtime dependencies:** Đã chạy `npm install --omit=dev` -> `added 114 packages` (exit code `0`, không cài thêm dependency ngoài yêu cầu, không chỉnh sửa mã nguồn plugin).
- **Ảnh hưởng tới repository NIKO TOWER HOTEL:** **KHÔNG.** Đã kiểm tra `git status` của `D:\Hotel web\niko-tower-hotel` — không có mã nguồn plugin, không có thay đổi `src/`, `package.json`, `index.html`, hay ảnh tham khảo.

---

## 6. Trạng thái MCP Server (Phase D)

- **Phát hiện plugin bởi Antigravity (`GetAllPlugins`):**
  - `name`: `google-flow`
  - `dir`: `google-flow`
  - `disabled`: `false`
  - `isGlobal`: `true`
  - `skills`: `google-flow`
  - `rules`: `C:\Users\ADMIN\.gemini\config\plugins\google-flow\rules\AGENTS.md`
  - `pluginVersion`: `1.0.6`
  - `mcpServers`: `google-flow_studio` (`command: "node"`, `args: ["C:/Users/ADMIN/.gemini/config/plugins/google-flow/server/index.mjs", "--data-dir=C:/Users/ADMIN/.gemini/antigravity/plugin_data/google-flow"]`)
- **Trạng thái kết nối sau `RefreshMcpServers` (`GetMcpServerStates`):**
  - **Server Name:** `google-flow_studio`
  - **Status:** **`MCP_SERVER_STATUS_READY`**
  - **Error:** *(trống — không có lỗi)*
  - **Số lượng tools nhận diện:** **`27`**
  - **UI Entrypoints đã đăng ký trên `open_studio`:**
    - `MCP_APP_ENTRYPOINT_TYPE_AUX_PANE` — title: `"Google Flow"`
    - `MCP_APP_ENTRYPOINT_TYPE_GLOBAL` — title: `"Google Flow"`
    - `resourceUri`: `ui://google-flow/studio.html`
- **Kiểm tra read-only giao thức MCP stdio (`mcp_smoke.mjs` trên thư mục scratch độc lập, không đụng dữ liệu live và không tốn credit):**
  - `initialize`: thành công (`google-flow-studio` v`1.0.6`).
  - `resources/list`: trả về đúng `ui://google-flow/studio.html` (`mimeType: text/html;profile=mcp-app`, kích thước `997,425 bytes`).
  - `flow_list_models`: trả về đầy đủ 3 model **Nano Banana** (`Nano Banana 3`, `Nano Banana 2.1`, `Nano Banana 2 Lite`, hỗ trợ 14 aspect ratio và `i2i`/`ingredients` reference images) và 2 model video (`Omni 1.2 Flash`, `Veo 3.1 - Lite`).
  - `open_studio`: trả về `ok: true`, `version: 1.0.6`, `localCommitShort: a536cc6`.
- **Cấu hình MCP khác:** `C:\Users\ADMIN\.gemini\config\mcp_config.json` giữ nguyên `0 bytes`, không bị thay đổi.

---

## 7. Danh sách 27 công cụ Google Flow mà Antigravity đã nhận diện

### 7.1. Công cụ mở cho Model & App (`13` tools)
1. `open_studio` *(MCP App entrypoint — `ui://google-flow/studio.html`)*
2. `flow_get_account_status`
3. `flow_list_models`
4. `flow_generate` *(tiêu thụ credit — **KHÔNG** chạy trong Task 08C-1.2)*
5. `flow_get_job`
6. `flow_cancel_job`
7. `flow_list_projects`
8. `flow_select_project`
9. `flow_create_project`
10. `flow_sync_project_media`
11. `set_auth_status`
12. `create_job`
13. `update_job`

### 7.2. Công cụ chỉ dành riêng cho Studio UI (`visibility: ["app"]`, `14` tools)
14. `get_state`
15. `update_settings`
16. `delete_job`
17. `delete_media`
18. `get_media_preview`
19. `save_media_copy`
20. `upload_reference_media` *(tiếp nhận ảnh tham chiếu từ UI vào `<dataDir>/uploads/`)*
21. `browse_directories`
22. `browser_open_login_window` *(mở Standalone Login Window)*
23. `browser_check_auth` *(Verify Session)*
24. `browser_import_cookies`
25. `browser_clear_auth`
26. `check_plugin_update`
27. `apply_plugin_update`

---

## 8. Trạng thái đăng nhập và Verify Session (Phase E)

- **Trạng thái hiện tại trong `state.json`:**
  - `auth.status`: **`unknown`**
  - `account.email`: *(trống)*
  - `account.credits`: `null`
  - `auth.lastVerifiedAt`: `null`
- **Tình trạng:** **CHỜ CHỦ DỰ ÁN THAO TÁC ĐĂNG NHẬP THỦ CÔNG.** Theo yêu cầu an toàn của Phase E, agent dừng đúng bước này, không yêu cầu mật khẩu/cookie trong chat, không dùng Cookie Import và không giả định đăng nhập đã thành công.

---

## 9. Đường dẫn dữ liệu plugin và thư mục lưu output

| Vai trò | Đường dẫn thực tế trên máy | Trạng thái |
| :--- | :--- | :---: |
| **Thư mục plugin** | `C:\Users\ADMIN\.gemini\config\plugins\google-flow` | Đã cài đặt |
| **Thư mục dữ liệu plugin (`${PLUGIN_DATA}`)** | `C:\Users\ADMIN\.gemini\antigravity\plugin_data\google-flow` | Đã khởi tạo |
| **File trạng thái cục bộ** | `C:\Users\ADMIN\.gemini\antigravity\plugin_data\google-flow\state.json` | Đã khởi tạo |
| **Thư mục lưu output mặc định** | `C:\Users\ADMIN\.gemini\antigravity\plugin_data\google-flow\outputs` | Đã khởi tạo |
| **Thư mục staging ảnh tham chiếu** | `C:\Users\ADMIN\.gemini\antigravity\plugin_data\google-flow\uploads` | Đã khởi tạo |
| **Chrome/Edge profile phiên đăng nhập** | `C:\Users\ADMIN\.gemini\antigravity\plugin_data\google-flow\chrome-profile` | Sẽ tự tạo khi mở Login Window lần đầu |

---

## 10. Kết quả kiểm tra từng tiêu chí (Phân biệt rõ trạng thái thực tế)

| Tiêu chí | Phân loại trạng thái | Ghi chú kiểm chứng thực tế |
| :--- | :---: | :--- |
| Kiểm tra môi trường trước cài đặt | **Đã thực sự kiểm tra** | Node `v26.13.1`, npm `11.20.0`, Git `2.56.0`, Edge Chromium `159.0.4402.55`, Antigravity LS `OK`, `mcp_config.json` trống. |
| Security Audit mã nguồn & dependencies | **Đã thực sự kiểm tra** | Đọc đủ 12 file lõi + UI + `studio.html` + `package-lock.json` + `npm audit --omit=dev`. Không có rủi ro nghiêm trọng cản trở cài đặt. |
| Cài đặt plugin đúng thư mục cấu hình | **Đã cài đặt** | Cài tại `C:\Users\ADMIN\.gemini\config\plugins\google-flow` đúng SHA `a536cc64bb4dc5d486ed583b228b48ba371ae3c4` + `npm install --omit=dev` (114 packages). |
| Cô lập khỏi repo NIKO TOWER HOTEL | **Đã thực sự kiểm tra** | Repo `D:\Hotel web\niko-tower-hotel` không bị thêm code plugin hay đổi dependency. |
| Antigravity nhận diện plugin & MCP server | **Đã kết nối** | `GetAllPlugins` nhận diện `google-flow`; `GetMcpServerStates` xác nhận `google-flow_studio` = `MCP_SERVER_STATUS_READY` (0 lỗi, 27 tools). |
| Danh sách model Nano Banana | **Đã thực sự kiểm tra** | Kiểm chứng qua `flow_list_models`: có đủ `Nano Banana 3` (`1k`/`2k`, thinking `low`/`medium`/`high`, 14 ratios, `i2i`/`ingredients`), `Nano Banana 2.1`, `Nano Banana 2 Lite`. |
| Chức năng đính kèm ảnh tham chiếu & đồng bộ media (ở mức MCP tool) | **Đã kết nối (mức đăng ký tool)** | `upload_reference_media`, `flow_generate` (`referenceImagePaths`), `flow_sync_project_media` đã đăng ký đầy đủ trên `google-flow_studio`; chưa chạy thao tác live vì chưa đăng nhập. |
| Thư mục output cục bộ | **Đã thực sự kiểm tra** | `C:\Users\ADMIN\.gemini\antigravity\plugin_data\google-flow\outputs` đã tồn tại và ghi nhận trong `state.json`. |
| Không tiêu thụ credit | **Đã thực sự kiểm tra** | `state.json` có `"jobs": []`; không gọi `flow_generate` hay bất kỳ tác vụ tốn credit nào. |
| Mở Studio workbench trên UI Antigravity | **Chưa thể xác minh trực quan** | Đã xác minh MCP resource `ui://google-flow/studio.html` và entrypoints `aux_pane`/`global` hoạt động ở mức server, nhưng cần chủ dự án mở thực tế trên giao diện Antigravity. |
| Đăng nhập tài khoản & `Verify Session` | **Chưa thể xác minh (Chờ chủ dự án)** | Đang ở `auth.status = "unknown"`, chờ chủ dự án đăng nhập thủ công qua Standalone Login Window. |
| Kiểm tra gọi tool trực tiếp từ Antigravity Chat sau đăng nhập | **Chưa thể xác minh (Chờ lượt tiếp theo + đăng nhập)** | Plugin và 13 model-visible MCP tools được nạp vào Language Server giữa lượt hiện tại và sẽ sẵn sàng trong ngữ cảnh chat ở lượt hội thoại tiếp theo sau khi chủ dự án hoàn tất đăng nhập. |

---

## 11. Các bước chủ dự án cần thao tác tiếp theo (Phase E & hoàn tất Phase F)

1. **Kiểm tra MCP Manager (tùy chọn):** Gõ `/mcp` trong Antigravity hoặc mở trang plugin `[Google Flow Studio](customization://google-flow)` để xác nhận server `google-flow_studio` đang ở trạng thái sẵn sàng (`Ready`).
2. **Mở Google Flow Studio workbench:** Mở từ thanh bên trái (sidebar mục **Google Flow**) hoặc nút `+` ở side pane, hoặc gõ trong lượt chat tiếp theo: `"Open Google Flow Studio"`.
3. **Đăng nhập thủ công bằng Standalone Login Window:**
   - Nhấn vào nút tài khoản (góc trên bên phải Studio) → chọn tab **Standalone Login Window** → bấm **Open Login Window**.
   - Một cửa sổ Microsoft Edge tách biệt (dùng chung profile `chrome-profile` của plugin) sẽ mở tới `https://flow.google.com/?hl=en`.
   - Đăng nhập bằng tài khoản Google có quyền dùng Google Flow; tự xác minh 2FA hoặc CAPTCHA nếu Google yêu cầu.
   - Chờ trang workspace Google Flow tải xong hoàn toàn rồi **đóng cửa sổ trình duyệt đó** *(không bấm Sign Out)*.
4. **Xác thực phiên:** Quay lại Studio workbench và bấm **Verify Session** (`Check Session`).
5. **Báo lại trong chat sau khi `Verify Session` báo đã đăng nhập:** Ở lượt tiếp theo (khi các tool `google-flow_studio` đã xuất hiện trực tiếp trong chat), agent sẽ chạy bước xác thực cuối Phase F chỉ-đọc (`flow_get_account_status({ refresh: false })`, `flow_list_models`, `flow_list_projects({ refresh: false })`) — **không tạo ảnh, không tốn credit** — để chuyển kết luận sang **`PASS`** hoàn toàn trước khi bước sang Task 08C-2.

---

## 12. Kết luận

**`PASS WITH LIMITATIONS`**

- **Đã hoàn thành trọn vẹn:** Phase A (kiểm tra môi trường), Phase B (Security Audit toàn diện), Phase C (cài đặt đúng vị trí & đúng commit SHA `a536cc64bb4dc5d486ed583b228b48ba371ae3c4` với `npm install --omit=dev`), và Phase D (tích hợp Antigravity — `google-flow_studio` đạt `MCP_SERVER_STATUS_READY` với đủ 27 tools và resource `ui://google-flow/studio.html`).
- **Giới hạn hiện tại (đúng ranh giới an toàn):** Chưa xác minh trực quan Studio UI, chưa có phiên đăng nhập Google Flow (`auth.status = "unknown"` — đang chờ chủ dự án đăng nhập thủ công qua Standalone Login Window và bấm `Verify Session`), và chưa gọi thử tool read-only từ lượt Antigravity Chat tiếp theo sau khi đăng nhập.
- **Không tiêu thụ credit và không ảnh hưởng repository website NIKO TOWER HOTEL.**
