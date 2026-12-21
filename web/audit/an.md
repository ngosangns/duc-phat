# Rà soát Tăng Chi Bộ (Aṅguttara Nikāya)

Ngày: 2026-12-21. Công cụ: `web/scripts/audit-toc.mjs an --data dist/data --dist dist --json`, `web/test/toc-an.test.mjs`. Số hiệu và cấu trúc đối chiếu với SuttaCentral (`web/audit/canon-an.json`, sinh từ `bilara-data` commit `8105c9fa`).

## Nguồn và số lượng

| Nhánh | Trước (đơn vị đọc) | Sau (đơn vị đọc) | Ghi chú |
|---|---:|---:|---|
| pali | 1.340 | 1.352 | Thêm 12 heading phẩm cho chương 1 (31 phẩm, đủ theo SuttaCentral); giữ cách đánh số CST theo từng phẩm |
| vn | 176 | 176 | Không đổi; trang theo phẩm của HT. Thích Minh Châu |
| new | 1.416 | 1.874 | Gồm 1.874 trang bài, chưa tính 11 trang mở đầu; sau khi chuẩn hóa số hiệu và tách/ghép theo canon |

Tổng số đơn vị trang: pali 1.352, vn 176, new 1.885 (gồm 11 trang mở đầu). Trước sửa, catalog `new` có 1.427 trang (gồm 11 trang mở đầu) và 483 heading AN nằm trong trang gộp; sau sửa không còn trang gộp.

## Lệch mục lục đã sửa (nhánh new)

Các sửa đổi dùng số SuttaCentral thay cho số liên tục của nguồn Pāli trong kho; nội dung không thay đổi. Nhiều bài trùng tụng trong nguồn được gộp thành một trang theo đúng dải số của SuttaCentral.

- **Một Pháp**: chuẩn hóa toàn bộ 323 heading 1.1–1.627, gồm 1.81 về phẩm 8; 1.297–1.305; 1.333–1.377; 1.378–1.393; 1.394; 1.575; 1.616; 1.627; thêm các phẩm 14–31 và tách nhóm Etadaggavaggo, Aṭṭhānapāḷi, Ekadhammapāḷi. Nguồn Pāli CST gộp một số nhóm viết tắt (như 1.297–305) nên giữ một heading nhóm.
- **Hai Pháp**: gộp 2.20 (hai nửa thành một bài); chuẩn hóa 2.180–2.479; thêm phẩm 16–19 (Kodhapeyyāla, Akusalapeyyāla, Vinayapeyyāla, Rāgapeyyāla); bỏ heading trùng.
- **Ba Pháp**: gộp 3.47 (Saṅkhatalakkhaṇa và Asaṅkhatalakkhaṇa); tách 3.48–3.62; thêm phẩm 16–18 (Acelakavagga, Kammapathapeyyāla, Rāgapeyyāla).
- **Bốn Pháp**: thêm mục 4.106 trống theo Mahāsaṅgīti (không tạo bản dịch); tăng 49 nhãn 4.200–248 → 4.201–249 và các nhãn 4.106–199 → 4.107–200; thêm phẩm 28 Rāgapeyyāla.
- **Năm Pháp**: sửa 5.1–5.308, bỏ chín tóm tắt trùng, tách nhóm 5.264/272/286/293/303–307, thêm phẩm 27–29 (Sammutipeyyāla, Sikkhāpadapeyyāla, Rāgapeyyāla).
- **Sáu Pháp**: 6.122–124 → 6.140–142; thêm phẩm 13 Rāgapeyyāla.
- **Bảy Pháp**: 7.96–622 → 7.96–614; 7.97–99 → 7.615–617; 7.626–652 → 7.618–644; 7.653–1132 → 7.645–1124; thêm phẩm 11 Rāgapeyyāla.
- **Tám Pháp**: 8.120–146 → 8.121–147; 8.147–626 → 8.148–627; thêm phẩm 10–11 (Sāmaññavagga, Rāgapeyyāla).
- **Chín Pháp**: 9.75–81 → 9.82–94; chuyển 9.79 thành phẩm Rāgapeyyāla; thêm phẩm 10.
- **Mười Pháp**: 10.2–12 trùng → 10.156–166; 10.158–189 → 10.167–198; 10.192–201 → 10.211–220; gộp 10.199–210; 10.202–205 → 10.221–224; 10.209–211 → 10.237–239; sửa tên phẩm 20–23.
- **Mười Một Pháp**: 11.33 → 11.502–981 (thêm bản dịch nhóm Gopālasutta); 11.503–511 → 11.983–991; 11.512–671 → 11.992–1151; tách phẩm 4 Rāgapeyyāla.

Nguồn đối chiếu chính: `root/pli/ms/sutta/an` (Mahāsaṅgīti) và `translation/en/sujato/sutta/an` trong `bilara-data`; số hiệu SuttaCentral: https://suttacentral.net/an.

## Lệch nội dung đã sửa (nhánh new)

Đối chiếu mẫu 32 đơn vị thuộc đủ 11 nipāta (mỗi chương 2–4 đơn vị) với Pāli Mahāsaṅgīti và bản Anh của Bhikkhu Sujato. Dùng Sujato vì bản Việt sưu tầm của HT. Thích Minh Châu chỉ có trang theo phẩm, không tách từng bài để đối chiếu 1–1; bản Sujato có đủ từng bài và tương ứng với bản Pāli Mahāsaṅgīti.

Mẫu: 1.1, 1.82, 1.110, 1.140, 1.261, 1.297–305, 1.333–335, 1.394, 1.616, 2.1, 2.20, 2.37, 2.230–279, 2.320–479, 3.1, 3.47, 3.61, 3.62, 3.156–162, 3.163–182, 4.1, 4.107, 4.161, 5.1, 5.264, 5.304, 6.1, 6.62, 6.106, 6.140, 7.1, 7.96–614, 7.615, 8.1, 8.53, 8.118, 9.1, 9.82, 9.93, 10.1, 10.62, 10.167, 10.199–210, 10.237, 11.1, 11.17, 11.502–981, 11.982.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 3.61 | “không có chủ trương Sa-môn đúng pháp nơi tự thân” khó hiểu, lệch nghĩa `na hoti paccattaṃ sahadhammiko samaṇavādo` (“không thể tự gọi mình là Sa-môn đúng pháp”) | Pāli `an3.61:3.2`, Sujato “can’t rightly be called ascetics” | Sửa ba đoạn tương ứng |
| 3.62 | “nỗi sợ không còn mẹ con” đảo nghĩa `amātāputtika` / `samātāputtika` (“chia lìa mẹ con” / “không chia lìa mẹ con”) | Pāli `an3.62:1.1`, `an3.62:4.1`, Sujato “peril that tears mothers and children apart” | Sửa toàn bộ tiêu đề và câu trong bài |
| 10.62 | Tiêu đề ghi sai `Ḍtaṇhāsuttaṃ` (chữ Ḍ thay T) | Pāli `an10.62:0.3` “Taṇhāsutta” | Sửa thành `Taṇhāsuttaṃ` |
| 4.161, 4.232, 5.1, 5.13, 7.3, 7.5, 8.53, 8.63 | Tên Pāli ghi `Saṃkhitta…` thay vì `Saṅkhitta…` của Mahāsaṅgīti | Pāli root tương ứng | Sửa về `Saṅkhitta…` |

Các khác biệt tên gọi như `Saṃkhitta`/`Saṅkhitta` trước đây và tên Việt hóa không bị coi là lỗi nội dung; các đoạn trùng tụng viết gọn theo quy ước `docs/independent-translation-guide.md` mục 4 được giữ.

## Kiểm tra liên kết và trạng thái còn lại

- `audit-toc.mjs an --data dist/data --dist dist` sau sửa: 0 cảnh báo mục lục; 0 liên kết hreflang/canonical/tab sang chương khác.
- `web/test/toc-an.test.mjs`: xác nhận phủ đủ canon-an, thứ tự, phạm vi và các nhãn đã sửa.
- Nhánh pali đã thêm đủ 31 heading phẩm của chương 1 theo SuttaCentral; các chương còn lại vẫn giữ trang theo phẩm hoặc gộp bài theo nguồn CST. Nhánh vn giữ trang theo phẩm của bản sưu tầm; chưa tách từng bài. Các khác biệt này được ghi nhận, không làm hỏng liên kết ba bản.
- Bản Pāli chưa được rà toàn văn; mẫu 191 trang trước đây chỉ xác nhận đoạn ngắn trùng VRI, không chứng minh toàn bộ bài đúng. Chưa đối chiếu toàn bộ 1.874 bài của nhánh new.
