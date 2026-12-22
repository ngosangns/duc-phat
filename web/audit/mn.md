# Trung Bộ — đối chiếu mục lục và nội dung

Nguồn số hiệu và phẩm: [SuttaCentral, Trung Bộ](https://suttacentral.net/mn); văn bản Pāli theo [Mahāsaṅgīti](https://suttacentral.net/mn1/pli/ms) và [VRI](https://tipitaka.org/romn/cscd/s0201m.mul0.xml), bản Việt sưu tầm theo [Minh Châu trên SuttaCentral](https://suttacentral.net/mn1/vi/minh_chau), và bản Anh tham khảo [Sujato](https://suttacentral.net/mn1/en/sujato). Đường dẫn từng kinh dùng số MN tương ứng.

| Hạng mục | Trước | Sau | Xử lý và giới hạn |
|---|---:|---:|---|
| Số bài mỗi nhánh Pāli, Việt sưu tầm, Việt độc lập | 152 / 152 / 152 | 152 / 152 / 152 | Không phát hiện thiếu, trùng, hoặc gộp tách theo số hiệu. |
| Số hiệu Pāli | Lặp từ 1 ở từng phẩm | 1–152 | Đổi 142 heading sang số liên tục theo SuttaCentral; nguồn VRI vẫn đánh số riêng từng phẩm. Các địa chỉ cũ có chuyển hướng. |
| Cấu trúc phẩm bản sưu tầm | 3 tập, không có nhóm phẩm | 3 tập, 15 phẩm | Nhóm theo SuttaCentral; phẩm 14 có 12 bài (131–142). Giữ nội dung và các tiểu mục của từng bài. Các địa chỉ Việt và ghi chú cũ có chuyển hướng. |
| Liên kết canonical, hreflang, tab | Chưa kiểm hết | Kiểm tự động | Xem kết quả kiểm sau build dưới đây; đường dẫn ghi chú cũ dùng chuyển hướng trong worker. |

Danh sách đủ 152 tự sinh bằng `node web/scripts/audit-toc.mjs mn --dist web/dist`. Chạy `--json` để lấy tên đầy đủ, vị trí và vấn đề máy đọc. Số lượng issue tên sau build gồm các tên gọi khác hoặc lối ghi cũ, không tự động kết luận là sai nghĩa.

## Kết quả kiểm mục lục và liên kết sau build

| Nhánh | Trước | Sau |
|---|---|---|
| Pāli | 152 heading, số lặp 1–12 theo 15 phẩm | 152 số 1–152, 15 phẩm |
| Việt sưu tầm | 152 số 1–152, 3 tập không nhóm phẩm | 152 số 1–152, 15 phẩm trong 3 tập |
| Việt độc lập | 152 số 1–152, 15 phẩm | 152 số 1–152, 15 phẩm |

`node web/scripts/audit-toc.mjs mn --dist web/dist`: 0 lỗi cấu trúc; còn 16 issue mức info vì tên Việt sưu tầm khác tên Pāli chuẩn, đã ghi ở bảng dưới. `auditLinks`: 0 lỗi trên 456 trang. Mỗi trang có canonical tự trỏ, tab ba bản đọc và ghi chú cùng số bài; `pali`/`new` có hreflang `pi`, `vi`, `x-default` trỏ đúng số; `vn` không nằm trong nhóm hreflang vì là bản dịch khác nguồn. Worker trả 200 cho cả 456 đường `/note/...`; 142 chuyển hướng `/pali/mn` và `/note/pali/mn`, 152 chuyển hướng `/vn/mn` và `/note/vn/mn` trỏ đúng bài.

## Hai mươi khác biệt tên Việt ban đầu

Đối chiếu 20 nhan đề bản Minh Châu được máy báo khác tên chuẩn SuttaCentral theo từng URL: sửa bốn nhan đề 13, 14, 20, 29; giữ 16 dị danh hoặc lối ghi khác. Một số bản sưu tầm dùng lối ghi dấu cũ (à, ù), giữ để tránh sửa văn phong; tên thay thế không nhất thiết đồng dạng với tên Pāli chuẩn.

| MN | Bản Việt so với SuttaCentral | Kết luận |
|---|---|---|
| 7 | [Pāli](https://suttacentral.net/mn7/pli/ms), [Minh Châu](https://suttacentral.net/mn7/vi/minh_chau) | Vatthùpama / Vattha: tên ví dụ tấm vải; giữ tên bản dịch. |
| 13 | [Pāli](https://suttacentral.net/mn13/pli/ms), [Minh Châu](https://suttacentral.net/mn13/vi/minh_chau) | Mahàdukkhakkhanda: thiếu h trong khandha; sửa thành khandha. |
| 14 | [Pāli](https://suttacentral.net/mn14/pli/ms), [Minh Châu](https://suttacentral.net/mn14/vi/minh_chau) | Cùladukkhakkhanda: thiếu h trong khandha; sửa thành khandha. |
| 20 | [Pāli](https://suttacentral.net/mn20/pli/ms), [Minh Châu](https://suttacentral.net/mn20/vi/minh_chau) | Vtakkasanthàna: thiếu i trong Vitakka; đã sửa. |
| 26 | [Pāli](https://suttacentral.net/mn26/pli/ms), [Minh Châu](https://suttacentral.net/mn26/vi/minh_chau) | Ariyapariyesanà / Pāsarāsi: hai tên chỉ cùng bài Thánh cầu; giữ. |
| 29 | [Pāli](https://suttacentral.net/mn29/pli/ms), [Minh Châu](https://suttacentral.net/mn29/vi/minh_chau) | Mahasaropama viết ngoài ngoặc làm parser nhận nhầm tên; đã đưa vào ngoặc. |
| 63 | [Pāli](https://suttacentral.net/mn63/pli/ms), [Minh Châu](https://suttacentral.net/mn63/vi/minh_chau) | Cula Màlunkyà / Cūḷamālukya: khác cách ghi tên riêng; giữ. |
| 64 | [Pāli](https://suttacentral.net/mn64/pli/ms), [Minh Châu](https://suttacentral.net/mn64/vi/minh_chau) | Mahà Màlunkyà / Mahāmālukya: khác cách ghi tên riêng; giữ. |
| 69 | [Pāli](https://suttacentral.net/mn69/pli/ms), [Minh Châu](https://suttacentral.net/mn69/vi/minh_chau) | Gulisàni / Goliyāni: dị danh của cùng vị; VRI ghi biến thể gulissāni; giữ tên Minh Châu. |
| 71 | [Pāli](https://suttacentral.net/mn71/pli/ms), [Minh Châu](https://suttacentral.net/mn71/vi/minh_chau) | Tevijjavacchagotta / Tevijjavaccha: tên đủ và dạng rút gọn; giữ. |
| 72 | [Pāli](https://suttacentral.net/mn72/pli/ms), [Minh Châu](https://suttacentral.net/mn72/vi/minh_chau) | Aggivacchagotta / Aggivaccha: tên đủ và dạng rút gọn; giữ. |
| 73 | [Pāli](https://suttacentral.net/mn73/pli/ms), [Minh Châu](https://suttacentral.net/mn73/vi/minh_chau) | Mahàvacchagotta / Mahāvaccha: tên đủ và dạng rút gọn; giữ. |
| 77 | [Pāli](https://suttacentral.net/mn77/pli/ms), [Minh Châu](https://suttacentral.net/mn77/vi/minh_chau) | Mahàsakuludàyin / Mahāsakuludāyi: dạng tên riêng khác; giữ. |
| 78 | [Pāli](https://suttacentral.net/mn78/pli/ms), [Minh Châu](https://suttacentral.net/mn78/vi/minh_chau) | Samanamandikàputta / Samaṇamuṇḍika: hai cách gọi theo mẹ; giữ. |
| 80 | [Pāli](https://suttacentral.net/mn80/pli/ms), [Minh Châu](https://suttacentral.net/mn80/vi/minh_chau) | Vekhanassa / Vekhanasa: khác cách ghi tên riêng; giữ. |
| 83 | [Pāli](https://suttacentral.net/mn83/pli/ms), [Minh Châu](https://suttacentral.net/mn83/vi/minh_chau) | Makhàdeva / Maghadeva: khác cách ghi tên riêng; giữ theo bản Minh Châu. |
| 114 | [Pāli](https://suttacentral.net/mn114/pli/ms), [Minh Châu](https://suttacentral.net/mn114/vi/minh_chau) | Sevitabba-asevitabba / Sevitabbāsevitabba: dấu nối và nối âm; giữ. |
| 118 | [Pāli](https://suttacentral.net/mn118/pli/ms), [Minh Châu](https://suttacentral.net/mn118/vi/minh_chau) | Anàpànasati / Ānāpānassati: khác cách ghép chữ; giữ. |
| 123 | [Pāli](https://suttacentral.net/mn123/pli/ms), [Minh Châu](https://suttacentral.net/mn123/vi/minh_chau) | Acchariya-abbhùtadhamma / Acchariyaabbhuta: tên dài và tên ngắn; giữ. |
| 124 | [Pāli](https://suttacentral.net/mn124/pli/ms), [Minh Châu](https://suttacentral.net/mn124/vi/minh_chau) | Bakkula / Bākula: biến thể tên riêng; giữ. |

## Các sửa nội dung Pāli có sẵn trong workspace

Đã so từng mảnh thay đổi với bản Mahāsaṅgīti hoặc VRI bằng so khớp chữ sau chuẩn hóa và kiểm các trường hợp khác bản. Bảng sau liệt kê từng mảnh thay đổi (61 lượt; các lần lặp tính riêng), không tính thay số heading. Dấu `SC`/`VRI` cho biết mảnh mới tìm thấy trong dữ liệu tương ứng sau chuẩn hóa máy; `False` không có nghĩa nguồn kia bác bỏ vì cách nối chữ, dấu câu và lược văn có thể khác. Mỗi số MN liên kết trực tiếp bản gốc SuttaCentral; VRI tách tập và phẩm tại [bộ XML](https://tipitaka.org/romn/cscd/).

| MN | Cũ → mới | SC | VRI |
|---|---|---|---|
| [2](https://suttacentral.net/mn2/pli/ms) | 'ḍaṃsamakasavātātapasarīṃsapa' → 'ḍaṃsamakasavātātapasarīsapa' | True | True |
| [2](https://suttacentral.net/mn2/pli/ms) | 'ḍaṃsamakasavātātapasarīṃsapasamphassānaṃ' → 'ḍaṃsamakasavātātapasarīsapasamphassānaṃ' | True | True |
| [2](https://suttacentral.net/mn2/pli/ms) | 'ḍaṃsamakasavātātapasarīṃsapasamphassānaṃ' → 'ḍaṃsamakasavātātapasarīsapasamphassānaṃ' | True | True |
| [8](https://suttacentral.net/mn8/pli/ms) | 'adukkhamasuṃ' → 'adukkhamasukhaṃ' | True | True |
| [9](https://suttacentral.net/mn9/pli/ms) | 'jarāmaraṇasamudaṃ' → 'jarāmaraṇasamudayaṃ' | True | True |
| [10](https://suttacentral.net/mn10/pli/ms) | 'nirujjhāmānā' → 'nirujjhamānā' | False | True |
| [12](https://suttacentral.net/mn12/pli/ms) | 'anāsaṃ' → 'anāsavaṃ' | True | True |
| [13](https://suttacentral.net/mn13/pli/ms) | 'ḍaṃsamakasavātātapasarīṃsapasamphassehi' → 'ḍaṃsamakasavātātapasarīsapasamphassehi' | True | False |
| [13](https://suttacentral.net/mn13/pli/ms) | 'samādapessantntti' → 'samādapessanti' | True | True |
| [14](https://suttacentral.net/mn14/pli/ms) | 'ḍaṃsamakasavātātapasarīṃsapasamphassehi' → 'ḍaṃsamakasavātātapasarīsapasamphassehi' | True | False |
| [18](https://suttacentral.net/mn18/pli/ms) | 'natthtththi' → 'natthi' | True | True |
| [23](https://suttacentral.net/mn23/pli/ms) | 'thīnamiddhanīvaraṇassa' → 'thinamiddhanīvaraṇassa' | True | True |
| [25](https://suttacentral.net/mn25/pli/ms) | 'mahatīti' → 'mahatīhi' | True | True |
| [25](https://suttacentral.net/mn25/pli/ms) | 'mahatīti' → 'mahatīhi' | True | True |
| [25](https://suttacentral.net/mn25/pli/ms) | 'kappeyāma' → 'kappeyyāma' | True | True |
| [38](https://suttacentral.net/mn38/pli/ms) | 'ghāṇaviññāṇaṃtveva' → 'ghānaviññāṇaṃtveva' | False | True |
| [38](https://suttacentral.net/mn38/pli/ms) | 'passatāe' → 'passato' | True | True |
| [38](https://suttacentral.net/mn38/pli/ms) | 'passatāe' → 'passato' | True | True |
| [41](https://suttacentral.net/mn41/pli/ms) | 'upapajjeyanti' → 'upapajjeyyanti' | True | True |
| [42](https://suttacentral.net/mn42/pli/ms) | 'ākaṃkeyya' → 'ākaṃkheyya' | True | True |
| [44](https://suttacentral.net/mn44/pli/ms) | 'pannāyye' → 'panāyye' | True | True |
| [48](https://suttacentral.net/mn48/pli/ms) | 'ekibhāvāya' → 'ekībhāvāya' | True | True |
| [50](https://suttacentral.net/mn50/pli/ms) | 'jāname' → 'jānameva' | True | True |
| [50](https://suttacentral.net/mn50/pli/ms) | 'natatthevantaradhāyathāti' → 'tatthevantaradhāyathāti' | True | True |
| [52](https://suttacentral.net/mn52/pli/ms) | 'nirodhadhamma ntntti' → 'nirodhadhammanti' | True | True |
| [53](https://suttacentral.net/mn53/pli/ms) | 'imaṃye' → 'imaṃyeva' | True | True |
| [57](https://suttacentral.net/mn57/pli/ms) | 'abhiṃkharitvā' → 'abhisaṃkharitvā' | True | True |
| [70](https://suttacentral.net/mn70/pli/ms) | 'karaṇīya ntntti' → 'karaṇīyanti' | True | True |
| [70](https://suttacentral.net/mn70/pli/ms) | 'karaṇīya ntntti' → 'karaṇīyanti' | True | True |
| [70](https://suttacentral.net/mn70/pli/ms) | 'karaṇīya ntntti' → 'karaṇīyanti' | True | True |
| [70](https://suttacentral.net/mn70/pli/ms) | 'karaṇīya ntntti' → 'karaṇīyanti' | True | True |
| [70](https://suttacentral.net/mn70/pli/ms) | 'karaṇīya ntntti' → 'karaṇīyanti' | True | True |
| [70](https://suttacentral.net/mn70/pli/ms) | 'karaṇīya ntntti' → 'karaṇīyanti' | True | True |
| [70](https://suttacentral.net/mn70/pli/ms) | 'karaṇīya ntntti' → 'karaṇīyanti' | True | True |
| [70](https://suttacentral.net/mn70/pli/ms) | 'karaṇīya ntntti' → 'karaṇīyanti' | True | True |
| [73](https://suttacentral.net/mn73/pli/ms) | 'tiṇṇavicchikicchā' → 'tiṇṇavicikicchā' | True | True |
| [74](https://suttacentral.net/mn74/pli/ms) | 'eṃ' → 'evaṃ' | True | True |
| [80](https://suttacentral.net/mn80/pli/ms) | 'sāmaññe' → 'sāmaññeva' | True | True |
| [83](https://suttacentral.net/mn83/pli/ms) | 'panānananda' → 'panānanda' | True | True |
| [85](https://suttacentral.net/mn85/pli/ms) | 'nadīñca' → 'nadiñca' | True | True |
| [85](https://suttacentral.net/mn85/pli/ms) | 'nadiñca sandantiṃ' → 'nadī ca sandati' | True | False |
| [86](https://suttacentral.net/mn86/pli/ms) | 'sāsana ntntti' → 'sāsananti' | True | True |
| [90](https://suttacentral.net/mn90/pli/ms) | 'viṭṭūbho' → 'viṭaṭūbho' | True | True |
| [93](https://suttacentral.net/mn93/pli/ms) | 'tenupaṃkamiṃsu' → 'tenupasaṃkamiṃsu' | True | True |
| [94](https://suttacentral.net/mn94/pli/ms) | 'viññāyana' → 'viññāya' | True | True |
| [95](https://suttacentral.net/mn95/pli/ms) | 'ettāvattā' → 'ettāvatā' | True | True |
| [95](https://suttacentral.net/mn95/pli/ms) | 'tesaṃye' → 'tesaṃyeva' | True | True |
| [99](https://suttacentral.net/mn99/pli/ms) | 'ki' → 'kiṃ' | True | True |
| [100](https://suttacentral.net/mn100/pli/ms) | 'capi' → 'cepi' | True | True |
| [107](https://suttacentral.net/mn107/pli/ms) | 'ārādhentntti' → 'ārādhenti' | True | True |
| [108](https://suttacentral.net/mn108/pli/ms) | 'abhivadantntti' → 'abhivadanti' | True | True |
| [111](https://suttacentral.net/mn111/pli/ms) | 'anapāyāe' → 'anapāyo' | True | True |
| [119](https://suttacentral.net/mn119/pli/ms) | 'ta tatre' → 'tatra tatreva' | True | True |
| [122](https://suttacentral.net/mn122/pli/ms) | 'upasamā' → 'upasamāya' | True | True |
| [125](https://suttacentral.net/mn125/pli/ms) | 'vedayya' → 'vadeyya' | True | True |
| [137](https://suttacentral.net/mn137/pli/ms) | 'dhammānaṃtve' → 'dhammānaṃtveva' | False | True |
| [141](https://suttacentral.net/mn141/pli/ms) | 'sammākammantī' → 'sammākammanto' | True | True |
| [143](https://suttacentral.net/mn143/pli/ms) | 'jṭhito' → 'ṭhito' | True | True |
| [148](https://suttacentral.net/mn148/pli/ms) | '' → 'na' | True | True |
| [149](https://suttacentral.net/mn149/pli/ms) | 'pahīyantntti' → 'pahīyanti' | True | True |
| [152](https://suttacentral.net/mn152/pli/ms) | 'tadubhayampmppi' → 'tadubhayampi' | True | True |

## Các sửa nghĩa của bản dịch độc lập

So với `origin/main`, ba tập bản dịch độc lập có 94 khối khác biệt theo diff dòng (37, 42 và 15); đây là số khối sửa, không phải số lỗi độc lập vì một lỗi có thể lặp nhiều lần hoặc một khối chứa nhiều sửa. Bảng Pāli ở trên ghi 61 lượt thay thế chữ. Chưa có số lỗi ngữ nghĩa độc lập đáng tin cậy cho toàn bộ mẫu. Năm sửa trong worktree ở MN 70, 93, 98, 105, 122 đã kiểm lại với Pāli Mahāsaṅgīti, Sujato và bản Minh Châu trong repo; giữ cả năm. MN 98 sửa thêm câu chữ "không phải là Bà-la-môn" thành "thành người không phải Bà-la-môn" cho rõ nghĩa theo Pāli `abrāhmaṇo` và Sujato.

| MN | Vấn đề và cách sửa | Nguồn |
|---|---|---|
| 6 | Bổ sung chịu đựng cả hoan hỷ và không hoan hỷ; làm rõ không trở lại từ cõi ấy. | [Pāli](https://suttacentral.net/mn6/pli/ms), [Sujato](https://suttacentral.net/mn6/en/sujato) |
| 8 | Bốn mươi bốn pháp, không phải bốn mươi bốn hạng người. | [Pāli](https://suttacentral.net/mn8/pli/ms) |
| 11–12 | Thuận theo/chống đối; vô minh phai mờ; chỗ chết tái sinh; than không ngọn lửa; năm chỗ đảo nghĩa không dễ tìm; lời về người cho có dê ở giữa. | [MN 11](https://suttacentral.net/mn11/pli/ms), [MN 12](https://suttacentral.net/mn12/pli/ms), [Sujato MN 12](https://suttacentral.net/mn12/en/sujato) |
| 13–14 | Hình phạt nghiền nát bằng sức mạnh, roi mây, tướng già; MN 14 sửa mục nghề bị lặp thành đếm trên ngón tay. | [MN 13](https://suttacentral.net/mn13/en/sujato), [Minh Châu MN 14](https://suttacentral.net/mn14/vi/minh_chau) |
| 16, 18–19 | Hình ảnh phá vỡ vỏ trứng; tưởng hý luận tràn đến; tên Māra. | [MN 16](https://suttacentral.net/mn16/pli/ms), [MN 18](https://suttacentral.net/mn18/pli/ms), [MN 19](https://suttacentral.net/mn19/pli/ms) |
| 21 | Sửa ví dụ mảnh sành. | [MN 21](https://suttacentral.net/mn21/en/sujato) |
| 25, 27, 35, 39 | Bỏ một vế vượt dính mắc thêm vào sơ thiền; sửa người nói, khe núi và phạm hạnh; chiếc sàng, cây chuối; sen chìm và việc duy trì sự sống. | [MN 25](https://suttacentral.net/mn25/en/sujato), [27](https://suttacentral.net/mn27/en/sujato), [35](https://suttacentral.net/mn35/en/sujato), [39](https://suttacentral.net/mn39/en/sujato) |
| 51, 60, 63, 70 | Bổ sung cá, thịt và chó; cánh chim; ba giả định phủ định; câu hỏi ngươi là ai; bỏ ý ăn một bữa khỏi lời không ăn đêm. | [51](https://suttacentral.net/mn51/en/sujato), [60](https://suttacentral.net/mn60/en/sujato), [63](https://suttacentral.net/mn63/en/sujato), [70](https://suttacentral.net/mn70/en/sujato) |
| 78, 79, 84, 85 | Sửa ngang bằng trẻ sơ sinh; khôi phục câu hỏi và phủ định của Udāyī; thêm xác nhận của vua cho bốn giai cấp; sửa nghĩa tường, Phật và lỗi lầm đời sau. | [78](https://suttacentral.net/mn78/en/sujato), [79](https://suttacentral.net/mn79/en/sujato), [84](https://suttacentral.net/mn84/en/sujato), [85](https://suttacentral.net/mn85/en/sujato) |
| 93, 98, 105, 109, 122 | Thuận thế luận, tên gỗ và lời không thuyết phục được người nghe; không phải Bà-la-môn; vết thương còn hoặc không còn gây hại; ai trả lời câu hỏi; vị Tỷ-kheo không rạng rỡ. | [93](https://suttacentral.net/mn93/en/sujato), [98](https://suttacentral.net/mn98/en/sujato), [105](https://suttacentral.net/mn105/en/sujato), [109](https://suttacentral.net/mn109/en/sujato), [122](https://suttacentral.net/mn122/en/sujato) |
| 113, 114, 128, 132 | Hạnh không nằm và ăn một lần ngồi; người được luật bảo vệ; lu nước nhà vệ sinh và cùng nâng; Thần Chết có đại quân. | [113](https://suttacentral.net/mn113/en/sujato), [114](https://suttacentral.net/mn114/en/sujato), [128](https://suttacentral.net/mn128/en/sujato), [132](https://suttacentral.net/mn132/en/sujato) |

## Sửa pipeline xuất HTML bản sưu tầm

Typst 0.15 bỏ phần nội dung nằm trong `#pad(...)[...]` khi xuất HTML. Bản sưu tầm có 221 khối như vậy (220 khối chứa đoạn `#super`), làm mất nội dung ở 20 bài MN (7, 12, 53, 56, 75, 82, 85, 86, 91, 92, 98, 116, 128, 130–134, 142, 143). `scripts/build-web.py` đổi `#pad(...)[` thành `#block[` trước khi compile; sau khi build lại, MN 98 có 77 số đoạn so với 11 trước sửa, và các bài 7, 12, 56, 105, 122 giữ đủ nội dung. `web/test/toc-mn.test.mjs` kiểm nội dung kệ của MN 98 sau build.


## Kế hoạch rà 122 bài còn lại

Ngoài 30 bài mẫu đã đọc lại, 122 bài còn lại được chia thành 25 lô (3–5 bài mỗi lô, theo thứ tự phẩm). Mỗi lô đối chiếu từng đoạn bản độc lập (new) với Pāli Mahāsaṅgīti và Sujato, đồng thời so bản sưu tầm (vn) với bản Minh Châu trong repo; chỉ sửa lỗi nghĩa rõ ràng có nguồn, ghi vào bảng dưới và cập nhật trạng thái lô.

| Lô | Phẩm | Bài | Số bài | Trạng thái |
|---:|---|---|---:|---|
| 1 | Mūlapariyāyavagga | 1, 3, 4, 5, 6 | 5 | xong |
| 2 | Mūlapariyāyavagga | 7, 8, 9, 11, 13 | 5 | xong |
| 3 | Sīhanādavagga | 14, 15, 16, 17, 18 | 5 | xong |
| 4 | Sīhanādavagga | 20, 21, 22, 23, 24 | 5 | xong |
| 5 | Opammavagga | 26, 28, 29, 30, 31 | 5 | xong |
| 6 | Mahāyamakavagga | 32, 33, 34, 36, 37 | 5 | xong |
| 7 | Mahāyamakavagga | 38, 40, 41, 42, 43 | 5 | xong |
| 8 | Cūḷayamakavagga | 45, 47, 48, 49, 50 | 5 | xong |
| 9 | Gahapativagga | 52, 53, 54, 55, 56 | 5 | xong |
| 10 | Gahapativagga | 57, 58, 59, 61, 62 | 5 | xong |
| 11 | Bhikkhuvagga | 64, 65, 66, 67, 68 | 5 | xong |
| 12 | Bhikkhuvagga | 69, 72, 73, 74, 75 | 5 | xong |
| 13 | Paribbājakavagga | 76, 77, 78, 80, 81 | 5 | xong |
| 14 | Rājavagga | 82, 83, 86, 87, 88 | 5 | xong |
| 15 | Rājavagga | 89, 90, 91, 92, 94 | 5 | xong |
| 16 | Brāhmaṇavagga | 95, 96, 97, 99, 100 | 5 | xong |
| 17 | Devadahavagga | 101, 102, 103, 104, 106 | 5 | xong |
| 18 | Devadahavagga | 107, 108, 110, 111, 112 | 5 | xong |
| 19 | Anupadavagga | 115, 116, 117, 118, 119 | 5 | xong |
| 20 | Anupadavagga | 120, 121, 123, 124, 125 | 5 | xong |
| 21 | Suññatavagga | 126, 127, 129, 130, 131 | 5 | xong |
| 22 | Vibhaṅgavagga | 133, 135, 136, 137, 138 | 5 | xong |
| 23 | Vibhaṅgavagga | 139, 140, 141, 142, 143 | 5 | xong |
| 24 | Saḷāyatanavagga | 144, 145, 147, 148, 149 | 5 | xong |
| 25 | Saḷāyatanavagga | 150, 152 | 2 | xong |


### Kết quả lô 1–5 (MN 1–31)

Đã đối chiếu 25 bài: 1, 3, 4, 5, 6, 7, 8, 9, 11, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24, 26, 28, 29, 30, 31. Các sửa mới trong lượt này tập trung vào bản độc lập; bản sưu tầm giữ nguyên vì bản Minh Châu trong repo không cho thấy lỗi rõ ràng ở các đoạn đã đối chiếu.

| MN | Đoạn | Vấn đề | Xử lý | Nguồn |
|---|---|---|---|---|
| 13 | 11 | `assāda` dịch "lạc" trong khi các chỗ khác dịch "vị ngọt" | "vị ngọt tối thượng của các thọ" | [Pāli](https://suttacentral.net/mn13/pli/ms), [Sujato](https://suttacentral.net/mn13/en/sujato) |
| 18 | 1–3 | `chinnakukkucca` dịch "dứt trừ do dự", trùng nghĩa với `akathaṅkathī` ("không còn nghi hoặc") | "đã dứt trừ hối hận" | [Pāli](https://suttacentral.net/mn18/pli/ms), [Sujato](https://suttacentral.net/mn18/en/sujato) |
| 22 | 3–4 | Trong lời Đức Phật lại ghi "Thế Tôn ví như..." thay vì "Ta ví như..." (`vuttā mayā`) | "Các dục được Ta ví như khúc xương..." | [Pāli](https://suttacentral.net/mn22/pli/ms), [Sujato](https://suttacentral.net/mn22/en/sujato) |
| 22 | 10 | Thiếu mục `soka` trong danh sách năm mục | "các sầu, bi, khổ, ưu, não" | [Pāli](https://suttacentral.net/mn22/pli/ms) |
| 23 | 1–3 | `abhikkhaṇa` hiểu thành "không ngừng" thay vì "đào"; `uddhumāyikā` thành "khối sưng phồng"; `caṅgavāra` thành "vòng rào"; thiếu `parimaddana` | "cầm lấy con dao mà đào"; "con ễnh ương"; "cái lọc tro"; thêm "chà đạp" | [Pāli](https://suttacentral.net/mn23/pli/ms), [Sujato](https://suttacentral.net/mn23/en/sujato) |
| 26 | 1–2 | `pubbakoṭṭhaka` là cổng phía Đông, không phải bến tắm | "cổng phía Đông" | [Pāli](https://suttacentral.net/mn26/pli/ms), [Sujato](https://suttacentral.net/mn26/en/sujato) |
| 26 | 10 | `anacchariyā` bị dịch "chưa từng có" (đảo nghĩa); `ālaya` dịch "ái dục" | "không có gì kỳ diệu, trước đây chưa từng được nghe"; "chấp trước" | [Pāli](https://suttacentral.net/mn26/pli/ms), [Sujato](https://suttacentral.net/mn26/en/sujato) |
| 28 | 3 | `pathavīdhātu` bên ngoài bị dịch "thuỷ đại" | "địa đại bên ngoài" | [Pāli](https://suttacentral.net/mn28/pli/ms), [Sujato](https://suttacentral.net/mn28/en/sujato) |
| 28 | 4, 6 | Nước biển "chỉ còn ướt đầu ngón tay" ngược nghĩa `na hoti`; thiếu chi tiết mép mái tranh (`ossavane`) | "không còn đủ để làm ướt đầu ngón chân"; "ngay cả những ngọn cỏ ở mép mái tranh cũng không động đậy" | [Pāli](https://suttacentral.net/mn28/pli/ms), [Sujato](https://suttacentral.net/mn28/en/sujato) |
| 31 | 3 | `vaccaghaṭa` là chum nước dùng ở nhà vệ sinh, không phải "chum nước tiểu"; `hatthavilaṅghakena` là góp sức nâng, không phải "ra hiệu" | "chum nước dùng ở nhà vệ sinh"; "hai người cùng góp sức nâng lên" | [Pāli](https://suttacentral.net/mn31/pli/ms), [Sujato](https://suttacentral.net/mn31/en/sujato) |

Các đoạn đã sửa ở các bài 6, 8, 9, 11, 14, 16, 18, 19, 20, 21 trước lượt này được giữ nguyên sau khi đối chiếu lại Pāli và Sujato. Ba nghi vấn còn treo ở MN 9, MN 18 và MN 28 đã xử lý trong mục Xử lý bốn nghi vấn còn treo: bổ sung câu hỏi lặp ở MN 9, đổi `Yatonidānaṃ` thành câu kể ở MN 18, và chọn cách dịch "quạt làm từ lá thốt nốt" cho `tālavaṇṭa` ở MN 28.


### Kết quả lô 6–25 (MN 32–152)

Đã đối chiếu 97 bài còn lại (32, 33, 34, 36, 37, 38, 40, 41, 42, 43, 45, 47, 48, 49, 50, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 64, 65, 66, 67, 68, 69, 72, 73, 74, 75, 76, 77, 78, 80, 81, 82, 83, 86, 87, 88, 89, 90, 91, 92, 94, 95, 96, 97, 99, 100, 101, 102, 103, 104, 106, 107, 108, 110, 111, 112, 115, 116, 117, 118, 119, 120, 121, 123, 124, 125, 126, 127, 129, 130, 131, 133, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 147, 148, 149, 150, 152). Bản sưu tầm giữ nguyên ở các đoạn đã so vì không thấy lỗi rõ ràng của bản Minh Châu. Các sửa mới cho bản độc lập:

| MN | Vấn đề và xử lý | Nguồn |
|---|---|---|
| 34 | Thiếu `atittha` (chỗ không có bến lội); bò tự dồn thành vòng, không bị xoáy nước cuốn. | [Pāli](https://suttacentral.net/mn34/pli/ms), [Sujato](https://suttacentral.net/mn34/en/sujato) |
| 36 | Bỏ `ñāṇavāda`/`theravāda`; `analaṅkaritvā`; nhầm Rāma với Udaka; `anacchariyā` bị đảo thành "kỳ diệu". | [Pāli](https://suttacentral.net/mn36/pli/ms), [Sujato](https://suttacentral.net/mn36/en/sujato) |
| 37 | `sussutaṃ...` bị đảo nghĩa ("biến mất rất nhanh"); thiếu `ñāta` ("nổi tiếng"). | [Pāli](https://suttacentral.net/mn37/pli/ms), [Sujato](https://suttacentral.net/mn37/en/sujato) |
| 38 | `viññāṇa` dịch "chính thức nhận biết"; phủ định bốn động từ `na allīyetha...` bị đặt sai; thiếu `kandara`. | [Pāli](https://suttacentral.net/mn38/pli/ms), [Sujato](https://suttacentral.net/mn38/en/sujato) |
| 41 | `saparidaṇḍā`; `anuppadātā` ("tiếp tay") bị dịch ngược. | [Pāli](https://suttacentral.net/mn41/pli/ms), [Sujato](https://suttacentral.net/mn41/en/sujato) |
| 43 | `neyya` là "được biết", không phải "đạt đến". | [Pāli](https://suttacentral.net/mn43/pli/ms), [Sujato](https://suttacentral.net/mn43/en/sujato) |
| 45 | `sāyatatiyaka`: tắm ba lần mỗi ngày, kể cả buổi chiều. | [Pāli](https://suttacentral.net/mn45/pli/ms), [Sujato](https://suttacentral.net/mn45/en/sujato) |
| 48 | `ito bahiddhā` là "ngoài giáo pháp này", không phải "ở ngoài Ta". | [Pāli](https://suttacentral.net/mn48/pli/ms), [Sujato](https://suttacentral.net/mn48/en/sujato) |
| 49 | `Pajāpati` là vị thần Sáng tạo (Sanh chủ), không phải Ba-xà-ba-đề; chủ thể `vibhavesinaṃ`. | [Pāli](https://suttacentral.net/mn49/pli/ms), [Sujato](https://suttacentral.net/mn49/en/sujato) |
| 50 | `kotthu` là chó rừng; `vahacchinna` là lừa tháo gánh; đổi ngôi "Nơi Ta" ở câu với Māra; `māsācita`; bỏ tên "Màradhamma". | [Pāli](https://suttacentral.net/mn50/pli/ms), [Sujato](https://suttacentral.net/mn50/en/sujato) |
| 52, 55 | Thiếu `mahaggata`; `pañcasatavihāra` là một tinh xá trị giá năm trăm. | [Pāli](https://suttacentral.net/mn52/pli/ms), [Pāli MN 55](https://suttacentral.net/mn55/pli/ms) |
| 53, 54 | `catugguṇa` không nói "làm gối"; `apuccaṇḍatā`/`abhinibbhidā` là trứng không hư/phá vỏ; `sugate duggate` là cõi lành/cõi dữ; `agiddhilobha` không phải "bỏn xẻn"; `tathā hi` là nguyên nhân. | [Pāli](https://suttacentral.net/mn53/pli/ms), [Pāli MN 54](https://suttacentral.net/mn54/pli/ms), [Sujato](https://suttacentral.net/mn53/en/sujato) |
| 56 | `soṇḍikā` là thợ nấu rượu; `vāri` là sự chế ngự; câu "Ta sẽ đi" là lời Dīghatapassī; tên `Rattapāṇi`; `Bālaka` không phải "non trẻ". | [Pāli](https://suttacentral.net/mn56/pli/ms), [Sujato](https://suttacentral.net/mn56/en/sujato) |
| 58, 64, 65 | `attacatuttho`; lặp `Nigaṇṭha`; thiếu "tay phải"; `tacaṃ acchetvā...`; `saṅkama` là cầu qua bùn. | [Pāli](https://suttacentral.net/mn58/pli/ms), [MN 64](https://suttacentral.net/mn64/pli/ms), [MN 65](https://suttacentral.net/mn65/pli/ms) |
| 66, 67, 69 | `khaṭopikā` là giường cũ; `nikkhagaṇa` là thỏi vàng; `māṇava`; `khādati`/`bhuñjati`; `padasamācāra` là cư xử thô lỗ. | [Pāli](https://suttacentral.net/mn66/pli/ms), [MN 67](https://suttacentral.net/mn67/pli/ms), [MN 69](https://suttacentral.net/mn69/pli/ms) |
| 72–78 | Sửa danh sách tà kiến; `saṅkhayavimutta`; `saṃvadati`; `sutte` là "trong lúc ngủ"; 84×100.000 kiếp; `āsandi`; `kumbhaṭṭhāna`; `sampayojetvā`; `vikūjita`; `kaccāna`. | [Pāli](https://suttacentral.net/mn72/pli/ms), [MN 74](https://suttacentral.net/mn74/pli/ms), [MN 75](https://suttacentral.net/mn75/pli/ms), [MN 76](https://suttacentral.net/mn76/pli/ms), [MN 77](https://suttacentral.net/mn77/pli/ms), [MN 78](https://suttacentral.net/mn78/pli/ms) |
| 80–82, 86, 88–90 | Bỏ "Ma-ha"; `bhaggava` là thợ gốm; `ullikhāpeti` (chải tóc); `vissajjetha` (phân phát); `sobbha`; `disā` là kẻ thù; lặp tên Ajātasattu; `tathā hi`; `thapati`; `bhaginī`; Dhammacetiya. | [Pāli](https://suttacentral.net/mn80/pli/ms), [MN 81](https://suttacentral.net/mn81/pli/ms), [MN 82](https://suttacentral.net/mn82/pli/ms), [MN 86](https://suttacentral.net/mn86/pli/ms), [MN 89](https://suttacentral.net/mn89/pli/ms) |
| 91, 92, 94 | `anumasi paṭimasi` (xoa qua lại, không phải liếm); `lokāyata`; `eḷaka`; `anantarhitā`; `sānuggaha`. | [Pāli](https://suttacentral.net/mn91/pli/ms), [MN 92](https://suttacentral.net/mn92/pli/ms), [MN 94](https://suttacentral.net/mn94/pli/ms) |
| 96, 97, 99, 100 | `sottisināna`; `padumaka`; `gopa`; `Dakkhiṇāgiri` lặp; `Taṇḍulapālidvāra`; thì tương lai; `sahabyatā`; `sammuccā`; lời đánh giá thêm ở MN 100. | [Pāli](https://suttacentral.net/mn96/pli/ms), [MN 97](https://suttacentral.net/mn97/pli/ms), [MN 99](https://suttacentral.net/mn99/pli/ms), [MN 100](https://suttacentral.net/mn100/pli/ms) |
| 101–103, 106–108 | Kiếp hoại/thành; `issara`; `ruci`; `adaḷhadiṭṭhī`; câu hỏi `appahāya`; `vādānuvāda`; `sakkāya`; `ogha`; `lohitacandana`; `ajja`; lời Ānanda; `sugata duggata`; `antarataṃ karitvā`. | [Pāli](https://suttacentral.net/mn101/pli/ms), [MN 103](https://suttacentral.net/mn103/pli/ms), [MN 106](https://suttacentral.net/mn106/pli/ms), [MN 108](https://suttacentral.net/mn108/pli/ms) |
| 111, 112, 115–117, 119 | Đảo `atthitvevassa` ở tầng cuối; các mục `sāciyoga`/`ālopa`; `sagga loka`; "Buddha" là bậc giác ngộ; `takka`/`vitakka`; `anuggatā`; `odhastapatoda`. | [Pāli](https://suttacentral.net/mn111/pli/ms), [MN 112](https://suttacentral.net/mn112/pli/ms), [MN 115](https://suttacentral.net/mn115/pli/ms), [MN 116](https://suttacentral.net/mn116/pli/ms), [MN 117](https://suttacentral.net/mn117/pli/ms), [MN 119](https://suttacentral.net/mn119/pli/ms) |
| 120–129 | Bổ sung công thức kết còn thiếu ở MN 120 đoạn 6–7; `darathamattā`; `cīvarakamma`/`bhesajja`/`saraṇa`; chủ thể ở MN 125–126; `anacchariyā`; `Sabhiya`; `rasāda`; `gaṇḍuppāda`; `iddhi`. | [Pāli](https://suttacentral.net/mn120/pli/ms), [MN 121](https://suttacentral.net/mn121/pli/ms), [MN 124](https://suttacentral.net/mn124/pli/ms), [MN 125](https://suttacentral.net/mn125/pli/ms), [MN 126](https://suttacentral.net/mn126/pli/ms), [MN 129](https://suttacentral.net/mn129/pli/ms) |
| 135, 137, 139, 140, 142, 143 | `kammassaka`; thiếu `atīta`; `sasakkaṃ`; lặp "#strong[...]" và "ái" ở `tañhissa`; chiều chỉ định ở MN 142; lặp khối kệ ở MN 143. | [Pāli](https://suttacentral.net/mn135/pli/ms), [MN 137](https://suttacentral.net/mn137/pli/ms), [MN 139](https://suttacentral.net/mn139/pli/ms), [MN 140](https://suttacentral.net/mn140/pli/ms), [MN 142](https://suttacentral.net/mn142/pli/ms), [MN 143](https://suttacentral.net/mn143/pli/ms) |

Sau sửa: không còn chuỗi lỗi đã ghi trong hai tệp phân tích cũ xuất hiện nguyên văn trong bản độc lập; 152 bài giữ đúng dãy `#super[1..N]`; bản sưu tầm không bị sửa trong lượt này. Bốn nghi vấn còn treo (MN 9, MN 18, MN 28, MN 125–126) đã xử lý trong mục Xử lý bốn nghi vấn còn treo.

## Xử lý bốn nghi vấn còn treo

Đã đối chiếu Pāli Mahāsaṅgīti, bản Sujato, bản Minh Châu trong repo, và từ điển/chú giải khi cần. Các sửa được kiểm bằng `web/test/mn-review.test.mjs`.

| Mục | Kết quả tra cứu và quyết định | Thay đổi | Nguồn |
|---|---|---|---|
| MN 9 | Pāli có câu hỏi bốn phần `Katamaṃ panāvuso, dukkhaṃ...` ở đoạn khổ và `Katamaṃ panāvuso, jarāmaraṇaṃ...` ở đoạn già chết; bản độc lập thiếu cả hai. Sujato và Minh Châu đều dịch đủ. | Bổ sung câu hỏi ở đoạn 3 và 4 của bản độc lập. | [Pāli](https://suttacentral.net/mn9/pli/ms), [Sujato](https://suttacentral.net/mn9/en/sujato), Minh Châu MN 9 trong repo |
| MN 18 | `Yatonidānaṃ` là mệnh đề "do bất cứ duyên nào", không phải câu hỏi. Sujato dịch thành câu kể; Minh Châu dịch "do bất cứ nhân duyên gì ... ám ảnh một người". | Đổi cả sáu chỗ trong bản độc lập từ câu hỏi sang câu kể. | [Pāli](https://suttacentral.net/mn18/pli/ms), [Sujato](https://suttacentral.net/mn18/en/sujato), Minh Châu MN 18 trong repo |
| MN 28 | CPED/NCPED ghi `tālavaṇṭa` là "fan (made of palm leaf)"; PTS PED ghi "a fan", gốc `tāla + vaṇṭa`. Chú giải Cūḷavagga-aṭṭhakathā §269 nói `tālavaṇṭa` có thể làm bằng lá thốt nốt hoặc vật liệu khác; biến thể Pāli có `tālapaṇṇena`. Sujato dịch "palm-leaf or fan", Minh Châu dịch "lá cây ta-la, cây quạt". | Chọn "quạt làm từ lá thốt nốt" cho `tālavaṇṭa` và giữ "quạt" cho `vidhūpana` để tránh hiểu nhầm là chiếc lá thốt nốt nguyên. | [Pāli](https://suttacentral.net/mn28/pli/ms), [Sujato](https://suttacentral.net/mn28/en/sujato), [CPED/PED](https://www.wisdomlib.org/definition/talavanta), [Cūḷavagga-aṭṭhakathā §269](https://tipitakapali.org/chapter/vin02a3.att4), Minh Châu MN 28 trong repo |
| MN 125–126 | `seyyathāpi bhagavantaṃ` nghĩa "như Thế Tôn / như đối với Thế Tôn", không phải "trừ phi là từ Thế Tôn". Sujato dịch "as they did to the Buddha"; Minh Châu dịch "như Thế Tôn được"; Horner dịch "spontaneous, that is to say to the Lord"; Thanissaro dịch "as they are natural to the Blessed One". | Sửa câu cuối MN 125 và MN 126 thành "... như Thế Tôn?". | [Pāli MN 125](https://suttacentral.net/mn125/pli/ms), [MN 126](https://suttacentral.net/mn126/pli/ms), [Sujato MN 125](https://suttacentral.net/mn125/en/sujato), [Sujato MN 126](https://suttacentral.net/mn126/en/sujato), Minh Châu MN 125–126 trong repo |

## Phạm vi và phần còn nghi vấn

Đã rà toàn bộ 152 bài: 30 bài mẫu trước đây và 122 bài còn lại trong 25 lô ở trên. Dữ liệu phân tích cũ có mẫu 30 bài (2, 10, 12, 19, 25, 27, 35, 39, 44, 46, 51, 60, 63, 70, 71, 79, 84, 85, 93, 98, 105, 109, 113, 114, 122, 128, 132, 134, 146, 151), bao trùm 15 phẩm (2 bài mỗi phẩm; phẩm 14 có 12 bài, lấy 2 bài), cùng kết quả so khớp Pāli/VRI và bản Việt/Minh Châu. Đã đọc lại 30 bài mẫu với Pāli Mahāsaṅgīti và Sujato; bản Minh Châu lấy từ tệp `vn` trong repo vì API `vi/minh_chau` của SuttaCentral trả 404 trong lượt kiểm này. Không phát hiện lỗi rõ ràng mới ngoài các sửa đã ghi. Còn giới hạn: bản AI và bản sưu tầm chưa đối chiếu từng câu toàn bộ 152 bài; MN 10 có sai khác cấu trúc giữa VRI và SuttaCentral; MN 128 câu `yamāmase` có cách hiểu khác giữa các bản dịch, tạm giữ bản hiện tại. Phân tích tự động và ghi chú do AI tạo chỉ là đầu mối, không phải chứng nhận đã đọc đối chiếu trọn vẹn từng bài. Các sửa nghĩa liệt kê trên đã được kiểm nguồn, nhưng còn nhận xét của bộ phân tích chưa kiểm từng dòng; chưa đủ căn cứ tuyên bố hoàn tất kiểm nội dung toàn bộ các bài lệch hoặc toàn văn mẫu. Không tính các nghi vấn chưa xác nhận là lỗi.
