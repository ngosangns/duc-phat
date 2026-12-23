# Kiểm chứng hình thức

Hai lớp, cùng nhắm vào ánh xạ bản đọc và trạng thái điều hướng.

```bash
task formal                    # cả hai lớp
bash formal/run-tests.sh       # property test trên code thật (cần web/public/data: task web:data)
bash formal/run-specs.sh       # mô hình TLA+ (cần Java; tự tải tla2tools.jar v1.7.4, kiểm sha256)
```

## Bất biến trên code thật (`tests/`)

Bundle đúng `web/src/{editions,reading,resolve,catalog}.ts` với catalog thật. Phần hữu hạn được duyệt hết (mọi trang, mọi hàng, mọi bản); URL bất kỳ và chuỗi thao tác được sinh bằng fast-check (`FC_SEED`, `FC_RUNS`).

| ID | Bất biến |
| --- | --- |
| I1 | Mọi URL đều cho một view hợp lệ, không bao giờ ném lỗi |
| I2 | Mọi link trên mọi trang (trước, sau, tab) đều mở được |
| I3 | Nhiều nhất một hàng sidebar là "đang đọc", và hàng đó trỏ đúng trang đang mở |
| I4 | Hàng vừa chọn vẫn là hàng đang đọc, ở mọi bản có nó |
| I5 | Đổi bản đi theo hàng đang đọc, đổi ngược lại về đúng trang cũ |
| I6 | "Bài sau" đi qua mỗi trang đúng một lần, "bài trước" đảo ngược lại |
| I7 | Chuỗi bất kỳ gồm bấm hàng, tab, mũi tên, back, forward, tải lại luôn ở trạng thái hợp lệ |

Ngoại lệ có chủ ý: tương ưng 49, 50, 53 của bản sưu tầm chia thành nhiều phẩm, nên link mở trang mục lục chương (`CHAPTER_LISTS` trong `tests/reader.mjs`). Thêm trang cụt mới thì test hỏng.

## Mô hình TLA+ (`specs/`)

Mỗi mô hình có cấu hình `before` (thiết kế cũ, TLC phải tìm ra phản ví dụ) và `after` (phải đúng).

| Mô hình | Lỗi thật được mô hình hóa | Code |
| --- | --- | --- |
| `PageWalk` | "Bài sau" đi theo hàng sidebar bị lặp vòng khi nhiều hàng chung trang | `web/src/reading.ts` |
| `SavedPlace` | Mở tab Giải nghĩa ghi đè vị trí đọc; cuộn trong lúc trang sau đang tải bị mất | `web/src/pages/reader.tsx`, `web/src/session.ts` |
| `PinnedRow` | Chọn hàng chung trang không đổi hàng đang đọc | `web/src/pin.ts`, `web/src/reading.ts` |

Mô hình TLA+ viết tay theo code, không sinh từ code: sửa các file trên thì phải xem lại mô hình.
