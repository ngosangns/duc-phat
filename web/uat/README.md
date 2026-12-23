# UAT — trang đọc

Kịch bản người dùng chạy bằng Chrome thật (`playwright-core`, cần Google Chrome) trên ba cỡ màn hình: desktop 1440×900, tablet 820×1180, mobile 390×844.

```bash
task web                 # build web/dist trước khi chạy local
task uat                 # local: wrangler pages dev trên web/dist
task uat:prod            # https://phat.gnas.dev
cd web && node uat/run.mjs --target prod --record --only UAT-02,UAT-08
```

Nếu Chrome trên máy không khởi chạy được, đặt `CHROME_PATH` trỏ tới một bản Chromium khác (e2e cũng đọc biến này).

Tùy chọn: `--target local|prod|<url>`, `--record` (video + trace), `--headed`, `--only <id,…>`, `--out <thư mục>`.
Mã thoát: `0` đạt, `1` có bước FAIL, `2` sai tham số, `4` chưa build.

Báo cáo nằm ngoài repo: `~/ns-buddha-uat/results/<thời điểm>-uat-<đích>/` (đổi bằng `UAT_RESULTS_DIR`), gồm `summary.md`, `summary.json`, `videos/` khi `--record`, trace của story bị lỗi. Mỗi bước là PASS, FAIL hoặc SKIP (bước trước đã hỏng). Request bình luận bị chặn và trả giả, nên UAT không đụng dịch vụ ngoài.

## Test case

| ID | Nội dung | Màn hình |
| --- | --- | --- |
| UAT-01 | Kệ sách → mục lục tập → bài kinh → về kệ | cả ba |
| UAT-02 | Tìm trong mục lục: tên Việt, tên Pali, tên nhóm, không khớp, xóa lọc | desktop, mobile |
| UAT-03 | Chọn hàng ở sidebar, bài trước/sau, ở cả ba bản | cả ba |
| UAT-04 | Đổi bản đọc giữ đúng bài: DN, MN, SN, AN, KN, Luật | desktop, mobile |
| UAT-05 | Các hàng từng mở sai trang (AN 1, AN 4.105, AN 3.47, AN 5.308, SN 45.172) | desktop |
| UAT-06 | Deep link, tải lại, link hash cũ, dấu `/` cuối, đường dẫn gốc, 404 | desktop, mobile |
| UAT-07 | Back / forward khôi phục trang, tab và hàng đang chọn | desktop, mobile |
| UAT-08 | Vị trí đọc, tab Giải nghĩa, đánh dấu, giao diện và cỡ chữ | desktop, mobile |
| UAT-09 | Không cuộn ngang, ngăn mục lục, tab bản đọc, phím mũi tên | cả ba |

Mỗi story còn kiểm không có lỗi JavaScript hay request hỏng.

Phần UAT chỉ lấy mẫu; độ phủ toàn bộ hàng và trang nằm ở `web/test/data-integrity.test.mjs` và [`formal/`](../../formal/README.md).
