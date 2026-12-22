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

## Rà soát theo lô: chương 1 và 2 (lượt 2026-12-22)

Đối chiếu 517 đơn vị của hai nhịp đầu: Một Pháp 323 đơn vị (bài 1.1–1.627, gồm 279 nhóm viết tắt) và Hai Pháp 194 đơn vị (bài 2.1–2.479), với `root/pli/ms/sutta/an` (Mahāsaṅgīti) và `translation/en/sujato/sutta/an` của `bilara-data`. Nguồn: https://github.com/suttacentral/bilara-data/tree/published/root/pli/ms/sutta/an và https://suttacentral.net/an.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 1.11 | “tịnh tướng” cho `subhanimitta`; quy ước mục 5 của `docs/independent-translation-guide.md` chọn “tướng đẹp” | Pāli `an1.11` `subhanimittaṃ`, Sujato “feature of beauty” | Sửa thành “tướng đẹp” |
| 1.16 | “bất tịnh tướng” cho `asubhanimitta`; làm theo quy ước “tịnh tướng” đã sửa | Pāli `an1.16` `asubhanimittaṃ`, Sujato “feature of ugliness” | Sửa thành “tướng bất tịnh” |
| 1.18 | “yếu tố tinh cần, yếu tố xuất ly” dịch sai `ārambhadhātu nikkamadhātu`; `nikkama` không phải `nekkhamma` | Pāli `an1.18` `ārambhadhātu nikkamadhātu`, Sujato “initiative, persistence” | Sửa thành “yếu tố phát khởi, yếu tố ra sức” |
| 1.255 | Tên bị tách đôi `Sūra A-MA-TRÚ (Ambaṭṭha)` cho một nhân vật `sūrambaṭṭha` | Pāli `an1.255` `sūrambaṭṭho`, Sujato “Sūra Ambaṭṭha” | Sửa thành “Sūra Ambaṭṭha” |
| 1.267 | “khởi lòng tin qua nghe danh tiếng” sai nghĩa `anussavappasannānaṃ`; “Kulaghara” sai `Kuraraghara` | Pāli `an1.267` `anussavappasannānaṃ` `kuraragharikā`, Sujato “whose confidence is based on oral transmission” | Sửa thành “lòng tin do truyền khẩu” và “Cu-la-la-gha-la (Kuraraghara)” |
| 1.347 | “vị của lợi ích” cho `attharasa` (`attha` = ý nghĩa, không phải lợi ích) | Pāli `an1.347` `attharasassa`, Sujato “taste of the meaning” | Sửa thành “vị của ý nghĩa” (3 chỗ) |
| 1.447–1.454 | Thiếu giải thoát thứ hai (chỉ hướng đến cái đẹp), đánh số diệt thọ tưởng định thành thứ bảy; thêm đoạn “hướng tâm về sắc bất tịnh” không có trong Pāli | Pāli `an1.447–454` (8 giải thoát: `Rūpī rūpāni passati`, `ajjhattaṃ arūpasaññī`, `subhanteva adhimutto`, …), Sujato 8 items | Sửa đủ 8 giải thoát |
| 1.455–1.464 | “không biến xứ” dịch sai `ākāsakasiṇa`; `dasakanipata` dùng “hư không biến xứ” | Pāli `an1.463` `ākāsakasiṇaṃ`, Sujato “universal space”; đối chiếu AN 10.26 | Sửa thành “hư không biến xứ” |
| 2.9 | Danh sách thiếu “loài cừu” (`ajeḷakā` = dê và cừu) | Pāli `an2.9` `ajeḷakā`, Sujato “goats and sheep” | Thêm “loài cừu” |
| 2.12, 2.13 | Thêm ngoặc vuông `[…]` trong bản dịch (không có trong nguồn) | `docs/independent-translation-guide.md` mục 1–5; Pāli `an2.12`, `an2.13` không có đoạn tương đương | Bỏ ngoặc, giữ câu gọn |
| 2.37 | “bên bờ sông Ca-đa-ma-đa-ha” — `bhaddasāritīre` (bờ hồ Bhaddasāri), `kaddamadaha` là hồ Kaddama theo Sujato; Pali chính là `bhaddasāritīre` | Pāli `an2.37` `varaṇāyaṃ viharati bhaddasāritīre`, Sujato “on the bank of the Kaddama Lake” | Sửa thành “bên bờ hồ Ca-đa-ma-đa-ha” |
| 2.37, 2.38 | “Ma- ha Ca-chiên-diên” có khoảng trắng thừa trong tên phiên âm | Quy ước tên phiên âm trong repo; Pāli `mahākaccāna` | Sửa thành “Ma-ha Ca-chiên-diên” |
| 2.47 | “huấn luyện bằng cách áp đặt” cho `okkācitavinītā` (Sujato “educated in fancy talk”), đối nghĩa `paṭipucchāvinītā` (“bằng cách chất vấn”) | Pāli `an2.47` `okkācitavinītā … nopaṭipucchāvinītā`, Sujato “fancy talk, not questioning” | Sửa thành “bằng lời hoa mỹ, không phải bằng cách chất vấn” |
| 2.50 | Chèn câu giải thích tiếng Việt trong ngoặc vuông `[Theo đúng khuôn mẫu như kinh trước.]` không có trong nguồn | Pāli `an2.50` `Adhammikā ca parisā dhammikā ca parisā …pe…` | Bỏ ngoặc, thay bằng “với định nghĩa như kinh trước” |
| 2.62 | “cách sống không an lạc / cách sống an lạc” dịch sai `asantasannivāsa / santasannivāsa` (sống chung với người xấu / người tốt) | Pāli `an2.62` `Asantasannivāsañca … santasannivāsañca` | Sửa toàn bài sang “sống chung với người xấu / người tốt” |
| 2.92, 2.93 | “Không biết hổ, và không biết thẹn” tách sai `ahirikañca anottappañca` (không biết hổ thẹn, và không biết sợ hãi tội lỗi) | Pāli `an2.92`, `an2.93` `ahirikañca anottappañca` / `hirī ca ottappañca` | Sửa theo mẫu 2.7–2.9 |
| 2.129 | “Tội còn có thể chữa / không thể chữa” thêm nghĩa không có trong `sāvasesā / anavasesā` (còn dư sót / không còn dư sót) | Pāli `an2.129` `sāvasesā ca āpatti, anavasesā ca āpatti`; Sujato “curable / incurable” nhưng Pāli giải nghĩa literal | Sửa thành “tội còn dư sót / không còn dư sót” (thống nhất 1.152–1.159) |
| 2.158 | “thần thông” dịch sai `iddhi` (Sujato “successes”) trong ngữ cảnh thành tựu vật chất và Pháp | Pāli `an2.158` `āmisiddhi ca dhammiddhi ca`, Sujato “success in things of the flesh and success in the teaching” | Sửa thành “thành tựu về tài vật / thành tựu về Pháp” |

Ghi chú: các khác biệt như tên Việt hóa, cách viết `Saṃ`/`Saṅ`, các câu kết phẩm, và các đoạn tóm tắt trùng tụng theo mẫu được giữ nguyên. Một số câu văn Pali ngắn hơn bản dịch do giải thích thêm từ ngữ nhưng không làm đảo nghĩa.

## Rà soát theo lô: chương 3–11 (lượt 2026-12-22)

Đã quét tự động toàn bộ 1.357 đơn vị chương 3–11 (Ba Pháp 158, Bốn Pháp 277, Năm Pháp 271, Sáu Pháp 125, Bảy Pháp 101, Tám Pháp 96, Chín Pháp 82, Mười Pháp 211, Mười Một Pháp 36) đối chiếu `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an` và bản Việt: so độ dài, danh sách thuật ngữ, phủ định, hình thức lặp, số mục và tên trong ngoặc. Đọc đối chiếu thủ công chương 3 (158 đơn vị) và các đơn vị bị cờ ở chương 4–11. Nguồn: https://github.com/suttacentral/bilara-data/tree/published/root/pli/ms/sutta/an và https://suttacentral.net/an.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 3.12 | “đã làm lễ quán đảnh chiến thắng trận chiến” thêm việc không có trong `saṅgāmaṃ abhivijinitvā vijitasaṅgamo` | Pāli `an3.12`, Sujato “won victory in battle, establishing himself as foremost in battle” | Sửa thành “đã chiến thắng trận chiến” |
| 3.13 | Trích dẫn bị rút thành “ta cũng sẽ...!” trong khi Pāli và Sujato nêu đủ nội dung đoạn tận lậu hoặc | Pāli `an3.13:6.6` `kudāssu nāma ahampi āsavānaṁ khayā …pe…`, Sujato mở đủ câu | Khôi phục câu đầy đủ |
| 3.14 | “không chuyển bánh xe vương quyền mà không có ai làm chuẩn mực” sai `na arājakaṁ cakkaṁ vatteti` (không có vua) | Pāli `an3.14:1.1`, Sujato “does not wield power without having their own king”; đối chiếu AN 5.133 | Sửa thành “khi không có vua” |
| 3.51, 3.52 | “chưa làm chỗ nương sợ hãi” thiếu đối tượng của `akatabhīruttāṇā` (4 chỗ) | Pāli `an3.51`, `an3.52` `akatabhīruttāṇā`, Sujato “haven’t made a shelter from fear” | Sửa thành “chưa làm chỗ nương cho kẻ sợ hãi” |
| 3.74, 9.38 | `nigaṇṭho nāṭaputto` bị tách đôi thành “Ni kiền tử (Nigaṇṭha) Ni-kiền-tử (Nāṭaputta)” | Pāli `an3.74:2.1`, `an9.38`, Sujato “Jain ascetic of the Ñātika clan” | Sửa thành “Nigaṇṭha Ni-kiền-tử (Nāṭaputta)” |
| 3.130 | `nānupādāya āsavehi cittaṁ vimuccati` dịch thành “không giải thoát …, không còn chấp thủ”; `amatāya dhātuyā` dịch thành “giới tử” (2 chỗ) | Pāli `an3.130`, Sujato “not freed from the defilements by not grasping”, “the element of freedom from death” | Sửa thành “không … nhờ không chấp thủ” và “giới bất tử” |
| 4.171 | `sampajāno / asampajāno` dịch thành “với chánh tri / không với chánh tri” (6 chỗ) | Pāli `an4.171`, Sujato “after deliberation / without deliberation”; quy ước repo: `sampajāna` = tỉnh giác | Sửa thành “có tỉnh giác / không có tỉnh giác” |
| 6.30 | `hatthiratanaṁ, assaratanaṁ, maṇiratanaṁ` dịch thành “ngọc voi, ngọc ngựa, ngọc ma-ni” | Pāli `an6.30`, Sujato “elephant-treasure, horse-treasure, jewel-treasure” | Sửa thành “voi báu, ngựa báu, châu báu” |
| 6.30, 10.172 | “Ma- ha Ca-chiên-diên” có khoảng trắng thừa (2 chỗ) | Pāli `mahākaccāna`; quy ước tên phiên âm trong repo | Sửa thành “Ma-ha Ca-chiên-diên” |
| 7.95, 7.96–7.614 | Bốn hạng Bát-niết-bàn bị dịch sai: `antarāparinibbāyī` → “Trung gian Niết-bàn”, `upahaccaparinibbāyī` → “Tổn hại Niết-bàn”, `asaṅkhāraparinibbāyī` → “Vô hành Niết-bàn”, `sasaṅkhāraparinibbāyī` → “Hữu hành Niết-bàn” | Pāli `an7.95`, `an7.96–7.614`; Sujato “between one life and the next / upon landing / without extra effort / with extra effort”; đối chiếu AN 7.16–7.19 | Sửa theo thuật ngữ AN 7.16–7.19: “Trung Bát-niết-bàn”, “Sinh Bát-niết-bàn”, “Vô Hành Bát-niết-bàn”, “Hữu Hành Bát-niết-bàn” |

Ghi chú: đã giữ cách diễn đạt cứng nhưng không đảo nghĩa, ví dụ “vốn có tánh chết” (AN 4.184). Chưa ghi nhận nghi vấn cần sửa thêm ở mức chắc chắn. Còn lại cần đọc thủ công từng câu các chương 4–11 (1.199 đơn vị), nhất là các bài dài 3.60, 3.65, 3.70, 3.91, 3.100, 3.102, 4.238, 5.49, 5.68, 5.139, 5.196, 7.16–7.19, 7.35, 8.20, 9.36, 10.172, 10.217–10.218, 10.223–10.224; chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, đọc thủ công (lượt 2026-12-22, tiếp)

Tiếp tục đối chiếu `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an` và bản Việt cho các đơn vị chương 4–11 còn lại. Lượt này đọc thủ công từng câu các nhóm chính: Bốn Pháp 4.17–74, 4.85–100, 4.124–140, 4.151–171, 4.184–258, 4.263–273; Năm Pháp 5.49, 5.58, 5.68, 5.139, 5.181–196; Sáu Pháp 6.30, 6.57, 6.92–94; Bảy Pháp 7.16–21, 7.28–35, 7.61, 7.74, 7.86–91; Tám Pháp 8.19–20, 8.46–47, 8.52, 8.57–60; Chín Pháp 9.12, 9.36, 9.44, 9.48; Mười Pháp 10.20, 10.106, 10.108, 10.120, 10.172, 10.174, 10.217–218, 10.223–224; Mười Một Pháp 11.502–981. Các đơn vị còn lại vẫn được quét tự động nhưng chưa đọc thủ công từng câu.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 4.234 | Trong bài Đức Phật nói với Bà-la-môn Sikhāmoggallāna, bản Việt đổi cách xưng hô trong bốn đoạn định nghĩa nghiệp thành “này các thầy” (5 chỗ), trái với Pāli dùng `brāhmaṇa` | Pāli `an4.234:4.2`, `5.2`, `6.2`, `7.2`, `7.3`; Sujato “Brahmin” | Sửa thành “này Bà-la-môn” |
| 5.192 | Giai cấp thứ ba ghi “Vesya”, trong khi Pāli `vessī / vessa` và AN 5.196, 8.19, 8.20 dùng “Vessa” | Pāli `an5.192` `vessiṁ`, `vessimpi`; Sujato “peasant” | Sửa thành “Vessa” (2 chỗ), đồng bộ AN 5.196 |
| 6.94 | `aññaṁ satthāraṁ uddisituṁ` dịch thành “chỉ một đạo sư khác” (sai nghĩa chỉ định) | Pāli `an6.94`, Sujato “dedicate themselves to another teacher”; đối chiếu AN 1.276 | Sửa thành “tôn xưng một bậc đạo sư khác” |
| 7.61 | “Ta cũng không không tán thán” trùng phủ định, khó hiểu; Pāli `na panāhaṁ … na vaṇṇayāmi` nghĩa “không phải không tán thán” | Pāli `an7.61:11.6`, Sujato “Nor do I criticize all kinds of closeness” | Sửa thành “Ta cũng không phải không tán thán” |
| 9.12 | Bốn hạng Bát-niết-bàn dùng thuật ngữ cũ “Trung gian / Tổn hại / Vô hành / Hữu hành Bát-niết-bàn” | Pāli `an9.12` `antarāparinibbāyī`, `upahaccaparinibbāyī`, `asaṅkhāraparinibbāyī`, `sasaṅkhāraparinibbāyī`; đối chiếu AN 7.16–7.19 | Sửa theo thuật ngữ AN 7.16–7.19: “Trung / Sinh / Vô Hành / Hữu Hành Bát-niết-bàn” |
| 10.20, 10.93, 10.95, 10.96 | “Như Lai không tồn tại cũng không không tồn tại sau khi chết” (10 chỗ) trùng phủ định, khó hiểu cho `neva hoti na na hoti tathāgato paraṁ maraṇā` | Pāli `an10.20`, `an10.93`, `an10.95`, `an10.96`; Sujato “A Realized One neither still exists nor no longer exists after death” | Sửa thành “cũng không phải không tồn tại sau khi chết” |

Ghi chú: các chỗ khác như “Ly- xa”, “Mạt- la”, “Diệm-mâu- na”, “Ni kiền tử” là biến thể tên phiên âm đã có trong toàn repo; không sửa tự ý theo quy ước giữ tên hiện có. Còn lại cần đọc thủ công từng câu phần lớn chương 4–11 (các bài ngắn và nhóm viết tắt), và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, đọc thủ công (lượt 2026-12-22, tiếp 2)

Đối chiếu thêm các đơn vị chương 4–11 đã đọc thủ công: 4.114, 4.170–171, 4.198–200, 4.237–238; 5.49, 5.57–58, 5.68, 5.75–76, 5.139, 5.155–157, 5.176–178, 5.192–196, 5.273. Các nhóm còn lại tiếp tục được quét đối chiếu độ dài, số mục, phủ định và thuật ngữ theo `root/pli/ms/sutta/an` và `translation/en/sujato/sutta/an`. Nguồn: https://github.com/suttacentral/bilara-data/tree/published/root/pli/ms/sutta/an và https://suttacentral.net/an.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 5.76 | “đeo túi tên” bỏ mất `dhanu` (cung) trong `dhanukalāpaṃ sannayhitvā`; 10 chỗ | Pāli `an5.76` `asicammaṃ gahetvā dhanukalāpaṃ sannayhitvā`, Sujato “fastens his bow and arrows”; đối chiếu MN 50 dùng “mang theo cung và tên” | Sửa thành “mang theo cung và tên” (10 chỗ) |
| 5.157 | “xúc chạm” dịch sai `abhisajjati` trong chuỗi `abhisajjati kuppati byāpajjati patitthīyati`; 2 chỗ | Pāli `an5.157:2.2` và các đoạn tương ứng, Sujato “lose their temper, becoming annoyed”; AN 3.25, 3.27 dùng cùng công thức “xúc phạm, nổi giận, sân hận, chống đối” | Sửa thành “xúc phạm” và “không xúc phạm” |
| 5.178 | “đánh đập, trói buộc, trục xuất, hay xử theo tội danh” dịch sai `hananti vā bandhanti vā pabbājenti vā yathāpaccayaṃ vā karonti`; 11 chỗ | Pāli `an5.178:1.4`, `1.9`, `1.12` và các đoạn tương ứng; Sujato “execute, imprison, or banish them, or do what the case requires”; AN 3.100 dùng “xử theo duyên cớ” cho `yathāpaccayaṃ` | Sửa thành “xử tử, trói buộc, trục xuất, hay xử theo duyên cớ” (11 chỗ) |
| 5.273–5.285 | “Người cấp y nội: biết y nội đã cấp và chưa cấp” dịch sai `sāṭiyaggāhāpako` (“người cấp y tắm”) | Pāli `an5.273–285:10.1` `Sāṭiyaggāhāpako`, Sujato “allocator of bathing cloths”; Luật Tang dùng “y tắm” cho `sāṭiya` | Sửa thành “Người cấp y tắm: biết y tắm đã cấp và chưa cấp” |

Nghi vấn chưa sửa: 4.114 và 5.139 dịch `bheripaṇavasaṅkhatiṇavaninnādasadda` thành nhiều âm thanh (“tiếng trống, tiếng thanh la, tiếng ốc, tiếng trống nhỏ, tiếng reo hò” / “tiếng trống, chập chõa, tù và, tiếng reo hò vang dội”), trong khi Sujato ghi “drums, kettledrums, horns, and cymbals”. Cần thống nhất cách dịch `tiṇava` trước khi sửa; ghi nhận, chưa sửa. Các bài 5.176, 5.196, 4.131, 4.136, 4.138, 4.203, 4.205, 4.237–238, 5.49, 5.57–58, 5.68, 5.75, 5.155–156, 5.192–195 đã đối chiếu, không thấy lỗi nghĩa đủ chắc chắn để sửa.

Còn lại cần đọc thủ công từng câu phần lớn chương 4–11 (các bài ngắn và nhóm viết tắt), và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, đọc thủ công (lượt 2026-12-22, tiếp 3)

Đối chiếu thêm các đơn vị chương 4–11: 4.57, 4.63, 4.85, 4.121, 4.131, 4.147; 5.143, 5.251, 5.253; 6.55–56, 6.58, 6.60, 6.62–63; 7.96–7.614; 8.20, 8.51. Nguồn: `root/pli/ms/sutta/an` và `translation/en/sujato/sutta/an`; đối chiếu chéo các bài cùng công thức trong AN và Itivuttaka 106.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 4.63 | `pubbācariyā` và `pubbadevatā` dịch thành “bậc thầy đầu tiên / thiên thần đầu tiên”; `pubba` ở đây là “thuở trước”, không phải “đầu tiên” | Pāli `an4.63:1.2–1.3`, `2.2–2.3`, Sujato “first tutors / elder gods”; Itivuttaka 106 dùng “bậc thầy thuở trước / thiên thần thuở trước” | Sửa thành “bậc thầy thuở trước” và “thiên thần thuở trước” (5 chỗ) |
| 4.121 | `duggatibhaya` dịch thành “sợ ác thú”; nghĩa là sợ đọa xứ, không chỉ sợ thú dữ | Pāli `an4.121:1.3`, `6.1`, Sujato “fear of rebirth in a bad place”; AN 9.5 dùng “sợ đọa xứ” cho cùng từ | Sửa thành “sợ đọa xứ” (4 chỗ) |
| 4.131 | `antarāparinibbāyī` dịch thành “Bậc nhập Niết-bàn giữa chừng”, lệch thuật ngữ đã thống nhất AN 7.16–7.19 và 9.12 | Pāli `an4.131:7.2`, Sujato “one extinguished between one life and the next”; đối chiếu AN 7.16–7.19 | Sửa thành “Bậc Trung Bát-niết-bàn” |
| 5.143 | `antarākathā` dịch thành “câu chuyện phụ” (chuyện phụ), sai nghĩa “câu chuyện đang dở/còn dang dở” | Pāli `an5.143:1.3`, `4.4–4.5`, Sujato “what conversation was left unfinished?” | Sửa thành “câu chuyện” (3 chỗ) |

Nghi vấn chưa sửa: 6.60 có tên nhân vật `Citta Hatthisāriputta` được Việt hóa “Citta Hat-hi-sa-li-bu-đa (Hatthisāriputta)” lần đầu, sau đó giữ Pali; các tên khác trong repo (DN 9, MN 50) cũng dùng biến thể này, nên chưa đổi. 8.20 và 8.51 đối chiếu Pali/Sujato không thấy lỗi chắc chắn. Còn lại cần đọc thủ công phần lớn chương 4–11 (các bài ngắn và nhóm viết tắt), và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, đọc thủ công (lượt 2026-12-22, tiếp 4)

Đối chiếu thêm các đơn vị: 6.55, 6.62; 7.35, 7.49, 7.52, 7.55; 10.172, 10.176–177, 10.216–217. Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an`; đối chiếu chéo AN 4.167–168, 7.71 cho công thức `anupādāya`.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 6.55 | `na anupādāya āsavehi cittaṃ vimuccati` dịch thành “tâm chưa giải thoát khỏi các lậu hoặc, không còn chấp thủ”, làm “không còn chấp thủ” thành kết quả thay vì phương cách; 2 chỗ | Pāli `an6.55:1.6`, `3.1`, Sujato “not freed from defilements by not grasping”; AN 4.167–168, 7.71 | Sửa thành “chưa giải thoát khỏi các lậu hoặc nhờ không chấp thủ” (2 chỗ) |
| 6.62 | `eko parinibbānadhamma` dịch sát là “một người có pháp nhập Niết-bàn”, tối nghĩa | Pāli `an6.62:13.2`, Sujato “one is bound to become extinguished” | Sửa thành “một người sẽ nhập Niết-bàn” |

Nghi vấn chưa sửa: 7.49, 7.52, 7.55, 10.172, 10.176–177, 10.216–217 đối chiếu Pali/Sujato chưa thấy lỗi nghĩa chắc chắn. Còn lại cần đọc thủ công phần lớn chương 4–11 (các bài ngắn và nhóm viết tắt), và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, đọc thủ công (lượt 2026-12-22, tiếp 5)

Đối chiếu thêm các đơn vị: 4.167–168, 7.71–72; 8.30; 9.36, 9.41. Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an`.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 4.167–168, 7.71–72 | Công thức `anupādāya āsavehi cittaṃ vimuccati` dịch “giải thoát khỏi các lậu hoặc, không còn chấp thủ”, biến “không chấp thủ” thành kết quả thay vì phương cách; 13 chỗ | Pāli `an4.167:2.8`, `3.5`, `an4.168:2.8`, `3.5`, `an7.71`, `an7.72:18.5`, Sujato “freed from defilements by not grasping”; quy ước đã sửa ở AN 3.130 | Sửa thành “giải thoát khỏi các lậu hoặc nhờ không chấp thủ” (13 chỗ) |

Nghi vấn chưa sửa: 8.30, 9.36, 9.41 đối chiếu Pali/Sujato chưa thấy lỗi nghĩa chắc chắn. Còn lại cần đọc thủ công phần lớn chương 4–11 (các bài ngắn và nhóm viết tắt), và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, đọc thủ công (lượt 2026-12-22, tiếp 6)

Đối chiếu thêm các đơn vị: 3.31; 8.11–8.12, 8.19; 10.27, 10.29–10.30, 10.106, 10.217–10.218, 10.223–10.224. Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an`; đối chiếu chéo AN 4.63 cho `pubbācariya`.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 3.31 | `pubbācariyā` dịch thành “bậc thầy đầu tiên” (3 chỗ), lệch quy ước `pubba` = “thuở trước” đã sửa ở AN 4.63 | Pāli `an3.31:1.2`, `1.5`, `2.2`, Sujato “first tutors”; AN 4.63 dùng “bậc thầy thuở trước” | Sửa thành “bậc thầy thuở trước” (3 chỗ) |

Nghi vấn chưa sửa: 10.217–10.218, 10.223–10.224 có bản dịch rút gọn mục lặp theo quy ước `docs/independent-translation-guide.md` mục 4, nội dung liệt kê vẫn đủ; 8.11–8.12, 8.19, 10.27, 10.29–10.30, 10.106 không thấy lỗi nghĩa chắc chắn. Còn lại cần đọc thủ công phần lớn chương 4–11 (các bài ngắn và nhóm viết tắt), và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, đọc thủ công (lượt 2026-12-22, tiếp 7)

Đối chiếu thêm các đơn vị: 3.57; 5.179; 6.45; 10.117–10.118, 10.169–10.170. Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an`; đối chiếu chéo `anupādāya nibbuto` và `sabbaso anupādāya`.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 3.57, 5.179, 6.45 | `anupādāya nibbuto` / `sabbaso anupādāya` dịch thành “không chấp thủ, đã tịch diệt” / “hoàn toàn không chấp thủ”, làm “không chấp thủ” thành kết quả thay vì phương cách | Pāli `an3.57:11.2`, `an5.179:19.2`, `an6.45:26.3`, Sujato “quenched by not grasping” / “by not grasping in any way” | Sửa thành “nhờ không chấp thủ” (3 chỗ) |

Nghi vấn chưa sửa: 10.117–10.118, 10.169–10.170 đã dùng “ưa thích từ bỏ chấp thủ, không chấp thủ” theo công thức thi kệ, chưa đủ căn cứ sửa; còn lại cần đọc thủ công phần lớn chương 4–11 (các bài ngắn và nhóm viết tắt), và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, đọc thủ công (lượt 2026-12-22, tiếp 8)

Đối chiếu thêm các đơn vị: 4.114, 5.139–5.140, 6.60; 10.117–10.118, 10.169–10.170. Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an`; đối chiếu chéo MN 125 `bheripaṇavavaṃsasaṅkhaḍiṇḍimaninnāda`.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 4.114, 5.139–5.140 | `bheripaṇavasaṅkhatiṇavaninnāda` dịch thành “tiếng trống, tiếng thanh la, tiếng ốc, tiếng trống nhỏ, tiếng reo hò” / “tiếng trống, chập chõa, tù và, tiếng reo hò vang dội”, thêm “tiếng reo hò” không có trong Pāli; 4 chỗ | Pāli `an4.114:4.2`, `an5.139:3.2`, `17.2`, `an5.140:5.2`, Sujato “the thunder of the drums, kettledrums, horns, and cymbals”; MN 125 `bheripaṇavavaṃsasaṅkhaḍiṇḍimaninnāda` | Sửa theo bốn loại nhạc cụ và thống nhất với AN 6.60: “tiếng trống, tiếng thanh la, tiếng ốc, tiếng trống nhỏ vang dội” / “tiếng trống, chập chõa, tù và, trống nhỏ vang dội” (4 chỗ) |

Nghi vấn chưa sửa: 6.60 đã dùng bốn loại nhạc cụ, giữ nguyên; 10.117–10.118, 10.169–10.170 đã dùng “ưa thích từ bỏ chấp thủ, không chấp thủ” theo công thức thi kệ, chưa đủ căn cứ sửa. Còn lại cần đọc thủ công phần lớn chương 4–11 (các bài ngắn và nhóm viết tắt), và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, đọc thủ công (lượt 2026-12-22, tiếp 9)

Đối chiếu thêm các đơn vị: 9.20, 9.25–9.26; 10.63–10.64, 10.87. Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an`; đối chiếu chéo AN 5.147, AN 7.16–7.19, AN 9.12 cho `anāgamanadiṭṭhika` và bốn hạng Bát-niết-bàn.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 9.25–9.26 | `suparicita` / `cetasā cita` dịch thành “tuệ khéo quán sát” / “chất chứa bởi tâm” / “tâm khéo quán sát”; `paricita` nghĩa là củng cố, không phải quán sát; AN 9.26 còn lặp “tâm của vị Tỷ-kheo được tâm khéo quán sát” | Pāli `an9.25:1.1`, `2.1–2.10`, `an9.26:1.5`, `2.6`, `5.1–5.10`, Sujato “well consolidated with wisdom / by heart” | Sửa thành “tuệ khéo củng cố”, “tâm củng cố”, “tâm khéo củng cố” (36 chỗ) |
| 10.63–10.64 | Bốn hạng Bát-niết-bàn dùng thuật ngữ mới “diệt giữa chừng / diệt khi vừa đến / diệt không cần gia hành / diệt với gia hành”, lệch thuật ngữ đã thống nhất AN 7.16–7.19 và 9.12; 2 chỗ | Pāli `an10.63:1.7`, `an10.64:1.7` `antarāparinibbāyissa … upahaccaparinibbāyissa … asaṅkhāraparinibbāyissa … sasaṅkhāraparinibbāyissa`; Sujato “extinguished between one life and the next / upon landing / without extra effort / with extra effort” | Sửa thành “Vị Trung Bát-niết-bàn, vị Sinh Bát-niết-bàn, vị Vô Hành Bát-niết-bàn, vị Hữu Hành Bát-niết-bàn” (2 chỗ) |
| 10.87 | “nhân Tỷ-kheo Kālaṅkata” để nguyên Pali như tên riêng, tối nghĩa | Pāli `an10.87` `kālaṅkataṁ bhikkhuṁ ārabbha`, Sujato “regarding a deceased mendicant” | Sửa thành “nhân một Tỷ-kheo đã chết” |
| 9.20 | `anāgamanadiṭṭhiko` dịch thành “cho không có kiến chấp về sự đến lại”, sai nghĩa; AN 5.147 dùng “không có tri kiến về quả sẽ đến” | Pāli `an9.20:2.5`, `3.2`, Sujato “without consideration for consequences” / “with consideration for consequences”; AN 5.147 | Sửa thành “tri kiến về quả sẽ đến” (2 chỗ) |

Nghi vấn chưa sửa: 9.20 “cơm tấm với nước tương” cho `kaṇājakaṃ biḷaṅgadutiyan` (Sujato “coarse sour gruel with false black pepper”) là cách diễn đạt gần đúng, chưa đủ chắc để đổi; 10.63–10.64 và 10.87 đã sửa theo quy ước thuật ngữ hiện có. Còn lại cần đọc thủ công phần lớn chương 4–11 (các bài ngắn và nhóm viết tắt), và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, đọc thủ công (lượt 2026-12-22, tiếp 10)

Đối chiếu thêm các đơn vị chương 4–6: 4.33, 4.42, 4.47, 4.61, 4.178; 5.3, 5.7, 5.27, 5.55, 5.61, 5.115–120; 6.14–15, 6.23, 6.61, 6.73, 6.75, 6.85. Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an`.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 4.33, 4.178, 6.14–15, 6.61, 6.85 | `sakkāya` / `sakkāyanirodha` dịch thành “thân kiến / diệt thân kiến”; `sakkāya` là “hữu thân” (năm thủ uẩn), còn `sakkāyadiṭṭhi` mới là “thân kiến”; AN 5.200 đã dùng “hữu thân” | Pāli `an4.33`, `an4.178`, `an6.14`, `an6.15`, `an6.61`, `an6.85`; Sujato “substantial reality”; đối chiếu MN 44 “hữu thân” | Sửa thành “hữu thân” (34 chỗ) |
| 4.42 | Bài thi kệ dùng `attha` / `anattha` dịch thành “lợi ích / không lợi ích”, trong khi văn cảnh là ý nghĩa của câu hỏi | Pāli `an4.42:4.3`, `5.1–5.3`, Sujato “what the meaning is / what it is not” | Sửa thành “nghĩa / phi nghĩa” |
| 4.47 | `Pabhaṅkaro yattha ca atthameti` dịch thành “Bậc làm ánh sáng lặn ở đâu”, hiểu sai chủ ngữ; `abyāyiko` dịch “không suy giảm” | Pāli `an4.47:2.3–2.4`, `3.1`, Sujato “where that beacon sets”, “reliable” | Sửa thành “Nơi mặt trời lặn” và “bền vững” |
| 4.61 | `saha upajjhāyehi` dịch “cùng thầy tế”, dễ hiểu thành thầy cúng; quy ước repo dùng “thầy tế độ” cho `upajjhāya` | Pāli `an4.61`, Sujato “mentors”; đối chiếu AN 4.73, 5.56 | Sửa thành “thầy tế độ” (3 chỗ) |
| 5.3, 6.75 | `duggati pāṭikaṅkhā` dịch “chờ đợi ác thú / ác thú là điều có thể trông đợi”; `duggati` là đọa xứ, không phải loài thú; 5.3 còn dùng `saparilaha` là “bức bách” thay vì “nhiệt não” như 6.75 | Pāli `an5.3`, `an6.75`, Sujato “they can expect a bad rebirth / distress, anguish, and fever” | Sửa thành “có thể trông đợi đọa xứ” và “có tổn hại, có ưu phiền, có nhiệt não” |
| 5.7 | `asitabyābhaṅgiṃ ohāya` dịch thành “với hành trang hết sức đơn sơ”, bỏ mất “sau khi từ bỏ liềm và đòn gánh” | Pāli `an5.7:1.2`, Sujato “abandoned the scythe and flail”; MN 100 dùng “liềm và đòn gánh” | Sửa thành “sau khi từ bỏ liềm và đòn gánh” |
| 5.27 | `nirāmiso` dịch “không còn dục vọng”, sai nghĩa “không thuộc vật chất” | Pāli `an5.27:1.5`, Sujato “not of the flesh”; quy ước MN 137 dùng “không thuộc vật chất” | Sửa thành “không thuộc vật chất” |
| 5.55 | `ugghātitā` dịch “trương lên” (2 chỗ), sai nghĩa “bị thương” | Pāli `an5.55:5.2`, `8.2`, Sujato “injured” | Sửa thành “bị thương” |
| 5.61 | `ādīnavasaññā` dịch “tưởng quá hoạn”, lệch cách viết “quá họa” ở AN 7, 10 | Pāli `an5.61`, Sujato “drawbacks”; đối chiếu AN 7.500, 10.46 | Sửa thành “tưởng quá họa” |
| 5.115–120 | `yathābhataṃ nikkhittā evaṃ niraye / sagge` dịch “như bị quăng vào, như vậy ở địa ngục” (12 chỗ), khó đọc | Pāli `an5.115–120`, Sujato “placed in hell as if delivered there”; AN 5.4 dùng “chẳng khác nào bị quăng thẳng vào địa ngục” | Sửa thành “chẳng khác nào bị quăng thẳng vào địa ngục / được đưa thẳng lên cõi trời” (24 chỗ) |
| 6.23 | `saṅgo` dịch “móc dính” (3 chỗ), trong khi AN 8.56 dịch “trói buộc” và `saṅga` là trói buộc | Pāli `an6.23`, Sujato “chain”; AN 8.56 | Sửa thành “trói buộc” (3 chỗ) |
| 6.73 | Nửa sau bài phủ định `kāmesu ādīnavo na yathābhūtaṃ sudiṭṭho hoti` dịch là “chưa được thấy rõ”, trái logic “đoạn trừ sáu pháp thì có thể…” | Pāli `an6.73:2.4`, Sujato “the drawbacks … have been truly seen clearly” | Sửa thành “đã được thấy rõ” (1 chỗ) |

Nghi vấn chưa sửa: 6.73 bản Pāli nhiều khả năng có lỗi ghi chép (`na` ở cả hai nửa) nhưng bản Sujato và logic nội tại cho thấy nửa sau phải khẳng định; đã sửa theo Sujato. 6.85 “hướng đến thấp kém, ưa thích hữu thân” chỉnh chữ theo quy ước `sakkāya`; còn lại cần đọc thủ công các chương 4–11 và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, đọc thủ công (lượt 2026-12-22, tiếp 11)

Đối chiếu thêm các đơn vị chương 1–11 trong phạm vi lô này: 1.251; 2.148; 4.153–4.155, 4.187, 4.195–4.197, 4.244; 8.10, 8.17–8.18, 8.24, 8.46–8.50; 9.5; 10.119, 10.167. Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an`; đối chiếu chéo AN 4.32, 4.40, 8.46–8.50 và bản Việt sưu tầm cho `saṅgaha`.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 1.251, 2.148, 4.40, 4.153–4.155, 8.24, 8.46–8.50, 9.5 | `saṅgahavatthu` / `saṅgaha` / `saṅgāhabala` / `saṅgaṇhāti` dịch bằng “nhiếp phục”, sai nghĩa “chế ngự, khuất phục”; AN 4.32 và bản Việt sưu tầm dùng “nhiếp sự / thâu nhiếp” cho cùng nhóm từ | Pāli `an1.251`, `an2.148`, `an4.40`, `an4.153`, `an4.154`, `an4.155`, `an8.24`, `an8.46–8.50`, `an9.5` `saṅgahavatthūni`, `saṅgaṇha`, `saṅgāhabala`; Sujato “ways of being inclusive / bring together / power of inclusiveness”； AN 4.32 “bốn nhiếp sự” | Sửa thành “thu nhiếp” / “nhiếp sự” / “thu nhiếp hội chúng” / “thu nhiếp người nhà” (43 chỗ) |
| 8.17–8.18 | `vanabhaṅgena` dịch “bằng lễ vật” | Pāli `an8.17`, `an8.18` `vanabhaṅgena`; Sujato “gifts of wildflowers” | Sửa thành “bằng hoa rừng” (2 chỗ) |
| 8.10 | `niddhamatha` dịch “hãy đãi bỏ”, sai nghĩa “trục xuất, tống khứ” | Pāli `an8.10:1.4`, `5.11` `niddhamatha`, `niddhamatha kāraṇḍavaṃ`; Sujato “throw this individual out / throw out the trash” | Sửa thành “hãy trục xuất người ấy / Hãy trục xuất vỏ trấu / Trục xuất những kẻ ác dục” (3 chỗ) |
| 4.187 | “vốn đã trí” dùng `trí` như tính từ, tối nghĩa trong so sánh `paṇḍitena paṇḍitataro` | Pāli `an4.187` `paṇḍitena paṇḍitataro`; Sujato “even more astute and expert” | Sửa thành “vốn đã là bậc trí”, “còn trí tuệ hơn” (2 chỗ) |
| 4.195 | `avijjāvirāgā vijjuppādā` dịch “do ly tham đối với vô minh mà minh sinh khởi”, hiểu ngược chủ thể (vô minh mới là pháp cần ly tham) | Pāli `an4.195` `avijjāvirāgā vijjuppādā`; Sujato “due to the fading away of ignorance and the arising of knowledge”; đối chiếu SN 12.23 “do vô minh ly tham, do minh sanh khởi” | Sửa thành “do vô minh ly tham, do minh sinh khởi” (3 chỗ) |
| 4.196 | `tapojigucchā` dịch “khổ hạnh nhàm chán”, sai nghĩa `jigucchā` (ghê tởm); Sujato “mortification in disgust of sin” | Pāli `an4.196` `tapojigucchāvādā`; Sujato “fervent mortification in disgust of sin” | Sửa thành “khổ hạnh ghê tởm” (13 chỗ) |
| 4.197 | `patitthīyati` dịch “cố chấp” trong chuỗi `abhisajjati kuppati byāpajjati patitthīyati`; AN 3.25, 3.27, 5.157 dùng “xúc phạm, nổi giận, sân hận, chống đối” | Pāli `an4.197` `abhisajjati kuppati byāpajjati patitthīyati`; Sujato “lose their temper, becoming annoyed” | Sửa thành “chống đối” (6 chỗ) |
| 4.244 | `kharassarena paṇavena` dịch “đánh trống thét gào”, thêm nghĩa “thét gào” không có trong Pāli; đoạn thứ ba thiếu vế nhắc lại hành động của người đứng bên so với Pāli | Pāli `an4.244` `kharassarena paṇavena`, đoạn `bhasmapuṭaṃ`; Sujato “to the beating of a harsh drum”, “This man must have done … a sack of ashes” | Sửa thành “đánh trống rền rĩ” (2 chỗ) và bổ sung vế “Vì rằng người ấy mặc áo đen…” |
| 10.119, 10.167 | `agyāgāra` dịch “nhà thờ lửa”; Luật Tạng và toàn repo dùng “nhà lửa” | Pāli `an10.119`, `an10.167` `antarā ca velaṃ antarā ca agyāgāraṃ`; đối chiếu Luật Tạng `aggāgāra` “nhà lửa” | Sửa thành “nhà lửa” (2 chỗ) |

Nghi vấn chưa sửa: 8.24 “người nghèo thì người ta không nghĩ cần nghe như vậy” cho `daliddassa kho no tathā sotabbaṃ maññanti` (Sujato “they think one should not listen to a poor person”) đã gần nghĩa, giữ nguyên; 9.5 “Kẻ không thu nhiếp người khác” cho `asaṅgāhako` là cách diễn đạt rõ nghĩa; các bài 4.193, 4.160, 4.123, 5.103, 5.90, 4.190, 5.135, 5.193, 11.14, 11.16, 11.17 đã đọc thủ công, không thấy lỗi nghĩa chắc chắn. Còn lại cần đọc thủ công phần lớn chương 4–11 (các bài ngắn và nhóm viết tắt), và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, nhóm công thức lặp (lượt 2026-12-22, tiếp 12)

Đọc thủ công theo nhóm công thức lặp: 39 đơn vị `yathābhataṃ nikkhitto` (142 chỗ), 46 đơn vị công thức `apāyaṃ duggatiṃ vinipātaṃ nirayaṃ` và các biến thể `apāyaduggativinipāta` / `apāyaduggati` (90 chỗ), 4 đơn vị `vighātapariḷāha` (21 chỗ), 4 đơn vị `tiracchānayoni` (13 chỗ), 3 đơn vị `duggati` đơn (10 chỗ), 2 đơn vị `khomayuga` khoma (6 chỗ), 3 đơn vị `pītaṃ jānāti` (10 chỗ), 1 đơn vị `anupādāparinibbāna` (4 chỗ). Tổng 99 đơn vị, 296 chỗ. Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an`; đối chiếu chéo AN 5.4, 5.115–120, 4.121, 5.3, 6.75, 9.5.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 4.20, 4.64, 4.81–4.84, 4.212–4.220, 4.239–4.240, 4.264–4.273; 5.145, 5.173; 6.81–6.82; 10.211–10.214, 10.221–10.224 | `yathābhataṃ nikkhitto evaṃ niraye / sagge` còn dùng các lối dịch cũ “như bị quăng vào, phải sinh vào địa ngục”, “như được đặt để, được sinh lên cõi trời”, “như bị dẫn đi, bị quăng vào địa ngục”, “như được đặt vào thiên giới”, “như bị đem bỏ vào địa ngục”, “như được đưa vào thiên giới”; thêm “phải sinh”, “đặt để”, lệch câu chuẩn AN 5.4/5.115–120 | Pāli `an4.20`, `4.64`, `4.81–4.84`, `4.212–4.220`, `4.239–4.240`, `4.264–4.273`, `an5.145`, `5.173`, `an6.81–6.82`, `an10.211–10.214`, `10.221–10.224` `yathābhataṃ nikkhitto evaṃ niraye / sagge`; Sujato “placed in hell / heaven as if delivered there”; AN 5.4 | Sửa thành “chẳng khác nào bị quăng thẳng vào địa ngục / được đưa thẳng lên cõi trời” (142 chỗ) |
| 4.85, 4.121, 4.199; 5.23, 5.28, 5.68, 5.130, 5.162, 5.179, 5.211–5.217, 5.241–5.244; 6.2, 6.18, 6.54, 6.57, 6.62; 7.47, 7.64, 7.72–7.73; 8.11; 9.12, 9.27–9.28, 9.35; 10.10, 10.21, 10.30, 10.88, 10.92, 10.97, 10.217–10.218, 10.220, 10.229–10.232; 11.6, 11.14 | Công thức `apāyaṃ duggatiṃ vinipātaṃ nirayaṃ` và biến thể còn dùng “ác thú” cho `duggati` (“cõi dữ, ác thú, đọa xứ, địa ngục”, “đọa xứ, ác thú, đọa lạc, địa ngục”, “đọa xứ, ác thú, địa ngục”, “đọa xứ, ác thú, đọa lạc”, “ác thú, đọa xứ, đọa lạc, luân hồi”); `duggati` là đọa xứ, không phải loài thú; cần khớp bốn phần | Pāli `an4.85`, `4.121`, `4.199`, `an5.23`, `5.28`, `5.68`, `5.130`, `5.162`, `5.179`, `5.211–5.217`, `5.241–5.244`, `an6.2`, `6.18`, `6.54`, `6.57`, `6.62`, `an7.47`, `7.64`, `7.72–7.73`, `an8.11`, `an9.12`, `9.27–9.28`, `9.35`, `an10.10`, `10.21`, `10.30`, `10.88`, `10.92`, `10.97`, `10.217–10.218`, `10.220`, `10.229–10.232`, `an11.6`, `11.14`; Sujato “a place of loss, a bad place, the underworld, hell”; AN 4.121 “sợ đọa xứ” | Sửa thành “cõi dữ, đọa xứ, đọa lạc, địa ngục” và “cõi dữ, đọa xứ, đọa lạc” (90 chỗ) |
| 4.195; 5.200; 8.7–8.8 | `vighātapariḷāha` dịch “ưu não, nhiệt não” (4.195, 5.200) và “bức bách, nhiệt não” (8.7–8.8); AN 5.3, 6.75 và AN 6.58 đã dùng “tổn hại, nhiệt não” cho cùng từ | Pāli `an4.195`, `an5.200`, `an8.7`, `an8.8` `āsavā vighātapariḷāhā`; Sujato “distressing and feverish defilements”; AN 5.3, 6.58, 6.75 | Sửa thành “tổn hại, nhiệt não” (21 chỗ) |
| 5.179; 8.29; 8.40; 10.92 | `tiracchānayoni` dịch “thai sanh súc sanh”, “thai súc sinh” (5.179, 10.92, 8.29, 8.40), lệch quy ước “loài bàng sinh” của AN 4.111, 4.123, 4.125, 9.12, 10.176–10.177, 10.216 | Pāli `an5.179`, `an8.29`, `an8.40`, `an10.92` `tiracchānayoni`, `tiracchānayoniṃ upapajjati`, `tiracchānayonisaṃvattanika`; Sujato “animal realm”; quy ước AN 9.12, 10.176 | Sửa thành “loài bàng sinh” (13 chỗ) |
| 5.32; 6.39; 7.47 | `duggati` / `duggatiyo` / `duggatiyā` đơn dịch “ác thú” (“sinh vào thiện thú, không sinh vào ác thú”; “bất cứ ác thú nào khác”; “tìm đường ác thú”), trong khi AN 4.121, 5.3, 6.75, 9.5 đã dùng “đọa xứ” | Pāli `an5.32` `sugatiṃ yeva upapajjati, no duggatiṃ`, `an6.39` `yā vā panaññāpi kāci duggatiyo`, `an7.47` `duggatiyā maggaṃ pariyesati`; Sujato “good place, not a bad place”, “any other bad places”, “path to a bad rebirth” | Sửa “ác thú” thành “đọa xứ” (10 chỗ); giữ “thiện thú” cho `sugati` |
| 10.119, 10.167 | `khomayuga` dịch “cặp vải gai mới”, trong khi `khoma` là vải lanh | Pāli `an10.119`, `an10.167` `navaṃ khomayugaṃ nivattho`; Sujato “a new pair of linen robes” | Sửa thành “cặp vải lanh mới” (6 chỗ) |
| 11.17, 11.22–29, 11.502–981 | `pītaṃ jānāti` dịch “biết chỗ uống” (10 chỗ); văn cảnh là biết sự thỏa mãn/đủ (khi nghe pháp đạt niềm vui về nghĩa, pháp, hân hoan) | Pāli `an11.17` `na pītaṃ jānāti`, `pītaṃ jānāti`, `an11.22–29`, `an11.502–981`; Sujato “doesn't know satisfaction / knows satisfaction” | Sửa thành “không biết sự thỏa mãn / biết sự thỏa mãn” (10 chỗ) |
| 7.55 | `anupādā ca parinibbānaṃ` / `anupādāparinibbānaṃ` dịch “sự nhập Niết-bàn không còn chấp thủ”, làm “không chấp thủ” thành kết quả thay vì phương cách; AN 3.57, 5.179, 6.45 đã sửa “nhờ không chấp thủ” | Pāli `an7.55` `anupādā ca parinibbānaṃ`, `anupādāparinibbānaṃ`; Sujato “complete extinguishment with no fuel for grasping”; AN 3.57, 5.179, 6.45 | Sửa thành “sự nhập Niết-bàn nhờ không chấp thủ” (4 chỗ) |

Nghi vấn chưa sửa: 10.76 “thân kiến” cho `sakkāyadiṭṭhi` là đúng (`sakkāyadiṭṭhi` = thân kiến), không đổi; các chỗ `thiện thú, ác thú` trong công thức thiên nhãn (`sugate duggate`) giữ nguyên vì là cặp đối lập với `sugate`; 11.17 “biết sự thỏa mãn” đã sửa theo Sujato. Còn lại cần đọc thủ công phần lớn chương 4–11 (các bài ngắn và nhóm viết tắt), và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 4–11, nhóm công thức `nikāmalābhī` và `anupādā` (lượt 2026-12-22, tiếp 13)

Đối chiếu thêm 24 đơn vị: 4.73; 5.87, 5.90, 5.97, 5.104, 5.106, 5.109, 5.110; 6.42; 7.67, 7.75–7.77, 7.79–7.81; 8.71, 8.86; 9.1, 9.3; 10.8, 10.29, 10.71, 10.98. Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an`; đối chiếu chéo AN 4.35, 8.57–58, 9.1, 11.14 cho công thức `nikāmalābhī hoti akicchalābhī akasiralābhī` và AN 3.57, 5.179, 7.55 cho `anupādā`.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 7.67, 7.75–7.77, 7.79–7.81 | `nikāmalābhī hoti akicchalābhī akasiralābhī` dịch “dễ dàng có được, không khó, không thiếu” (14 chỗ); `akasiralābhī` nghĩa “không mệt nhọc, không khó khăn”, không phải “không thiếu”; thiếu “tùy ý” cho `nikāma` | Pāli `an7.67`, `an7.75–77`, `an7.79–81`; Sujato “when needed/they want, without trouble or difficulty”; AN 4.35, 8.57 | Sửa thành “tùy ý có được … không khó khăn, không mệt nhọc” (14 chỗ) |
| 5.87, 5.97, 5.104, 5.106, 5.109, 5.110; 10.71, 10.98 | `nikāmalābhī hoti akicchalābhī akasiralābhī` dịch “chứng được không khó khăn, không mệt nhọc, không phí sức” hoặc “theo ý muốn, không khó khăn, không phí sức”; thêm “không phí sức” ngoài hai vế Pali và thiếu “tùy ý” cho `nikāma` | Pāli `an5.87`, `an5.97`, `an5.104`, `an5.106`, `an5.109`, `an5.110`, `an10.71`, `an10.98`; Sujato “when they want, without trouble or difficulty”; AN 8.57, 11.14 | Sửa thành “tùy ý chứng được, không khó khăn, không mệt nhọc” / “theo ý muốn, không khó khăn, không mệt nhọc” (10 chỗ) |
| 5.90 | Hai câu đối lập dùng “không chứng được không khó khăn, không mệt nhọc, không phí sức” và “chứng được … không phí sức”; câu phủ định đọc thành phủ định cả “không khó khăn, không mệt nhọc” và câu khẳng định thiếu “tùy ý” | Pāli `an5.90:5.2`, `10.2` `na nikāmalābhī … na akicchalābhī na akasiralābhī` / `nikāmalābhī … akicchalābhī akasiralābhī`; Sujato “when they want, without trouble or difficulty” | Sửa thành “không thể tùy ý chứng được, không thể chứng được không khó khăn, không thể chứng được không mệt nhọc” và “tùy ý chứng được, không khó khăn, không mệt nhọc” (2 chỗ) |
| 6.42, 8.71, 8.86 | Cụm `no ca … nikāmalābhī … akicchalābhī akasiralābhī` / `nayimassa … nikāmalābhī assa akicchalābhī akasiralābhī` bị dịch “không dễ dàng, không khó nhọc, không mệt sức mà có được” / “không dễ dàng, không khó nhọc, không mệt sức mà chứng được”, đảo phạm vi phủ định; câu khẳng định dùng “dễ dàng, không khó nhọc, không mệt sức mà chứng được” | Pāli `an6.42:2.6`, `4.2`, `an8.71:3.4`, `3.8`, `4.1`, `an8.86:2.7`, `4.2`, `5.1`, `5.3`, `6.3`, `7.3`; Sujato “they don’t get … when they want, without trouble or difficulty” | Sửa thành “không thể tùy ý … không thể … không khó khăn, không mệt nhọc” cho vế phủ định và “tùy ý … không khó khăn, không mệt nhọc” cho vế khẳng định (24 chỗ) |
| 9.1, 9.3 | `nikāmalābhī hoti akicchalābhī akasiralābhī` dịch “dễ được, không khó được, không mệt nhọc mà được” (4 chỗ); thiếu “tùy ý” cho `nikāma` | Pāli `an9.1:7.1`, `11.2`, `an9.3:12.1`, `16.2`; Sujato “when they want, without trouble or difficulty” | Sửa thành “tùy ý có được, không khó có được, không mệt nhọc mà có được” (4 chỗ) |
| 10.8 | Vế phủ định “không tùy ý chứng được …, không khó khăn, không mệt nhọc” đọc thành phủ định “không khó khăn, không mệt nhọc” | Pāli `an10.8:2.7` `no ca … nikāmalābhī hoti akicchalābhī akasiralābhī`; Sujato “they don’t get … when they want, without trouble or difficulty” | Sửa thành “không thể tùy ý chứng được … một cách không khó khăn, không mệt nhọc” |
| 10.29 | `anupādā vimokkho` và `anupādā parinibbānaṃ` dịch “giải thoát không chấp thủ” / “Niết-bàn không chấp thủ”, biến “không chấp thủ” thành kết quả thay vì phương cách; AN 3.57, 5.179, 7.55 đã dùng “nhờ không chấp thủ” | Pāli `an10.29:21.2`, `21.5`; Sujato “liberation by not grasping”, “complete extinguishment with no fuel for grasping” | Sửa thành “giải thoát nhờ không chấp thủ” và “Niết-bàn nhờ không chấp thủ” (2 chỗ) |
| 4.73 | `ahāpetvā alambitvā` / `hāpetvā lambitvā` dịch “không thiếu, không kéo dài” / “thiếu sót, kéo dài”; Sujato “not leaving anything out” / “leaving many things out”; “không thiếu” dễ hiểu thành thiếu hụt | Pāli `an4.73:1.4`, `2.2`, `3.2`, `4.2`, `5.4`, `6.2`, `7.2`, `8.2`; Sujato “in full detail, not leaving anything out” / “without giving the full details” | Sửa thành “không bỏ sót, không trì hoãn” / “bỏ sót, trì hoãn” (8 chỗ) |

Nghi vấn chưa sửa: 8.57, 10.97 “chánh kiến, thành tựu chánh tri kiến” cho `sammādiṭṭhiko … sammādassanena samannāgato`; `sammādassana` là “chánh thấy / chánh kiến”, cách dịch hiện có có thể chấp nhận, chưa đủ căn cứ đổi. 5.30 giữ nguyên “chưa tùy ý chứng đắc, chưa chứng đắc không khó khăn, chưa chứng đắc không mệt nhọc” vì đã nêu đủ ba vế phủ định và không thấy lỗi nghĩa chắc chắn. Còn lại cần đọc thủ công phần lớn chương 4–11 (các bài ngắn và nhóm viết tắt), và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: quét Pali root toàn bộ AN và sửa công thức lặp (lượt 2026-12-22, tiếp 14)

Chạy `scripts/audit-an-sweep.py` trên toàn bộ 1.874 đơn vị nhánh new (1.199 đơn vị chương 4–11), đối chiếu root Pali Mahāsaṅgīti (`root/pli/ms/sutta/an`) và bản Anh Sujato (`translation/en/sujato/sutta/an`). Kết quả: `units=1874 ch4_11=1199 missing_en=0`; trước sửa 39 đơn vị bị cờ (42 cờ), sau sửa 33 đơn vị (36 cờ). Đã đọc thủ công 24 đơn vị bị cờ có lỗi chắc chắn (tương ứng 52 bài), sửa 56 chỗ trong 7 file Pali-Việt.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 1.43–1.44; 2.210–2.219; 3.10, 3.146–3.149, 3.163–3.182 | `yathābhataṃ nikkhitto evaṃ niraye / sagge` còn dùng các lối cũ “như bị đem quăng vào, người ấy sẽ sinh vào địa ngục”, “như được đem đặt vào, người ấy sẽ sinh lên cõi trời”, “như bị mang đi đặt vào địa ngục / cõi trời”, “như bị mang đặt xuống, rơi vào địa ngục / sinh lên cõi trời”; thêm “phải sinh”, “đặt xuống” và lệch câu chuẩn AN 5.4/5.115–120 | Pāli `an1.43`, `an1.44`, `an2.210–219`, `an3.10`, `an3.146–149`, `an3.163–182`; Sujato “placed in hell / heaven as if delivered there”; đối chiếu AN 5.4, 5.115–120 | Sửa thành “chẳng khác nào bị quăng thẳng vào địa ngục / được đưa thẳng lên cõi trời” (32 chỗ) |
| 3.34 | `sabbā duggatiyo jahe` dịch “bỏ hết mọi đường dữ”, `duggati` là đọa xứ, không phải “đường dữ” | Pāli `an3.34:14.4`, Sujato “would abandon all bad destinies” | Sửa thành “bỏ hết mọi đọa xứ” (1 chỗ) |
| 1.591–1.592; 3.36, 3.67, 3.92; 6.23 | Công thức `anupādāya` / `anupādā` còn dịch “Niết-bàn không còn chấp thủ”, “không thủ nên / thì được giải thoát”, “tâm giải thoát không còn chấp thủ”, “không còn chấp thủ”; “không chấp thủ” bị hiểu như kết quả thay vì phương cách | Pāli `an1.591–592`, `an3.36`, `an3.67`, `an3.92:2.6–2.7`, `an6.23`; Sujato “Nibbana by not grasping”, “freed by not grasping”; AN 3.57, 5.179, 7.55 | Sửa thành “Niết-bàn nhờ không chấp thủ”, “nhờ không chấp thủ, được giải thoát”, “tâm giải thoát nhờ không chấp thủ” (7 chỗ) |
| 3.69 | `duggati pāṭikaṅkhā` dịch “cõi dữ là điều đáng mong đợi”; `duggati` là đọa xứ, và “đáng mong đợi” dễ hiểu là điều mong cầu thay vì điều có thể trông đợi | Pāli `an3.69:6.2`, `7.3`, `8.3`, Sujato “can expect to be reborn in a bad place”; đối chiếu AN 5.3, 6.75 | Sửa thành “đọa xứ là điều có thể trông đợi” (6 chỗ) |
| 5.194 | `pariḷāhaṁ` dịch “nóng nảy” trong câu nói về mệt nhọc, nóng bức của người đi đường | Pāli `an5.194:7.3`, Sujato “heat exhaustion”; cùng đoạn trước đó đã dùng “nóng bức” | Sửa thành “nóng bức” (2 chỗ) |
| 6.39, 6.45; 9.68 | `tiracchānayoni` / `tiracchānayonibandhana` còn dịch “súc sinh”; quy ước AN 4.111, 4.123, 4.125, 9.12, 10.176 dùng “loài bàng sinh” | Pāli `an6.39:1.11`, `6.45:12.1`, `9.68:1.1`; Sujato “animal realm”; đối chiếu AN 9.12, 10.176 | Sửa thành “loài bàng sinh” (5 chỗ) |
| 10.115, 10.172 | `atikkamma khandhaṃ` dịch “bỏ qua thân”, dễ hiểu là bỏ qua thân người; văn cảnh là cây lớn, `khandha` là thân cây | Pāli `an10.115:8.1`, `an10.172:8.1`, Sujato “pass over the roots and trunk” | Sửa thành “bỏ qua thân cây” (2 chỗ) |
| 10.176 | `yā vā panaññāpi kāci duggatiyo` dịch “mọi cõi dữ khác”, lệch quy ước `duggati` = đọa xứ | Pāli `an10.176:23.1`, Sujato “any other bad places”; AN 3.34, 6.39 | Sửa thành “mọi đọa xứ khác” (1 chỗ) |

Các cờ còn lại sau sửa đã đọc thủ công và phân loại là biến thể hợp lệ hoặc dương tính giả của heuristic: `pharusavācā` dịch “nói lời độc ác” ở 3.28, 3.61, 3.117, 3.120–3.122, 3.163–3.182, 4.54, 4.82, 8.40 (cùng tạng cũng dùng “nói lời thô ác”, nhưng “độc ác” đúng nghĩa harsh speech); `atthāya` dịch “vì mục đích” ở 4.8, 9.6, 9.13, 3.64; `upāsaka` / `upāsikā` dịch “cận sự nam / nữ” ở 8.25–8.26, 1.264, 1.267; `kodha` dịch “giận / nổi giận” ở 4.110, 3.132; `kusala` dịch “khéo” ở 4.139; `anāgāmin` diễn đạt “không còn trở lại” ở 4.171; `māyā` dịch “ảo thuật” ở 4.193; `kāmesumicchācāra` dịch “tà dâm” ở 9.27 (ngữ cảnh năm giới); `bhikkhu` là vocative `bhikkhave` dịch “Này các thầy” ở 7.62. Các cờ `ratio-low` ở 2.62, 3.121, 5.139, 10.106, 10.217–218, 10.223–224 là các đoạn peyyāla / tóm lược theo `docs/independent-translation-guide.md` mục 4, đã đối chiếu danh mục đầy đủ; `ratio-high` ở 7.17 do Pali dùng `…pe…` còn bản Việt triển khai bảy hạng người. Chưa thấy lỗi nghĩa chắc chắn trong 33 đơn vị còn cờ.

## Rà soát theo lô: chương 4, đọc thủ công (lượt 2026-12-22, tiếp 15)

Đọc thủ công các đơn vị chương 4 còn lại 4.14, 4.28–4.30, 4.33, 4.37, 4.262, đối chiếu `root/pli/ms/sutta/an/an4`, `translation/en/sujato/sutta/an/an4` và bản Việt trong repo. Phạm vi lượt này chỉ gồm Tăng Chi Bộ chương 4; các chương 5–11 tạm giao cho worker khác, không rà thêm trong lượt này.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 4.28–4.30 | `aggañña` dịch “tối thượng” (6 chỗ ở 4.28, 6 chỗ ở 4.29, 4 chỗ ở 4.30), sai nghĩa “nguyên thỉ/tối sơ”; AN 4.28–4.30 nói về các dòng Thánh/pháp cú có từ thuở ban đầu, không phải “tối thượng” | Pāli `an4.28:1.1`, `1.5`, `2.3`, `3.3`, `4.3`, `an4.29:1.1–4.2`, `an4.30:2.1–2.5` `aggaññā / aggaññaṃ`; Sujato “primordial, long-standing”; đối chiếu DN 27 “nguồn gốc tối sơ (aggañña)” | Sửa thành “tối sơ” (16 chỗ, thêm 2 chỗ ở 4.30 khi khôi phục đủ bốn pháp cú) |
| 4.14, 4.37 | Cụm sáu căn bị nén thành một câu nhưng mệnh đề điều kiện chỉ nói “không chế ngự ý căn”, trong khi Pali lặp điều kiện cho từng căn và đoạn này liệt kê cả tai, mũi, lưỡi, thân, ý | Pāli `an4.14:1.7–1.12`, `an4.37:3.4–3.9`; Sujato “If the faculty of mind were left unrestrained…” nhưng trước đó lặp cho từng căn; `an4.14` mở đầu bằng mắt | Sửa thành “không chế ngự các căn ấy”, “hộ trì các căn ấy”, “đạt được sự chế ngự các căn ấy” (2 chỗ) |
| 4.33 | `tiracchānagatā pāṇā` dịch “loài thú đi trên bụng” (2 chỗ), sai nghĩa và gợi dân gian; Pali là chúng sinh thuộc loài bàng sinh | Pāli `an4.33:1.6`, `1.9` `tiracchānagatā pāṇā`; Sujato “animals”; quy ước AN 4.111, 4.123, 4.125, 9.12, 10.176 dùng “loài bàng sinh” | Sửa thành “loài bàng sinh” (2 chỗ) |
| 4.30 | Bản Việt rút gọn “Không sân là pháp cú; chánh niệm là pháp cú” trong khi Pali dùng `…pe…` và AN 4.29 triển khai đủ bốn pháp cú; danh sách bị cụt nghĩa | Pāli `an4.30:2.3–2.4` `aggaññaṃ rattaññaṃ vaṃsaññaṃ porāṇaṃ…`; Sujato lặp đầy đủ cho cả bốn pháp cú | Khôi phục đủ bốn vế “không tham, không sân, chánh niệm, chánh định là pháp cú tối sơ…” (2 vế bổ sung) |
| 4.21, 4.23 | `abhisambuddha` / `abhisambuddho` dịch “chứng ngộ Chánh Đẳng Giác” (2 chỗ ở 4.21, 5 chỗ ở 4.23), hiểu như đạt Chánh Đẳng Giác thay vì “giác ngộ/liễu ngộ” pháp hay thế gian; `sacchikato` ở đoạn giữa 4.23 đúng là “chứng ngộ”, cần phân biệt | Pāli `an4.21:7.2`, `12.3` `yvāyaṃ dhammo mayā abhisambuddho`; `an4.23:1.1`, `1.3`, `1.5`, `1.7`, `2.1` `tathāgatena abhisambuddho` / `sabbaṃ taṃ tathāgatena abhisambuddhaṃ`; Sujato “the same teaching to which I was awakened”, “the world has been understood by the Realized One”; đối chiếu Itivuttaka 112 “thế gian đã được Như Lai giác ngộ” | Sửa thành “chính pháp mà Ta đã chứng ngộ” (4.21) và “đã được Như Lai giác ngộ” (4.23, 5 chỗ); giữ “chứng ngộ” cho `sacchikato`/`samādhi` |

Nghi vấn chưa sửa: 4.31 `catucakkaṃ vattati` dịch “bánh xe bốn phía” khó đọc nhưng có thể hiểu là “bốn bánh”; 4.43–4.44, 4.48, 4.50, 4.52, 4.55–4.56, 4.58–4.59, 4.65–4.66, 4.69–4.70, 4.75, 4.79, 4.87–4.88, 4.91–4.100 đã xem qua và không thấy lỗi nghĩa đủ chắc để sửa. Còn lại chương 5–11 ngoài phạm vi lượt này; chương 4 chưa có bản dịch thủ công từng câu cho mọi tiểu kinh ngắn.

## Rà soát chương 11: các bài đầu và công thức tuần tự (2026-12-22)

Đọc thủ công 10 đơn vị AN 11.1–11.9 và 11.15, đối chiếu Pāli `root/pli/ms/sutta/an/an11`, Sujato `translation/en/sujato/sutta/an/an11` và bản Việt sưu tầm trong `kinh/kinh-tang-chi-bo-tron-bo-11-chuong.typ`. Các bài khác trong chương 8–11 vẫn cần tiếp tục rà thủ công; lượt này không xác nhận toàn văn các chương đã được kiểm tra.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 11.9 | Câu hỏi thứ hai của Saddha hỏi bậc thuần chủng thiền như thế nào để được chư thiên đảnh lễ, nhưng bản dịch lại hỏi chư thiên đảnh lễ như thế nào. | Pāli `an11.9:5.4` `kathaṁ jhāyiñca pana ... ārakāva namassanti`, Sujato `an11.9:5.2` và `7.1–8.4`; bản Việt sưu tầm mục Sandha | Sửa câu hỏi về cách thiền (1 chỗ). |

## Rà soát thủ công chương 8, đơn vị ngắn và nhóm công thức lặp (lượt 2026-12-22)

Đối chiếu thủ công các đơn vị ngắn và nhóm công thức lặp của Tám Pháp (8.1, 8.3–8.5, 8.15–8.18, 8.27, 8.31–8.38, 8.40, 8.47–8.53, 8.55, 8.58–8.60, 8.62, 8.64–8.69, 8.75, 8.79, 8.82–8.85, 8.87–8.90, 8.91–8.117, 8.118–8.120, 8.121–8.147, 8.148–8.627) với `root/pli/ms/sutta/an/an8`, `translation/en/sujato/sutta/an/an8` và bản Việt sưu tầm. Nguồn: https://github.com/suttacentral/bilara-data/tree/published/root/pli/ms/sutta/an và https://suttacentral.net/an.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 8.35 | `So yaṃ deti taṃ paccāsīsati` dịch “Người ấy mong đợi điều mình bố thí” (4 chỗ), dễ hiểu thành mong chính vật đã cho; nghĩa là mong hưởng quả của việc bố thí | Pāli `an8.35:1.1`, `2.1` `So yaṃ deti taṃ paccāsīsati`; Sujato “Whatever they give they expect back”; bản Việt sưu tầm “bố thí và mong hưởng quả” | Sửa thành “mong hưởng quả của điều mình bố thí” (4 chỗ) |
| 8.62 | `dhāraṇajātiko` dịch “thuộc tính ghi nhớ” (8 chỗ), sai từ (“thuộc tính” là tính chất); `no ca atthamaññāya dhammamaññāya dhammānudhammappaṭipanno` dịch “không sau khi hiểu nghĩa, hiểu pháp, thực hành pháp tùy pháp” (3 chỗ), đặt phủ định sai chỗ | Pāli `an8.62:1.2`, `3.2`, `4.2`, `5.2`, `6.2`, `7.2`, `8.2`, `9.2` `sutānaṃ dhammānaṃ dhāraṇajātiko hoti`; `an8.62:4.2`, `7.2`, `9.2` `no ca atthamaññāya dhammamaññāya dhammānudhammappaṭipanno hoti`; Sujato “They readily memorize the teachings they’ve heard”, “they don’t practice in line with the teaching”; quy ước AN 8.78 “có bản tính ghi nhớ” | Sửa thành “có bản tính ghi nhớ” (8 chỗ) và “không hiểu nghĩa, không hiểu pháp, không thực hành pháp tùy pháp” (3 chỗ) |

Sửa lỗi số hóa `vn` chương 8 (bản sưu tầm): “Sàvavatthì” → “Sàvatthi”, “Jetavanna”/“Jetanava” → “Jetavana”, “Pahàràdan”/“Paràhàda” → “Pahàràda”, “Vesali” → “Vesàli”, “ALavì” → “Alavì”, “Veranja” → “Veranjà”, “Hatthigama” → “Hatthigàma”, “Migàra” → “Migàrà”, “Chánh Ðẳng Chánh Giác” → “Chánh Ðẳng Giác”; bỏ khoảng trắng sau gạch nối trong “Tỷ- kheo”, “Sa- môn”, “Bà-la- môn”, “A-la-hán”, “A-tu-la”; thống nhất “Tỷ kheo”/“Tỳ kheo” → “Tỷ-kheo”, “Tỷ-kheo-Ni” → “Tỷ-kheo-ni”; sửa dấu câu “,. ” → “. ” và “..” → “.” ở các câu bị lỗi (95 dòng chèn, 98 dòng xóa).

Nghi vấn chưa sửa: 8.27 `ujjhattibalā` / `nijjhattibalā` dịch “sự bực tức / sự được thuyết phục” khác cách diễn đạt “phàn nàn / suy xét” của Sujato, chưa đủ căn cứ đổi; 8.31 `āsajja dānaṃ deti` dịch “bố thí vì bị đến xin” khớp bản Việt sưu tầm nhưng khác Sujato “after insulting the recipient”, giữ nguyên; 8.37 `viceyya deti` dịch “cho có lựa chọn”, gần nghĩa “có suy xét”, giữ nguyên; 8.47/8.48 “thuộc tính” không xuất hiện, các bài đã đối chiếu không thấy lỗi nghĩa chắc chắn. Chưa đọc thủ công từng câu các bài dài chương 8 (8.2, 8.6–8.14, 8.19–8.24, 8.28–8.30, 8.39–8.46, 8.54, 8.56, 8.61, 8.63, 8.70, 8.73–8.74, 8.76–8.78, 8.80–8.81, 8.86); chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 5–7, đọc thủ công (lượt 2026-12-22, tiếp 15)

Đối chiếu thủ công 154 đơn vị chương 5–7 (80 đơn vị chương 5, 23 đơn vị chương 6, 51 đơn vị chương 7), ưu tiên bài ngắn và nhóm công thức lặp; thêm quét heuristic `scripts/audit-an-sweep.py` cho toàn bộ chương 5–7 (497 đơn vị). Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an` (bilara-data), đối chiếu chéo AN 5.4, 5.115–120, 5.201, 6.40, 7.59, 7.64, MN 100, MN 125, Luật Tạng và bản Việt sưu tầm. Sửa 102 chỗ trong 3 file Pali-Việt (gồm 2 tiêu đề kinh) và 2 dòng tên kinh trong `scripts/an-titles.tsv`.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 5.201, 6.40, 6.92, 7.59 | `agāravo appatisso` dịch “không cung kính, không tùy thuận”; `appatisso` là không vâng lời/tôn trọng, “tùy thuận” sai nghĩa; 28 chỗ | Pāli `an5.201:1.4`, `2.2`, `an6.40`, `an6.92:1.3`, `an7.59:2.1`, `3.2`; Sujato “lack respect and reverence / disrespectful and irreverent” | Sửa thành “không vâng lời / vâng lời” (28 chỗ) |
| 5.192 | Hạng Bà-la-môn ngang hàng chư thiên dùng lại câu của hạng giữ ranh giới: “Sau khi sinh con, vị ấy cạo bỏ râu tóc… xuất gia”; Pāli nói sinh con xong xuất gia thành ngang hàng chư thiên, còn hạng giữ ranh giới ở lại gia đình | Pāli `an5.192:8.10–8.14`, `10.10–10.14`; Sujato “Having ensured his progeny through sex, he shaves off his hair… / Because of this attachment he stays in his family property” | Sửa “Sau khi sinh con” thành “Sau khi có con” (2 chỗ) |
| 5.192 | Chín lần “không Phạm hạnh” (5.192, 5.293–294, 7.63) đọc như phủ định “Phạm hạnh” thay vì “không sống Phạm hạnh” | Pāli `an5.192`, `an5.293`, `an7.63` `abrahmacārī`; Sujato “have sex / not celibate” | Sửa thành “không sống Phạm hạnh” (9 chỗ) |
| 5.203 | `soracca` dịch “thuần thục” (2 chỗ), lệch nghĩa “hòa nhã, hiền hòa”; các chỗ khác cùng tạng dùng “nhu hòa / hiền hòa” | Pāli `an5.203:2.2`, `3.2` `soraccena`; Sujato “gentleness”; AN 6.52 “nhẫn nhục nhu hòa” | Sửa thành “bằng sự hòa nhã” (2 chỗ) |
| 5.202 | `diṭṭhiṃ ujuṃ karoti` dịch “làm ngay thẳng tà kiến”; Pāli không có “tà” và nghĩa là làm cho kiến ngay thẳng | Pāli `an5.202:1.3`; Sujato “correct your views” | Sửa thành “làm cho kiến ngay thẳng” (1 chỗ) |
| 5.33 | Kệ `saṅgahitaparijjanā` dịch “nhiếp hộ người trong nhà”, lệch quy ước `saṅgaha` = thu nhiếp đã sửa ở AN 4.32, 8.24 | Pāli `an5.33:11.2`; Sujato “manages the domestic help”; AN 4.32, 8.24 | Sửa thành “thu nhiếp người nhà” (1 chỗ) |
| 5.219 | `tiracchānakathāpavattaniko` dịch “dẫn đến những câu chuyện súc sinh”, hiểu sai `tiracchānakathā` (chuyện tầm thường, thấp kém) | Pāli `an5.219:1.3`; Sujato “encourages low talk”; DN 2 “chuyện tầm thường” | Sửa thành “dẫn đến những câu chuyện tầm thường” (1 chỗ) |
| 5.61, 5.303, 5.304, 5.308–5.1152 | `ādīnavasaññā` dịch “tưởng tai hại” (6 chỗ), lệch cách viết “tưởng quá họa” ở AN 5.61, 7.616, 10.46 | Pāli `an5.61`, `an5.303`, `an5.304`, `an5.308–5.1152`; Sujato “drawbacks”; AN 7.616, 10.46 | Sửa thành “tưởng quá họa” (6 chỗ) |
| 6.16 | `kappāsaṃ kantituṃ veṇiṃ olikhituṃ` dịch “kéo bông, chải tóc”; `olikhituṃ` là chải sợi, không phải tóc | Pāli `an6.16:2.7`; Sujato “spinning cotton and carding wool” | Sửa thành “khéo biết chải sợi bông” (1 chỗ) |
| 6.56 | `upadhisaṅkhaye` dịch “sự đoạn tận tối thượng các chấp thủ”; `upadhi` là sanh y, không phải thủ (upādāna) | Pāli `an6.56:12.1`, `12.4`, `13.1`, `13.4`, `14.1`, `14.4`; Sujato “supreme ending of attachments”; SN 12.22 “mọi nền tảng tái sanh” | Sửa thành “sự đoạn tận tối thượng mọi sanh y” (6 chỗ) |
| 6.54 | “Thích-ca (Sakka), vua chư thiên” hiểu Sakka là dòng họ Thích-ca; `Sakka` ở đây là chư thiên vua trời | Pāli `an6.54:11.1` `sakkaṃ devānamindaṃ`; Sujato “Sakka, lord of gods”; MN 83 “Sakka, vua của chư thiên” | Sửa thành “Sakka, vua chư thiên” (1 chỗ) |
| 6.57 | `caṇḍāla` để nguyên Pali giữa dòng liệt kê “gia đình caṇḍāla, gia đình thợ săn…” | Pāli `an6.57` `caṇḍāla`; AN 5.192 dùng “Chiên-đà-la”; Sujato “caṇḍāla” | Sửa thành “gia đình Chiên-đà-la” (3 chỗ) |
| 6.63 | `tiracchānayoni` còn viết “bàng sanh” (2 chỗ), lệch quy ước “bàng sinh” của AN 4.111, 9.12, 10.176 | Pāli `an6.63:29.2`, `35.2`; Sujato “animal realm”; AN 9.12 | Sửa thành “bàng sinh” (2 chỗ) |
| 7.47 | `aggiṃ ādento yūpaṃ ussāpento` dịch “thọ nhận lửa, dựng cột tế” (15 chỗ); `ādāna` ở đây là đốt/nhóm lửa, không phải thọ nhận | Pāli `an7.47:2.1`, `2.2`, `3.5`, `4.2`, `5.1`, `10.1`; Sujato “kindling the sacrificial fire”; AN 7.47 “đốt” | Sửa thành “đốt lửa tế” (15 chỗ) |
| 7.64 | Kệ `taṃ damena samucchinde` / `dantā kodhaṃ pahantvāna` dịch “nhiếp phục” (2 chỗ), lệch nghĩa “kiềm chế / đã điều phục” | Pāli `an7.64:23.3`, `25.3`; Sujato “by self-control / tamed” | Sửa thành “bằng kiềm chế” và “đã kiềm chế” (2 chỗ) |
| 7.62, 7.66 | Hai chỗ “Thích-ca (Sakka), Đế Thích chư thiên” thừa vế và lệch cách gọi `Sakka` = Đế Thích; câu kệ còn ghi “Đế Thích” | Pāli `an7.62:2.2`, `5.3`, `an7.66:13.6` `sakko devānamindo`; Sujato “Sakka, lord of gods”; Itivuttaka “Thích-ca (Sakka), Đế Thích của chư thiên” | Sửa thành “Thích-ca (Sakka), chúa tể chư thiên” (2 chỗ) |
| 7.34, 7.35 | Tiêu đề và nội dung `sovacassatā` dịch “dễ nói / dễ nói năng” (14 chỗ), sai nghĩa “dễ dạy bảo” | Pāli `an7.34`, `7.35` `sovacassatā`, `suvaco`; Sujato “being easy to admonish”; AN 4.122 “dễ dạy bảo” | Sửa thành “dễ dạy / dễ dạy bảo” (14 chỗ) và tên kinh “Dễ Dạy (1), Dễ Dạy (2)”; cập nhật `scripts/an-titles.tsv` |
| 7.31 | `issāsaṃyojanaṃ`/`macchariyasaṃyojanaṃ` trong AN 7.10 đã đúng “ganh tỵ / xan tham”; kiểm tra lại không sửa | Pāli `an7.10:1.3`; Sujato “jealousy, stinginess” | Giữ nguyên |

Nghi vấn chưa sửa: 5.192 phần hạng “phá ranh giới” và “Chiên-đà-la” còn dùng lối rút gọn theo quy ước mục 4; 5.142, 7.64, 7.68, 7.71 đã đọc thủ công, không thấy lỗi nghĩa chắc chắn. Còn lại cần đọc thủ công phần lớn chương 5–7 và chưa rà Pali gốc toàn văn.

## Rà soát theo lô: chương 5–7, đọc thủ công và sửa lỗi nghĩa (lượt 2026-12-22, tiếp 16)

Đối chiếu thủ công bổ sung 220 đơn vị chương 5–7: 5.201–5.271 (59), 5.272–5.308–5.1152 (12), 6.1–6.39 (39), 6.64–6.170–6.649 (62), 7.1–7.15 (15), 7.69–7.95 (27), 7.96–7.1124 (6 nhóm). Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an` (bilara-data), đối chiếu bản Việt sưu tầm. Sửa 11 chỗ trong 2 file Pali-Việt.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 5.233 | `samādapetuṃ` dịch “khiến thọ trì”; “thọ trì” là ghi nhớ/duy trì, không phải khuyến khích | Pāli `an5.233:1.6` `samādapetuṃ`; Sujato “encourage”; AN 5.166 dùng “khuyến khích” | Sửa thành “khuyến khích” (1 chỗ) |
| 5.235 | `arahaggataṃ` dịch “chỗ đã đi đến”; nghĩa là hướng đến quả A-la-hán | Pāli `an5.235:1.6` `arahaggataṃ`; Sujato “in what is worthy”; bản Việt sưu tầm “hướng đến quả A-la-hán” | Sửa thành “hướng đến quả A-la-hán” (1 chỗ) |
| 6.10 | `vihārena bahulaṃ viharati` dịch “thường an trú với trú xứ”; “trú xứ” là chỗ ở, còn văn cảnh là pháp an trú/thiền | Pāli `an6.10:1.3`, `2.1`, `8.1`; Sujato “what kind of meditation do they frequently practice?” | Sửa thành “thường an trú theo cách nào / theo cách này” (3 chỗ) |
| 6.26 | `sambādhe okāsādhigamo` dịch “sự chứng đắc khoảng trống ngay trong chỗ chật hẹp”; `okāsa` là lối mở/cơ hội, `adhigama` là tìm thấy | Pāli `an6.26:1.7`, `8.2`; Sujato “found an opening amid confinement” | Sửa thành “sự tìm thấy lối mở ngay giữa chỗ chật hẹp” (2 chỗ) |
| 6.27, 6.28 | `yaṃ nimittaṃ āgamma yaṃ nimittaṃ manasikaroto anantarā āsavānaṃ khayo hoti` dịch “không biết tướng ấy, nương tướng ấy, tác ý tướng ấy thì liền diệt tận…”, đọc thành vị ấy vừa không biết vừa nương tác ý | Pāli `an6.27:7.1`, `an6.28:12.1`; Sujato “doesn’t understand what kind of meditation they need to focus on in order to end the defilements without delay” | Sửa thành “không biết tướng ấy — tướng mà nương vào đó, tác ý đến đó thì các lậu hoặc được diệt tận ngay lập tức” (4 chỗ) |

Nghi vấn chưa sửa: 6.80 `vedabahulo` dịch “nhiều hiểu biết” có thể nên là “nhiều phấn khởi” theo Sujato “full of inspiration”, chưa đủ chắc để đổi; 7.74 `kapimiddhopi` dịch “ngủ say như khỉ” giữ theo Pali Mahāsaṅgīti dù Sujato dịch “anger”. Còn lại các bài dài và các nhóm viết tắt chưa đối chiếu từng câu.

## Rà soát chương 4, AN 4.141–4.150 (lượt 2026-12-22)

Đọc đối chiếu 10 đơn vị AN 4.141–4.150 với Pāli Mahāsaṅgīti và Sujato. AN 4.141–4.149 không thấy lỗi nghĩa chắc chắn cần sửa; riêng 4.145 có thay đổi chưa commit từ trước lượt này được giữ nguyên.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 4.150 | `sāra` chỉ điều cốt yếu trong danh sách giới, định, tuệ, giải thoát; “lõi cây” thêm hình ảnh cây vào danh sách này | Pāli `an4.150:1.1–1.5`; Sujato “essentials” | Sửa thành “điều tinh túy” và “tinh túy của giới / định / tuệ / giải thoát”. |

Các đơn vị khác của chương 4 chưa được xác nhận đã rà từng câu trong lượt này vẫn cần tiếp tục rà; không kết luận toàn bộ chương đã hoàn tất.

## Rà soát chương 4, các đơn vị ngắn còn lại (lượt 2026-12-22)

Đọc thủ công 174 đơn vị chương 4: 7–9, 13, 15–16, 18–19, 25–27, 34, 36, 38–39, 41, 45–46, 49, 51, 55–56, 60, 62, 65–72, 74–84, 86, 88–94, 98, 101–105, 108–109, 112, 115–120, 128–130, 132–140, 151–158, 161–162, 164–169, 172, 176–177, 179, 182–183, 188–189, 201–219, 221–232, 235–243, 245–276. Đối chiếu `root/pli/ms/sutta/an/an4`, `translation/en/sujato/sutta/an/an4` và bản Việt. Thay đổi chưa commit của AN 4.145 được giữ nguyên.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 4.246 | `petaseyyā` / `petā` trong ngữ cảnh thế nằm là xác chết, không phải ngạ quỷ; bản Việt ghi “ngạ quỷ” làm sai hình ảnh và đối tượng trong bốn thế nằm | Pāli `an4.246:1.3`, `2.1` `petaseyyā`, `petā uttānā senti`; Sujato “the way a corpse lies down”, “Corpses usually lie flat on their backs” | Sửa thành “xác chết” (4 chỗ) |
| 4.79 | “điều mình đã thỉnh” hiểu sai chủ thể: người Sa-môn hay Bà-la-môn mới là người thỉnh cầu, người cho chỉ mời họ nói nhu cầu; câu dịch đọc thành người cho tự thỉnh | Pāli `an4.79:5.1`, `6.1`, `7.1`, `8.1` `So yena pavāreti taṁ na deti … taṁ yathādhippāyaṁ deti`; Sujato “give what’s requested” / “meeting expectations” | Sửa thành “điều đã được thỉnh cầu” (4 chỗ) |
| 4.245 | `akammāsakārī` bị dịch “không lẫn lộn”; nghĩa là không có vết, không tỳ vết, không lẫn với lỗi khác; lệch công thức đã dùng ở AN 7.83 “không đốm, không vết” | Pāli `an4.245:1.4`, `2.4` `akhaṇḍakārī … asabalakārī akammāsakārī`; Sujato “intact, impeccable, spotless, and unmarred” | Sửa thành “không bể, không thủng, không đốm, không vết” (2 chỗ) |
| 4.26 | `dhīrā` là tính từ “bậc trí, sáng suốt, kiên định”; bản Việt đặt danh từ “trí tuệ” vào chuỗi tính từ ở cả đoạn văn và câu kệ | Pāli `an4.26:3.1`, kệ `nikkuhā nillapā dhīrā atthaddhā susamāhitā`; Sujato “genuine, not flatterers, attentive, amenable, and serene” | Sửa thành “có trí tuệ” (2 chỗ) |

Còn lại của chương 4: 1–6, 10–12, 14, 17, 20–24, 28–33, 35, 37, 40, 42–44, 47–48, 50, 52–54, 57–59, 61, 63–64, 73, 85, 87, 95–97, 99–100, 107, 110–111, 113–114, 121–127, 131, 141–150, 159–160, 163, 170–171, 173–175, 178, 180–181, 184–187, 190–200, 220, 233–234, 244. Trong đó các đơn vị ngắn (≤2000 ký tự) còn lại: 1–3, 5, 17, 20, 29, 31–32, 40, 42–44, 47–48, 57–59, 63–64, 95, 110, 131, 141–150, 170, 175, 220. Chưa rà Pali gốc toàn văn.

## Rà soát thủ công chương 9 và số hóa `vn` chương 8–11 (lượt 2026-12-22)

Đối chiếu thủ công 37 đơn vị chương 9–11: 9.15–9.17, 9.21, 9.52–9.61, 9.72, 9.82, 9.92, 11.10–11.21, 11.22–11.29, với `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an` và bản Việt sưu tầm. Quét lỗi số hóa bản Việt sưu tầm chương 8–11 (tên riêng, gạch nối, dấu câu, dấu thanh).

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 9.21 | Danh sách ba sự của người Uttarakuru bỏ `visesaguṇā`, chỉ còn “Không có tâm 'của tôi', không chiếm hữu, thọ mạng nhất định” | Pāli `an9.21:1.1` `amama apariggaha niyatayuka visesaguna`; Sujato “selfless and not possessive. They have a fixed lifespan. They have a distinctive nature.” | Thêm vế “có phẩm chất đặc biệt”; gộp hai vế đầu cho đủ ba sự (1 chỗ) |
| 9.72, 9.82, 9.92 | `seyyasukhaṃ passasukhaṃ middhasukhaṃ` dịch “lạc của nằm, lạc của xúc chạm, lạc của ngủ nghỉ”; `passa` là nằm nghiêng, không phải xúc chạm (`phassa`) | Pāli `an9.72` `seyyasukham passasukham middhasukham`; Sujato “pleasure of lying down, resting, and sleeping”; bản Việt sưu tầm “khoái lạc sàng tọa, khoái lạc ngu nghi, khoái lạc thụy miên” | Sửa “lạc của xúc chạm” thành “lạc của nằm nghiêng” (3 chỗ) |
| vn chương 8–11 | Lỗi số hóa: “Anurudha”, “Sàvathi”, “Anàthapindikam”, “Aụnanda”, “Sariputta”, “Tỷ- kheo”, “Tỷ kheo”/“Tỳ kheo”, “Tỷ-Kheo”, “Tỷ-kheo- ni”, “Tôn gia”, “Savatthi”, “Jeta-vana”, “Ty-kheo”, “Thế tôn”, “đi đén Thế tôn”, “thể giới”, “đầu đủ”, “giới bốn”, “Hhiện”, “cha1nh”, “cắc”, “Tông giả”, “Thề Tôn”, “Dây là”, “toàn thân củ”; “Tôn giả Anàthapindika” (Anāthapiṇḍika là gia chủ); dấu câu `”?.`, `,.`, `..`, `…\.+` | Bản Việt sưu tầm `kinh/kinh-tieng-viet-suu-tam/kinh-tang-chi-bo-tron-bo-11-chuong.typ`; Pāli và Sujato các bài tương ứng | Sửa khoảng 240 chỗ; chuẩn hóa tên riêng, gạch nối, dấu câu và dấu thanh |

Nghi vấn chưa sửa: 9.17 “không đứng dậy đón một cách dễ chịu” cho `na manāpena paccuṭṭhenti` là cách diễn đạt gần nghĩa, chưa đủ căn cứ đổi. Còn lại cần đọc thủ công các bài dài chương 9–11 và các nhóm công thức lặp chưa đối chiếu.

## Rà soát thủ công chương 9–11, đơn vị ngắn và nhóm trùng tụng (lượt 2026-12-22)

Đối chiếu thủ công các đơn vị ngắn và nhóm trùng tụng chương 9–11 (khoảng 126 đơn vị), gồm 9.9–9.10, 9.23, 9.29, 9.32, 9.62–9.71, 9.83–9.95; 10.13, 10.16, 10.19, 10.25, 10.31–10.32, 10.37–10.38, 10.42–10.43, 10.49, 10.56–10.57, 10.74, 10.77–10.79, 10.88, 10.100–10.102, 10.111–10.113, 10.121–10.133, 10.134–10.155, 10.174–10.175, 10.178–10.198, 10.213–10.215, 10.221, 10.225–10.239; 11.15, 11.30–11.117, 11.118–11.501, 11.982–11.991. Nguồn: `root/pli/ms/sutta/an`, `translation/en/sujato/sutta/an` và bản Việt sưu tầm.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 10.77 | `necayiko` dịch “sống nhờ đồ thừa” (2 chỗ), sai nghĩa; `necayika` là người tích trữ, không phải sống nhờ đồ thừa | Pāli `an10.77:1.2`, `2.2` `necayiko`; Sujato “acquisitive”; bản Việt sưu tầm “cất chứa tài sản” | Sửa thành “ưa tích trữ” (2 chỗ) |
| 10.79 | `āghātaṃ bandhati` dịch “cột hiềm hận” (9 chỗ), tối nghĩa và lệch cách dùng “khởi sân hận” của AN 9.29 | Pāli `an10.79:1.2–1.10` `āghātaṃ bandhati`; Sujato “you harbor resentment”; AN 9.29 | Sửa thành “khởi lên hiềm hận” (9 chỗ) |

Nghi vấn chưa sửa: 10.102 “siêu nhân” cho `atikkantamānusaka` theo cách dịch Phật học quen dùng của bản Việt sưu tầm, giữ nguyên; các nhóm 10.134–10.155, 10.178–10.198 và 11.30–11.501 dùng đúng công thức Pali. Còn lại cần đọc thủ công các bài dài chương 9–11.

## Rà soát chương 4, đợt tiếp theo: 80 đơn vị ngắn và dài (lượt 2026-12-22)

Đọc thủ công 80 đơn vị còn lại của chương 4: 36 đơn vị ngắn 1–3, 5, 17, 20, 29, 31–32, 40, 42–44, 47–48, 57–59, 63–64, 95, 110, 131, 141–150, 170, 175, 220 và 44 đơn vị dài hơn 4, 6, 10–12, 14, 21–24, 28, 30, 33, 35, 37, 50, 52–54, 61, 73, 85, 96–97, 99, 107, 111, 114, 121, 123–124, 126–127, 163, 173–174, 178, 181, 185–186, 199, 233–234, 244. Đối chiếu Pāli `root/pli/ms/sutta/an/an4`, Sujato `translation/en/sujato/sutta/an/an4` và bản Việt sưu tầm (Minh Châu). Thay đổi chưa commit của AN 4.145 được giữ nguyên.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 4.12, 4.15 | `apācīnaṃ` là phía dưới, không phải phía sau | Pāli `an4.12:7.1`, `an4.15:3.1` `uddhaṃ tiriyaṃ apācīnaṃ`; Sujato “above, below, across” | Sửa “phía sau” thành “phía dưới” (2 chỗ; 4.15 sửa kèm cùng lỗi) |
| 4.21 | `agāravo appatisso` bị dịch “không thuận theo”; `appatisso` là không vâng lời/tôn trọng | Pāli `an4.21:2.3`; Sujato “without respect and reverence”; quy ước AN 5–7 “không vâng lời” | Sửa thành “không vâng lời” (1 chỗ) |
| 4.31 | `catucakkaṃ vattati` dịch “bánh xe bốn phía”; `catu-cakka` là xe bốn bánh, không phải bốn phía | Pāli `an4.31:1.1`, `1.4`; Sujato “four situations”; bản Việt sưu tầm “bốn bánh xe” | Sửa thành “cỗ xe bốn bánh của chư thiên và loài người vận hành” (2 chỗ) |
| 4.37 | `yātrā ca me bhavissati` dịch “ta sẽ được sống lâu”; `yātrā` là sự duy trì/sống còn của thân, không phải tuổi thọ dài | Pāli `an4.37:4.3`; Sujato “I will have the means to keep going” | Sửa thành “ta sẽ được duy trì” (1 chỗ) |
| 4.40 | `saddhe` không phải “đức tin” mà là lễ cúng cho người quá cố (śrāddha) | Pāli `an4.40:5.1` `yaññe vā yadi vā saddhe`; Sujato “for ancestors”; bản Việt sưu tầm “tín thí vong linh” | Sửa “trong đức tin” thành “lễ cúng hương linh” (1 chỗ) |
| 4.85 | `caṇḍālakule` còn để nguyên Pali; `kāṇo` là chột/một mắt, không phải mù | Pāli `an4.85:2.2`, `2.3`, `3.3` `caṇḍālakule`, `kāṇo`; Sujato “corpse-workers”, “one-eyed”; quy ước AN 5.192, 6.57 “Chiên-đà-la” | Sửa thành “gia đình Chiên-đà-la” (1 chỗ) và “chột” (2 chỗ) |
| 4.178 | `āḷippabhedo` là vỡ bờ/đê, không phải vỡ bùn | Pāli `an4.178:3.7`, `4.7` `jambāliyā āḷippabhedo`; Sujato “break its banks” | Sửa “vỡ bùn” thành “vỡ bờ” (2 chỗ) |

Còn lại của chương 4: 87, 100, 113, 122, 125, 159–160, 171, 180, 184, 187, 190–198, 200. Chưa rà Pali gốc toàn văn.

## Rà soát thủ công chương 5–7: bài dài còn lại và nhóm peyyāla nén (lượt 2026-12-22, tiếp 17)

Đọc thủ công 44 đơn vị bài dài còn lại và 12 nhóm peyyāla nén của chương 5–7: 5.26, 5.28, 5.31, 5.34, 5.41, 5.43, 5.44, 5.48, 5.50, 5.51, 5.54, 5.100, 5.103, 5.133, 5.144, 5.156, 5.162, 5.166, 5.167, 5.180; 6.41–6.44, 6.46, 6.51, 6.53, 6.54, 6.58, 6.59, 6.61; 7.20, 7.22, 7.42, 7.43, 7.50, 7.51, 7.53, 7.54, 7.56, 7.57, 7.58, 7.67, 7.95. Nguồn: root Pali Mahāsaṅgīti (`root/pli/ms/sutta/an`), bản Anh Sujato (`translation/en/sujato/sutta/an`), và bản Việt sưu tầm trong `kinh/kinh-tieng-viet-suu-tam/kinh-tang-chi-bo-tron-bo-11-chuong.typ`; đối chiếu chéo `docs/independent-translation-guide.md` mục 5 cho `subha` và các chỗ công thức trùng. Đã đọc 12 nhóm nén: 5.257–5.263, 5.265–5.271, 5.273–5.285, 5.287–5.292, 5.294–5.302, 5.308–5.1152; 6.120–6.139, 6.143–6.169, 6.170–6.649; 7.96–7.614, 7.618–7.644, 7.645–7.1124. Sửa 46 chỗ trong 3 file Pali-Việt (gồm 3 tiêu đề kinh) và 3 dòng tên kinh trong `scripts/an-titles.tsv`.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 5.28 | Ví dụ thợ tắm: bột tắm được rảy nước (`udakena`), Pali dùng `snehānugatā snehaparetā … na ca paggharinī`; bản dịch ghi “thấm dầu, no dầu, trong ngoài đều thấm dầu”, sai chất được rảy | Pāli `an5.28:1.3–1.5` `udakena paripphosakaṃ … snehānugatā … phuṭā snehena, na ca paggharinī`; Sujato “soaked, drenched, percolated with moisture, not dripping”; Minh Châu “thấm nhuần nước ướt, trào trộn với nước ướt” | Sửa thành “thấm nước, ngậm nước, trong ngoài đều thấm nước” (2 chỗ “thấm dầu”) |
| 5.53, 5.54 | `samavepākiniyā gahaṇiyā … padhānakkhamāya` dịch “trung bình, kham nhẫn tinh cần”; “kham nhẫn” không đúng chức năng của sự tiêu hóa thích hợp cho tinh cần | Pāli `an5.53:1.2`, `an5.54:2.1` `majjhimāya padhānakkhamāya`; Sujato “suitable for striving”; đối chiếu AN 5.78, 5.135 dùng “thích hợp với tinh cần” | Sửa thành “vừa phải, thích hợp với tinh cần” (2 chỗ) |
| 5.77 | `māṇavehi … katakammehi vā akatakammehi vā` dịch “kẻ trẻ, đã làm việc hay chưa làm việc”; `kata-kamma` ở văn cảnh này là đã phạm tội hay chưa, không phải đã lao động | Pāli `an5.77:2.4` `māṇavehi samāgaccheyyaṃ katakammehi vā akatakammehi vā`; Sujato “I might encounter youths who have committed or not committed a crime”; bản Việt sưu tầm “những kẻ trẻ” | Sửa thành “những thanh niên đã phạm tội hay chưa phạm tội” (1 chỗ) |
| 5.100 | Năm chỗ `sammannati … cīvarapiṇḍapātasenāsanagilānappaccayabhesajjaparikkhārena` dịch “được tôn kính với y…”, hiểu `sammannati` là được tôn kính thay vì chấp nhận/thọ nhận bốn vật dụng | Pāli `an5.100:2.4`, `3.4`, `4.4`, `5.4`, `6.4` `sammannati kho pana cīvarapiṇḍāta…`; Sujato “they receive robes, almsfood, lodgings, and medicines”; bản Việt sưu tầm | Sửa thành “nhận được y, đồ ăn khất thực, sàng tọa, thuốc men trị bệnh” (5 chỗ) |
| 6.41 | `subhantveva adhimucceyya` dịch “quyết định là tịnh”; quy ước mục 5 chọn “đẹp” cho `subha` / `subhanimitta`, không dùng “tịnh” | Pāli `an6.41:2.3` `subhantveva adhimucceyya`; Sujato “beautiful”; `docs/independent-translation-guide.md` mục 5 | Sửa thành “quyết định là đẹp” (1 chỗ) |
| 6.43 | Kệ long tượng đảo đầu và đuôi: Pali `Sati gīvā siro paññā, vīmaṃsā dhammacintanā … viveko tassa vāladhi`; bản dịch ghi “viễn ly là đầu; tuệ là xét nghiệm pháp, là đuôi” | Pāli `an6.43:11.5–11.6`; Sujato “Mindfulness is his neck, his head is wisdom—inquiry and thinking about principles. … his tail is seclusion” | Sửa thành “niệm là cổ, đầu là tuệ, / xét nghiệm và suy tư pháp; / viễn ly là đuôi của long tượng ấy” (3 chỗ) |
| 6.54 | Kệ `Nirāmagandhā karuṇedhimuttā` dịch “Không còn hơi hám sân, hướng tâm theo lòng bi” (2 chỗ); Pali chỉ có `āmagandha` (“mùi hôi/hôi hám”, chỉ uế nhiễm), không có `dosa` (“sân”) | Pāli `an6.54:17.2`, `17.5`; Sujato “free of the stench, intent on compassion”; Minh Châu “Thoát hôi hám, từ bi” | Sửa thành “Không còn hôi hám” (2 chỗ) |
| 7.20, 7.42, 7.43 | `niddasa` / `niddasavatthu` dịch “không tỳ vết / chỗ dựa của bậc không tỳ vết” (tiêu đề và 24 chỗ thân kinh), sai nghĩa; bản Việt sưu tầm dùng “Sự Thù Diệu” và “Tỷ-kheo đáng được tán thán” | Pāli `an7.20`, `an7.42`, `an7.43` `niddasavatthūni`, `niddaso bhikkhu`; Sujato “grounds for praise / monk who is worthy of praise”; Minh Châu `(18) Sự Thù Diệu`, `(40) Sự Thù Diệu (2)` | Sửa tiêu đề 7.20/7.42/7.43 và thân kinh thành “Sự Thù Diệu”, “Tỷ-kheo đáng được tán thán” (29 chỗ; cập nhật 3 dòng `scripts/an-titles.tsv`) |
| 7.50 | `ucchādanaparimaddananhāpanasambāhanaṃ` là xoa bóp, đấm bóp, tắm rửa, xức dầu; bản dịch ghi “chải đầu”, không có trong Pali | Pāli `an7.50:2.2`, `3.2` `ucchādanaparimaddananhāpanasambāhanaṃ sādiyati`; Minh Châu “thoa, bóp, tắm, xức dầu”; Sujato “rubbing, massage, bathing, and anointing” | Sửa thành “tắm rửa, xức dầu” (2 chỗ) |
| 7.53 | `sāmikaṃ manasāpi aticaritā` dịch “đã ngoại tình với chồng dù chỉ trong ý”, thành quan hệ ngoại tình với chính chồng; nghĩa là phản bội chồng | Pāli `an7.53:4.2` `nābhijānāmi sāmikaṃ manasāpi aticaritā`; Sujato “I’ve never betrayed my husband, even in my thoughts”; bản Việt sưu tầm | Sửa thành “đã phản bội chồng dù chỉ trong ý” (1 chỗ) |

Nghi vấn chưa sửa: 7.22 `sannipātabahulā` dịch “tụ họp đông đảo” khớp bản Việt sưu tầm nhưng Sujato hiểu “meet frequently”; chưa đủ căn cứ đổi. 6.41 giữ “bất tịnh” cho `asubhadhātu` theo lối quen `asubha`; 6.54 giữ “hôi hám” để sát nghĩa `āmagandha`. Các bài dài 5.26, 5.31, 5.34, 5.41, 5.43, 5.44, 5.48, 5.50, 5.51, 5.103, 5.133, 5.144, 5.156, 5.162, 5.166, 5.167, 5.180; 6.42, 6.44, 6.46, 6.51, 6.53, 6.58, 6.59, 6.61; 7.51, 7.54, 7.56, 7.57, 7.58, 7.67, 7.95 đã đọc thủ công, không thấy lỗi nghĩa chắc chắn ngoài các lỗi đã nêu. Còn mở: các đơn vị ngắn ngoài các nhóm đã kiểm thủ công chưa được đọc câu-từng-câu, và chưa có phiên bản đối chiếu Pali toàn văn chương 5–7.

## Rà soát thủ công chương 5–7: 130 đơn vị ngắn còn lại và quét Pali gốc toàn văn (lượt 2026-12-22, tiếp 18)

Đọc thủ công 130 đơn vị còn lại của chương 5–7: 5.1–5.14, 5.121–5.132, 5.134, 5.137–5.139, 5.141, 5.145–5.155, 5.158–5.161, 5.163–5.165, 5.168–5.177, 5.181–5.193, 5.195, 5.197–5.199; 6.40, 6.45, 6.47–6.50, 6.52, 6.55–6.57, 6.60, 6.62–6.63; 7.16–7.19, 7.21, 7.23–7.41, 7.44–7.49, 7.52, 7.55, 7.59–7.66, 7.68. Đối chiếu Pali Mahāsaṅgīti (`root/pli/ms/sutta/an`), bản Anh Sujato (`translation/en/sujato/sutta/an`) và bản Việt sưu tầm trong `kinh/kinh-tieng-viet-suu-tam/kinh-tang-chi-bo-tron-bo-11-chuong.typ`. Chạy `python3 scripts/audit-an-sweep.py /tmp/bilara-an --json` trên toàn bộ 1.874 đơn vị AN, gồm 497 đơn vị chương 5–7: `missing_en=0`, 33 đơn vị bị cờ toàn AN; trong chương 5–7 chỉ có 5.139 (`ratio-low`), 7.17 (`ratio-high`) và 7.62 (`term-bhikkhu`), cả ba đã đọc lại và là dương tính giả (5.139 tóm lược hợp lệ, 7.17 Pali nén bằng `…pe…`, 7.62 dùng “các thầy” cho `bhikkhave`). Sửa 8 chỗ trong 3 file Pali-Việt.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 5.153 | `makkhī … makkhapariyuṭṭhito` là chê bai/bị chê bai chi phối, không phải che giấu; bản dịch dùng “che giấu” 4 lần | Pāli `an5.153:1.3`, `2.3` `makkhī dhammaṃ suṇāti makkhapariyuṭṭhito`; Sujato “bent only on putting it down”; Minh Châu “nghe pháp với tâm chê bai, với tâm bị chê bai ám ảnh” | Sửa “che giấu” thành “chê bai” (4 từ, 2 câu) |
| 6.50 | Ví dụ cây thiếu cành lá nêu bốn phần `papaṭikā, taca, pheggu, sāra`; bản dịch bỏ mất `papaṭikā` (chồi non/đọt cây), chỉ còn vỏ, giác, lõi | Pāli `an6.50:1.2` `papaṭikāpi na pāripūriṃ gacchati, tacopi … pheggupi … sāropi`; Sujato “shoots, bark, softwood, and heartwood”; Minh Châu “chồi non … vỏ cây … giác cây … lõi cây” | Thêm “Chồi non của nó” vào cả câu thiếu và câu đủ (2 chỗ) |
| 7.38, 7.39 | `kaṇhasukkasappaṭibhāgesu` bị dịch “đen và trắng tương đối”; `paṭibhāga` là phần/tương ứng, không phải “tương đối” | Pāli `an7.38:1.3`, `an7.39:1.3` `kaṇhasukkasappaṭibhāgesu`; Sujato “those with a portion of dark or bright”; Minh Châu “dự phần đen hay dự phần trắng” | Sửa thành “dự phần đen hay dự phần trắng” (2 chỗ) |

Nghi vấn chưa sửa: 5.139 `vimānito` dịch “bị bỏ đói” thay vì “bị cắt mất/thiếu”, nhưng giữ vì sát cảnh thiếu cỏ nước; 5.126/5.125 `apariṇatabhojī` dịch “ăn khi chưa tiêu” khớp nghĩa “chưa tiêu hóa”. Các đơn vị dài 5.134, 5.174, 5.192–5.193, 6.45, 6.52, 6.55–6.57, 6.60, 6.62–6.63, 7.16–7.19, 7.21, 7.35, 7.47, 7.49, 7.52, 7.55, 7.61, 7.63–7.68 đã đọc lại, không thấy lỗi nghĩa chắc chắn ngoài các lỗi đã nêu. Còn mở: chưa đối chiếu toàn văn với một ấn bản Pali độc lập thứ hai (VRI/CST) để bắt dị bản dấu và peyyāla.
## Rà soát chương 4, 21 đơn vị còn lại và xử lý AN 4.145 (lượt 2026-12-22)

Đọc thủ công 21 đơn vị còn lại của chương 4: 4.87, 4.100, 4.113, 4.122, 4.125, 4.159–160, 4.171, 4.180, 4.184, 4.187, 4.190–198, 4.200. Đối chiếu `root/pli/ms/sutta/an/an4` (Mahāsaṅgīti), `translation/en/sujato/sutta/an/an4` và bản Việt sưu tầm. Sửa 7 chỗ trong `kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/catukkanipata-bon-phap.typ` và thêm test hồi quy vào `web/test/an-translation.test.mjs`.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 4.122 | `susukā` còn để nguyên Pali 6 chỗ; đây là loài cá dữ trong ví dụ về sợ hãi khi xuống nước | Pāli `an4.122:1.1–1.2`, `4.1`, `4.7` `susukā`; Sujato “dangerous fish” | Sửa thành “cá dữ” (6 chỗ) |
| 4.198 | Danh sách con vật tế đàn bỏ `assā` giữa `urabbhā` (cừu) và `rukkhā` (cây) | Pāli `an4.198:7.9` `ettakā assā haññantu`; Sujato “horses” | Thêm “hãy giết bấy nhiêu ngựa để tế đàn,” (1 chỗ) |

AN 4.145: thay đổi chưa commit được giữ nguyên và đã hoàn tất. `pajjota` là đèn/ánh sáng, Sujato dịch “lamps”, nên sửa “ánh chói” thành “đèn” trong đoạn văn và câu kệ là hợp lý. Đã commit cùng đợt này.

Còn lại của chương 4: không còn đơn vị chưa đọc thủ công. Chưa rà thủ công toàn văn Pali gốc các chương 1–11; đã chạy đối chiếu tự động toàn bộ Pali gốc AN, xem mục dưới.

## Rà Pali gốc toàn văn AN: đối chiếu tự động 11 file (lượt 2026-12-22)

Chuẩn hóa văn bản Pali trong `kinh/tam-tang-pali-goc/tang-chi-bo-anguttaranikaya/*.typ` (bỏ tiêu đề, ghi chú dị bản `\[…\]`, chuẩn hóa `ṃ`/`ṁ` và đồng hóa mũi thường gặp) rồi so từng ký tự với toàn bộ `root/pli/ms/sutta/an` (Mahāsaṅgīti, 1.408 JSON, gồm các dải `…pe…`). Phần lớn chênh lệch là khác biệt quy ước giữa bản VRI/Chaṭṭha và Mahāsaṅgīti: vị trí tiêu đề phẩm và paṇṇāsaka, cách đánh số phẩm, mức rút gọn `…pe…`, chính tả anusvāra và sandhi (`sikkhitabba''nti` / `sikkhitabban”ti`).

Đã đọc và sửa các lỗi Pali chắc chắn ở chương 1–4. Không sửa Pali chương 5–11 để giữ phạm vi được giao.

| Vị trí Pali | Vấn đề | Tham chiếu | Xử lý |
|---|---|---|---|
| 2.45 | `pajānantntti` thừa `nt` ở cuối câu | Mahāsaṅgīti `an2.45:2.2` `pajānanti` | Sửa thành `pajānanti` |
| 3.13 | Thiếu `‘itthannāmo kira bhikkhu` sau `So suṇāti` | Mahāsaṅgīti `an3.13:5.4`; các đoạn song song trong cùng file | Thêm lại đoạn thiếu |
| 3.53 (ghi chú) | `rāge pahīnā` sai cách, cần locative `pahīne` | Mahāsaṅgīti `an3.53` và cùng công thức trong file | Sửa thành `rāge pahīne` |
| 3.57 | `vuttavādino ca bhavantaṃ … abhūtena abbhācikkhanti`: thiếu `na`, làm đảo nghĩa | Mahāsaṅgīti `an3.57:1.13` `vuttavādino na ca`; Sujato “not misrepresenting” | Thêm `na` |
| 3.63 | `nikāmalāmī bhavissati`: thiếu `bh`, lệch công thức | Cùng file dùng `nikāmalābhī`; Mahāsaṅgīti `an3.63:11.2` | Sửa thành `nikāmalābhī` |
| 4.2 | `sukha''ntntti` thừa `nt` | Mahāsaṅgīti `an4.2:3.4` `sukhan”ti` | Sửa thành `sukha''nti` |
| 4.24 | `tathāgatāna''ntntti` thừa `nt` | Mahāsaṅgīti `an4.24:9.4` `tathāgatānan”ti` | Sửa thành `tathāgatāna''nti` |
| 4.103 | `dukkha'ntntti` thừa `nt` | Mahāsaṅgīti `an4.103:5.3` `dukkhan”ti` | Sửa thành `dukkha'nti` |
| 4.185 | `sabbe bhavā aniccā…pe… bhavānaṃyeva`: thiếu `tadabhiññāya` sau `…pe…` | Mahāsaṅgīti `an4.185:6.2` `…pe… tadabhiññāya bhavānaṃyeva` | Thêm `tadabhiññāya` |
| 4.195 | `manasā dhammaṃ viññā neva sumano`: thiếu `ya` của `viññāya` | Mahāsaṅgīti `an4.195` `viññāya`; cùng file đoạn trước dùng `viññāya` | Sửa thành `viññāya` |
| 4.198 | `bhūtavādī attavādī dhammavādī`: `attavādī` sai, công thức là `atthavādī` | Mahāsaṅgīti `an4.198:8.7`; AN 10 và AN 3 cùng công thức | Sửa thành `atthavādī` |
| 4.256 | Thiếu số kết thúc `Tatiyaṃ.` sau đoạn kinh | Mahāsaṅgīti `an4.256:1.5`; các bài liền trước có số kết thúc | Thêm `Tatiyaṃ.` |

Ghi chú Pali chưa sửa vì là dị bản hoặc do Mahāsaṅgīti bất nhất: `an4.23:12.4` bản Mahāsaṅgīti ghi `natthi me paṭipuggalo`, bản VRI ghi `natthi te paṭipuggalo` (Sujato “no one like you” ủng hộ `te`); `an4.199:6.1` Mahāsaṅgīti ghi `guṇāguṇṭhikajāto` trong khi `an4.199:1.2`, `2.1` của chính bản này và bản VRI ghi `gulāguṇṭhikajāto`; các khác biệt `saṃ`/`saṅ`, `yaṃnūna`/`yannūna`, `taṃ`/`ta`, mức rút gọn `pe` và tên phẩm giữ theo bản nguồn. Chưa đọc thủ công toàn bộ Pali chương 5–11 và chưa xử lý các chênh lệch còn lại của các chương này.

## Rà soát thủ công các bài dài còn lại chương 8–11 (lượt 2026-12-22, tiếp 16)

Đọc thủ công từng câu và đối chiếu Pali gốc, Sujato và bản Việt sưu tầm cho 67 đơn vị dài còn lại: chương 8 gồm 8.2, 8.6–8.10, 8.13–8.14, 8.19–8.23, 8.25–8.26, 8.28–8.30, 8.42, 8.51, 8.54–8.56, 8.61, 8.63–8.64, 8.70, 8.73–8.74, 8.80–8.81, 8.86; chương 9 gồm 9.11–9.14, 9.18–9.19, 9.22, 9.26–9.28, 9.33–9.34, 9.38, 9.40; chương 10 gồm 10.50, 10.53–10.55, 10.60, 10.75–10.76, 10.91, 10.93, 10.99, 10.115, 10.176; chương 11 gồm 11.11–11.12, 11.14, 11.16–11.21.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 8.10 | `paraputtena` dịch “kẻ con nhà người”, sai nghĩa; `paraputta` là người ngoài, kẻ ngoài cuộc | Pāli `an8.10:1.3` `kiṃ vo tena paraputtena visodhitena`; Sujato “Why should you be vexed by an outsider?” | Sửa thành “kẻ ngoài cuộc” (1 chỗ) |
| 8.14 | `nevāhaṃ āpannomhi, na panāhaṃ āpannomhi` dịch “Tôi không phạm, tôi không phạm”, lặp lại lời phủ nhận thay vì lối nói lấp lửng “không phạm, cũng không phải không phạm” | Pāli `an8.14:10.3`; Sujato “neither confesses to the offense nor denies it” | Sửa thành “Tôi không phạm, nhưng cũng không phải không phạm” (1 chỗ) |
| 8.64 | `santiṭṭhāmi` dịch “đứng lại” (4 chỗ), hiểu thành ngừng lại thay vì đứng cùng, kết giao với các vị thiên | Pāli `an8.64:1.2–1.8` `santiṭṭhāmi sallapāmi sākacchaṃ samāpajjāmi`; Sujato “associate with those deities, converse, and engage in discussion” | Sửa thành “đứng cùng” (4 chỗ) |

Nghi vấn chưa sửa: 9.38 Pali Mahāsaṅgīti ghi `anantaṃ lokaṃ` cho cả Pūraṇa Kassapa lẫn Nigaṇṭha Nātaputta, trong khi Sujato dịch bên sau là “finite” và bản Việt sưu tầm ghi “hữu biên”; giữ theo Pali gốc. 10.75 Pali `pitāmaho` là ông nội, bản dịch “Ông nội con” đúng Pali dù Sujato và bản Việt sưu tầm dùng “cậu”. 8.42 Pali `pahūtarattaratanānaṃ` dịch “nhiều châu báu” khác Sujato “seven treasures”. Còn lại cần đọc thủ công các bài dài chương 9–11 chưa đưa vào lượt này và rà Pali gốc toàn văn.

## Rà soát thủ công chương 9–11 và Pali gốc toàn văn (lượt 2026-12-22, tiếp 17)

Đọc thủ công bổ sung 50 đơn vị chương 9–11: chương 9 gồm 9.1, 9.3–9.5, 9.13, 9.35, 9.37, 9.39, 9.42–9.51; chương 10 gồm 10.1–10.2, 10.5–10.6, 10.10, 10.14–10.15, 10.21–10.22, 10.24, 10.27, 10.51, 10.61–10.62, 10.82, 10.84, 10.90, 10.107, 10.116, 10.119, 10.168, 10.172–10.173, 10.177, 10.217; chương 11 gồm 11.7–11.10, 11.13, 11.15, 11.21. Đối chiếu Pali Mahāsaṅgīti (`root/pli/ms/sutta/an`), Sujato (`translation/en/sujato/sutta/an`) và bản Việt sưu tầm. Đồng thời chuẩn hóa và so toàn văn Pali ba tập chương 9–11 trong `kinh/tam-tang-pali-goc/` với Mahāsaṅgīti; loại khác biệt chính tả, sandhi và tiêu đề, còn 10 khối chênh lệch chương 9, 76 khối chương 10 và 3 khối chương 11. Đã sửa các lỗi chắc chắn dưới đây.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| Pali 9.13 | Hai câu hỏi `sukhavedanīyaṃ` bị chép lặp, thiếu câu hỏi `samparāyavedanīyaṃ → diṭṭhadhammavedanīyaṃ`; thứ tự câu hỏi lệch Mahāsaṅgīti | Mahāsaṅgīti `an9.13:2.1`, `3.1`; Sujato hai câu hỏi liên tiếp | Thay câu lặp bằng câu hỏi đời sau → hiện tại, đặt trước câu hỏi lạc → khổ (1 khối) |
| Pali 10.6 | `ākiñcaññāyattane` thừa `t` | Mahāsaṅgīti `an10.6` cùng đoạn trước dùng `ākiñcaññāyatane` | Sửa thành `ākiñcaññāyatane` (1 chỗ) |
| Pali 10.24 | `yathā pajānato doso hoti` thiếu `na`, đảo nghĩa | Mahāsaṅgīti `an10.24` `doso na hoti`; Sujato “that would eliminate hate” | Thêm `na` (1 chỗ) |
| Pali 10.50 | Bỏ `sāraṇīyo` trong công thức `ayampi dhammo sāraṇīyo piyakaraṇo` | Mahāsaṅgīti `an10.50`; các hạng mục cùng danh sách đều có `sāraṇīyo` | Thêm `sāraṇīyo` (1 chỗ) |
| Pali 10.62 | `Bhavataṇhāmpāhaṃ` sai dạng đối cách, thiếu ngắn `a` | Mahāsaṅgīti `an10.62:2.1` `Bhavataṇhampāhaṃ`; cùng công thức với `avijjaṃ` | Sửa thành `Bhavataṇhampāhaṃ` (1 chỗ) |
| Pali 10.76 | `Muṭṭhasaccaṃ`/`muṭṭhasaccaṃ` viết thiếu `s` | Mahāsaṅgīti `an10.76` dùng `muṭṭhassaccaṃ`; cùng tập có `muṭṭhassaccaṃ` | Sửa thành `muṭṭhassaccaṃ`/`Muṭṭhassaccaṃ` (6 chỗ) |
| Pali 10.99 | `satisampajaññe` thiếu đuôi công cụ `na` | Mahāsaṅgīti `an10.99:22.1` `satisampajaññena` | Sửa thành `satisampajaññena` (1 chỗ) |
| Pali 10.115 | `paṭijjitabba'nti` thiếu `pa` | Mahāsaṅgīti cùng công thức dùng `paṭipajjitabba'nti` | Sửa thành `paṭipajjitabba'nti` (1 chỗ) |
| Pali 10.121 | Công thức bát chánh đạo bỏ `sammāvācassa` trước `sammākammanto pahoti` | Mahāsaṅgīti `an10.121`; đoạn 1 của cùng bài có đủ `sammāvācassa` | Thêm `sammāvācassa` (1 chỗ) |
| Pali 10.168 | Chèn lặp câu hỏi `Katamā ca … ariyā paccorohaṇī? Idha …` giữa danh sách, trước `micchādiṭṭhiyā` | Mahāsaṅgīti `an10.168:11.1` đi thẳng từ `byāpādā` sang `micchādiṭṭhiyā` | Bỏ câu hỏi lặp, nối tiếp danh sách (1 khối) |
| Pali 10.215 | `pisuṇāvācā` dài `ā` ở `ṇā`; công thức là `pisuṇavācā` | Mahāsaṅgīti `an10.215:1.7`; các chỗ khác trong tập | Sửa thành `pisuṇavācā` (1 chỗ) |
| 9.35 | Bản dịch thêm “cõi đời này” sau `sugatiṃ saggaṃ lokaṃ`, làm “thiên giới” thành “cõi đời này” | Pāli công thức `sugatiṃ saggaṃ lokaṃ` (xem `an10.217:33.1`); Sujato “a good place, a heavenly world” | Bỏ “cõi đời này” (1 chỗ) |
| 10.24 | “vàng bạc, lúa gạo, bạc hay vàng” lặp ý cho `dhanaṃ vā dhaññaṃ vā rajataṃ vā jātarūpaṃ vā` | Pāli `an10.24:5.2`, `10.2`; Sujato “money, grain, silver, or gold” | Sửa “vàng bạc” thành “tiền bạc” (4 chỗ) |
| 10.116 | “biết mình bị đánh bại, bị đánh bại bởi chúng tôi” thêm “bởi chúng tôi” không có trong Pāli | Pāli `an10.116:2.2` `upāraddhāva jānanti upāraddhasmā`; bản Việt sưu tầm “khi bị cật nạn, biết rằng: ‘Chúng tôi đang bị cật nạn’” | Sửa thành “khi bị đánh bại biết rằng mình đã bị đánh bại” (1 chỗ) |
| 10.217 | `apaṇṇako maṇi` dịch “viên ngọc tròn”; `apaṇṇaka` là không sai lệch/chắc chắn, không phải tròn | Pāli `an10.217:17.1`, `34.1`; Sujato “sure-bet dice”; bản Việt sưu tầm “hòn ngọc ma-ni viên mãn” | Sửa thành “viên ngọc không sai lệch” (2 chỗ) |

Ghi chú chưa sửa: Pali 11.12 `attano sīlāni` khác Mahāsaṅgīti `attano sīlaṃ`; Pali 11.17 `bhikkhuṃ` ở đoạn tích cực khác Mahāsaṅgīti `bhikkhu`; đây là dị bản/khác biệt ngữ pháp, chưa đủ căn cứ đổi. Các khác biệt `pe`, mức rút gọn, tên phẩm và sandhi (`yaṃnūna`/`yannūna`, `tyāssa`/`tyassa`, `dussīlya`/`dussilya`) giữ theo bản nguồn. Còn mở: các bài dài chương 9–11 chưa đọc thủ công (gồm 9.6–9.8, 9.20, 9.36, 9.41, các nhóm 11.22–11.29 và các nhóm peyyāla), và các nghi vấn 9.38, 10.75, 8.42 đã ghi ở lượt trước.

## Rà soát nốt các bài dài, peyyāla và quyết định dị bản chương 9–11 (lượt 2026-12-22, tiếp 18)

Đọc thủ công 9.6–9.8, 9.20, 9.36, 9.41; 11.22–11.29 và toàn bộ các nhóm viết tắt/peyyāla chương 9–11 (9.74–9.81, 9.84–9.91, 9.95–9.112, 9.113–9.432; 10.156–10.166, 10.199–10.210, 10.225–10.228, 10.229–10.232, 10.233–10.236, 10.240–10.266, 10.267–10.746; 11.15, 11.30–11.501, 11.502–11.981, 11.982–11.1151). Đối chiếu Pali Mahāsaṅgīti (`root/pli/ms/sutta/an`), bản Anh Sujato và bản Việt sưu tầm (Minh Châu).

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| 9.20 | `kaṇājakaṃ biḷaṅgadutiyan` dịch “cơm tấm với nước tương”; `biḷaṅga` là cháo chua/vị chua, không phải nước tương | Pāli `an9.20:2.3`; Sujato “coarse sour gruel with false black pepper”; Minh Châu “món ăn thô tệ làm bằng hột gạo bể, và cháo chua” | Sửa thành “cơm tấm với cháo chua” (1 chỗ) |
| 10.156–10.166, 10.199–10.210 | `agāravo` / `sagāravo` dịch “không đáng kính” / “đáng kính”, hiểu thành phẩm chất của người được kính trọng thay vì thái độ kính trọng của người ấy | Pāli `an10.156-166:1.9–1.10`, `an10.199-210:3.9–3.10`; Sujato “you should not respect … you should respect” | Sửa thành “không kính trọng, kính trọng” (2 chỗ) |
| 10.156–10.166, 10.199–10.210 | `appatisso` / `sappatisso` dịch “không thuận theo” / “thuận theo”; theo quy ước AN 4.21 và nghĩa `appaṭissava` là không vâng lời | Pāli `an10.156-166:1.11–1.12`, `an10.199-210:3.11–3.12`; Sujato “revere”; AN 4.21 | Sửa thành “không vâng lời, vâng lời” (2 chỗ) |

Quyết định giữ nguyên:

- 9.38: Mahāsaṅgīti và bản Pali nguồn đều ghi `anantaṃ lokaṃ` cho cả Pūraṇa Kassapa lẫn Nigaṇṭha Nātaputta; giữ “thế giới vô biên” ở cả hai câu dù Sujato dịch câu sau là “finite” và bản Việt Minh Châu ghi “hữu biên”.
- 10.75: Pali `pitāmaho` là ông nội (Sujato và Minh Châu dùng “cậu” theo cách hiểu khác); giữ “Ông nội con” theo Pali.
- 8.42: Mahāsaṅgīti chính văn ghi `pahūtarattaratanānaṃ`; bản Pali có ghi chú dị bản `pahūtasattaratanānaṃ` (Sujato dịch “seven treasures”); giữ “nhiều châu báu” theo chính văn Mahāsaṅgīti.
- Pali 11.12: bản nguồn ghi `attano sīlāni`, Mahāsaṅgīti ghi `attano sīlaṃ`; 11.11 dùng công thức đầy đủ `sīlāni` với các tính từ số nhiều, nên giữ bản nguồn và ghi dị bản.
- Pali 11.17: bản nguồn dùng `bhikkhuṃ` ở cả đoạn tích cực và tiêu cực (đối cách của `pavārenti`), Mahāsaṅgīti đoạn tích cực ghi `bhikkhu`; giữ `bhikkhuṃ` vì hợp ngữ pháp và không phải lỗi chắc chắn.
- 9.7–9.8: `chandāgati`, `dosāgati`, `mohāgati`, `bhayāgati` được dịch “hành động vì tham ái, sân, si, sợ hãi”; giữ cách dịch sát Pali, dù Sujato dùng “favoritism, hostility, stupidity, cowardice”.

Còn mở: không còn bài dài nào trong phạm vi chương 9–11 chưa đọc thủ công theo danh sách của lượt này; còn các nghi vấn về dịch thuật đã ghi quyết định ở trên và các khác biệt sandhi/peyyāla thuần hình thức giữa bản Pali nguồn và Mahāsaṅgīti.

## Quyết định dứt điểm các nghi vấn còn treo (lượt 2026-12-22)

Đối chiếu bổ sung từ điển Pali (CPED/DPD, PTS PED), Aṭṭhakathā và Ṭīkā Chaṭṭha Saṅgāyana (TipiṭakaPali.org: `s0402a.att`, `s0403a.att`, `s0404a.att`, `s0402t.tik`, `s0404t.tik`), chính văn Mūla CST (`s0402m3.mul`, `s0404m1.mul`–`s0404m4.mul`), dị bản `bilara-data` (`variant/pli/ms`), Sujato và bản Minh Châu trong repo. Sửa lỗi tại 6.41, 5.139, 5.125–5.126, 9.17, 9.7 và 7.21–7.23; các mục còn lại giữ nguyên theo chính văn/ngữ pháp/chú giải. Thêm test hồi quy vào `web/test/an-review.test.mjs`.

| Vị trí | Vấn đề | Nguồn | Quyết định |
|---|---|---|---|
| 9.38 | `anantaṃ lokaṃ` ở cả hai lời tuyên bố, nhưng hai lời bị gọi là mâu thuẫn | Mūla CST `s0404m2.mul` ch 4 và Mahāsaṅgīti `an9.38:2.4`, `2.8` đều ghi `anantaṃ lokaṃ`; Aṭṭhakathā `s0404a.att` ch 14 và Ṭīkā `s0404t.tik` ch 12 không ghi dị bản; Sujato dịch câu sau là “finite”; Minh Châu trong repo ghi “hữu biên” ở cả hai câu (nghi lỗi in/OCR) | Giữ “thế giới vô biên” ở cả hai câu theo Pali nguồn; ghi nhận Sujato sửa nghĩa câu sau thành “hữu biên” |
| 10.75 | `pitāmaho` bị Sujato/Minh Châu hiểu là “cậu” | Mūla/Mahāsaṅgīti `an10.75:2.4` ghi `pitāmaho`; DPD `pitāmaha` = ông nội bên nội; PTS “grandfather”; Aṭṭhakathā `s0404a.att` ch 23 không đổi cách hiểu; AN 6.44 dùng `petteyyo` nên Sujato/Minh Châu dịch “uncle/cậu” | Giữ “Ông nội con” theo Pali; ghi nhận khác biệt với AN 6.44 và bản dịch phổ thông |
| 8.42 | `pahūtarattaratanānaṃ` dịch “nhiều châu báu”, khác “seven treasures” | Mūla CST `s0404m1.mul` ch 5 và Mahāsaṅgīti ghi `pahūtarattaratanānaṃ`; Aṭṭhakathā `s0402a.att` (c25 p770) giải `ratta` là đồng nghĩa `ratana`: `pahūtena rattasaṅkhātena ratanena samannāgatānaṃ`, ý nghĩa là đầy bảy báu; Ṭīkā `s0402t.tik` (c24 p777) xác nhận; dị bản `pahūtasattaratanānaṃ` ở `bj, sya-all, km, pts1ed`; Sujato “seven treasures”; Minh Châu “tràn đầy bảy báu” | Giữ “nhiều châu báu” theo chính văn và cách giải từ của Aṭṭhakathā; ghi nhận dị bản bảy báu |
| Pali 11.12 | `attano sīlāni` khác Mahāsaṅgīti `attano sīlaṃ` | Mūla CST `s0404m4.mul` ch 2 ghi `attano sīlāni anussareyyāsi akhaṇḍāni acchiddāni … samādhisaṃvattanikāni`; các tính từ số nhiều hợp với `sīlāni`; Mahāsaṅgīti chỉ đơn thân ghi `sīlaṃ`; cùng công thức ở AN 6.10, 6.11, 6.12 dùng `sīlāni` | Giữ `attano sīlāni` |
| Pali 11.17 | `bhikkhuṃ` ở đoạn tích cực khác Mahāsaṅgīti `bhikkhu` | Mūla CST `s0404m4.mul` ch 2 ghi `bhikkhuṃ saddhā gahapatikā … pavārenti` ở cả đoạn phủ định và khẳng định; `pavārenti` nhận đối cách; Mahāsaṅgīti tích cực bỏ anusvāra | Giữ `bhikkhuṃ` ở cả hai đoạn |
| 9.17 | `na manāpena paccuṭṭhenti` dịch “không đứng dậy đón một cách dễ chịu” | Aṭṭhakathā `s0404a.att` ch 12: `manavaḍḍhanena manaṃ allīyanākārena āsanā vuṭṭhāya paccuggamanaṃ na karonti`; DPD/PTS `manāpa` = dễ chịu, khả ái, hợp lòng | Sửa thành “không niềm nở đứng dậy đón / chào hỏi / mời chỗ ngồi” (6 chỗ, cả đoạn phủ định và khẳng định) |
| 10.102 | `atikkantamānusaka` dịch “siêu nhân” | DPD `atikkantamānusaka` = vượt quá khả năng người thường, superhuman; PTS `atikkanta-mānusaka` = superhuman (It 100; Pug 60); Sujato “surpasses the human”; Minh Châu dùng “siêu nhân” trong cùng công thức thiên nhãn | Giữ “siêu nhân” theo thuật ngữ Phật học quen dùng |
| 7.21–7.23 | `sannipātabahulā` dịch “tụ họp đông đảo” | Aṭṭhakathā `s0403a.att` ch 42: `sannipātabahulāti … vosānamanāpajjanena sannipātabahulā` (không dứt tụ họp); DPD `sannipātabahula` = họp nhiều, họp thường xuyên; PTS `bahula` = đầy, thiên về; Sujato “meet frequently and have many meetings” | Sửa “tụ họp đông đảo” thành “nhiều buổi tụ họp” (5 chỗ ở 7.21, 7.22, 7.23) |
| 6.41 | `asubhadhātu` dịch “bất tịnh” lệch với `subha` đã sửa thành “đẹp” | Aṭṭhakathā `s0403a.att` ch 30: `rattavaṇṇamhi sāre padumapupphavaṇṇā subhadhātu, pūtibhūte cuṇṇe ceva pheggupapaṭikāsu ca amanuññavaṇṇā asubhadhātu`; DPD `subha`/`asubha` = đẹp/xấu, `asubhadhātu` = sự xấu; Sujato “beautiful/ugly”; Minh Châu “tịnh/bất tịnh” | Sửa “bất tịnh” thành “xấu” và “bất tịnh giới” thành “giới xấu” (4 chỗ trong 6.41) |
| 6.54 | `āmagandha` dịch “hôi hám” | Aṭṭhakathā `s0403a.att` ch 31: `Nirāmagandhāti kodhāmagandhena nirāmagandhā`; DPD `āmagandha` = mùi thịt sống, mùi thối; CPED “verminous odour; flesh”; Sujato “free of putrefaction-stench”; Minh Châu “Thoát hôi hám” | Giữ “Không còn hôi hám” (2 chỗ), đúng chính văn và bản Minh Châu |
| 5.139 | `vimānito` dịch “bị bỏ đói” | Aṭṭhakathā `s0403a.att` ch 14: `ekissā vā tiṇodakadattiyā vimānitoti ekadivasaṃ ekena tiṇodakadānena vimānito, ekadivasamattaṃ aladdhatiṇodakoti attho`; DPD `vimānita` = bị tước thiếu; PTS `vimāneti` = khinh thị; Sujato “misses a meal of grass and water” | Sửa thành “bị thiếu một, hai, ba, bốn hay năm phần cỏ nước” (2 chỗ, đoạn phủ định và khẳng định; bỏ “bị đói khát”) |
| 5.125–5.126 | `apariṇatabhojī` dịch “ăn khi chưa tiêu” | DPD `apariṇatabhojī` = ăn đồ khó tiêu, nguyên nghĩa “ăn đồ chưa tiêu hóa”; PTS `pariṇata` = chín, già; CPED `pariṇāma` = sự tiêu hóa; Aṭṭhakathā `s0403a.att` ch 13 chỉ chú `anāyussāti āyupacchedanā`; Sujato “eating food unfit for consumption” | Sửa thành “ăn khi chưa tiêu hóa / ăn khi đã tiêu hóa” (4 chỗ) cho rõ nghĩa tiêu hóa |
| 9.7–9.8 | `chandāgati / dosāgati / mohāgati / bhayāgati` dịch “hành động vì tham ái, sân, si, sợ hãi” | PTS `agati` (`-gamana` = đi theo lối sai trái, với `chanda, dosa, moha, bhaya`); DPD `chandāgati` = hành động sai vì ham muốn, lối sai dựa trên xúc cảm; CPED “wrong way of behaviour under an impulse”; Aṭṭhakathā `s0404a.att` ch 11 chú `agatigamanāni`; `s0402a.att` ch 4 p183 giải `chandāgatiṃ gacchati` bằng ví dụ thiên vị; Sujato “favoritism, hostility, stupidity, cowardice”; AN 9.8 không có công thức `agati` mà là `buddhaṃ/dhammaṃ/saṅghaṃ/sikkhaṃ paccakkhātuṃ` | Sửa 9.7 thành “không thể thiên lệch vì tham muốn / vì sân / vì si / vì sợ hãi”; 9.8 giữ nguyên |
| Pali an4.23:12.4 | `natthi me` / `natthi te` `paṭipuggalo` | Mūla CST `s0402m3.mul` ch 3 ghi `natthi te paṭipuggalo`; Mahāsaṅgīti chính văn ghi `me`, dị bản `te` ở `bj, sya-all, km, pts1ed`; PTS `paṭipuggala` dẫn It 123 `natthi te paṭipuggala`; Sujato “he has no rival”; Aṭṭhakathā `s0402a.att` ch 39 dẫn MN 26 `natthi me paṭipuggalo` như song song; Pali nguồn và bản dịch “Không ai sánh được với Ngài” đã khớp `te` | Giữ `natthi te paṭipuggalo` và bản dịch hiện có |
| Pali an4.199:6.1 | `guṇāguṇṭhikajāto` / `gulāguṇṭhikajāto` | Mūla CST và Pali nguồn ghi `gulāguṇṭhikajāto` ở cả 1.2, 2.1, 6.1; Aṭṭhakathā `s0402a.att` ch 56 định nghĩa `Gulāguṇṭhikajāto` (`gulāguṇṭhikaṃ vuccati pesakārakañjiyasuttaṃ`); DPD có `gulāguṇṭhika`, không có `guṇāguṇṭhika`; Mahāsaṅgīti 1.2/2.1 ghi `gulā…`, riêng 6.1 ghi `guṇā…` (bất nhất nội tại) | Giữ `gulāguṇṭhikajāto`; ghi nhận 6.1 của Mahāsaṅgīti là dị bản/bất nhất |

Kiểm tra: thêm test hồi quy cho 9.17, 9.7, 7.21–7.23, 6.41, 5.125–5.126, 5.139 trong `web/test/an-review.test.mjs`; chạy lại `task web` và `cd web && npm test`.
