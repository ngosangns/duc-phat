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

Còn lại cần rà: chương 3–11 (1.357 đơn vị), ưu tiên các bài dài thuộc các phẩm có nội dung pháp nghĩa phức tạp (trùng tụng đã phủ phần lớn ở các nhóm viết tắt chưa đọc từng câu). Chưa rà Pali gốc toàn văn.
