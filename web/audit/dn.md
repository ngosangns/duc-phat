# Kiểm tra bộ dn (Trường Bộ, Dīgha Nikāya)

Ngày: 2026-12-20. Công cụ: `web/scripts/audit-toc.mjs dn --dist dist` (mục lục, hreflang, canonical, tab bản đọc), `web/test/toc-dn.test.mjs`. Số hiệu và thứ tự theo SuttaCentral (`web/audit/canon-dn.json`).

## Số bài mỗi nhánh

| Nhánh | Trước | Sau |
|---|---|---|
| pali | 34 (đánh số 1–13, 1–10, 1–11 trong từng phẩm) | 34 (số 1–34 liên tục) |
| vn | 34 | 34 |
| new | 34 (+3 trang "Mở đầu") | 34 (+3 trang "Mở đầu") |

Ba phẩm và thứ tự đọc (Giới Uẩn 1–13, Đại Phẩm 14–23, Phẩm Pathika 24–34) khớp ở cả ba nhánh. Mục lục `new` và `pali` gồm đúng 34 bài, cùng tên Pali với SuttaCentral. Không bài nào thiếu, thừa, gộp hoặc tách.

## Lệch mục lục

| Vị trí | Nhánh | Vấn đề | Nguồn đối chiếu | Xử lý |
|---|---|---|---|---|
| Đại Phẩm, Pathika | pali | Số hiệu bài đếm lại từ 1 trong mỗi phẩm (Đại Phẩm 1–10, Pathika 1–11). Tên bài kèm tiêu đề phụ của VRI (ví dụ "Mahāpadānasuttaṃ Pubbenivāsapaṭisaṃyuttakathā"). | https://suttacentral.net/dn14 (Mahāpadāna = DN 14), https://suttacentral.net/dn24 | Đổi thành 14–23 và 24–34. Tiêu đề phụ chuyển xuống thành dòng riêng. `DN_OFFSET` trong `web/src/editions.ts` bị xóa vì không còn cần. |
| URL pali cũ | pali | `/pali/dn/mahavagga/1…10` và `/pali/dn/pathikavagga/1…11` đổi số. | Cùng nguồn trên | Thêm 301 trong `web/public/_redirects` (cả `/note/pali/...`) sang số mới. |
| Cả ba nhánh | cả ba | Catalog xếp thư mục phẩm theo bảng chữ cái (mahavagga, pathikavagga, silakkhandhavagga). Site đã sắp lại bằng `CANON_GROUPS`. | — | Giữ nguyên. Script và test so sánh theo thứ tự canon. |
| Tên bài vn | vn | Bản HT. Thích Minh Châu dùng tên khác SuttaCentral: DN 8 "Kassapa-Sìhanàda" (SC: Mahāsīhanāda), DN 11 "Kevaddha" (SC: Kevaṭṭa), DN 24 "Pàtika", DN 25 và 26 "…Sìhanàda", DN 31 "Sigàlovàda". | https://suttacentral.net/dn8 , dn11 , dn31 | Giữ nguyên (tên bản dịch lưu hành). Ghi mức "info" trong script. |
| hreflang, canonical, tab bản đọc | cả ba | Đã kiểm 102 trang bài: không trang nào trỏ sang bài có số khác. | `audit-toc.mjs --dist dist` | Không cần sửa. |

Số chỗ lệch mục lục: 2 (số hiệu pali, URL pali cũ). Hai chỗ lệch thứ tự (xếp theo bảng chữ cái) và sáu khác tên ở vn là khác biệt có chủ ý, không sửa.

## Nội dung: pali (kinh/tam-tang-pali-goc/truong-bo-dighanikaya)

Đối chiếu cả 34 bài, từng từ, với tipitaka.org (VRI, s0101m–s0103m) và SuttaCentral (bản Mahāsaṅgīti, bilara-data). Số đoạn (paranum) khớp VRI ở 31/34 bài trước khi sửa (DN 20, 21: số kệ dính vào chữ; DN 30: tiêu đề phụ bị đánh số).

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| DN 1, 2 | `nijigīṃsitāro` | https://suttacentral.net/dn1 (nijigīsitāro), https://www.tipitaka.org/romn/cscd/s0101m.mul0.xml | Sửa thành `nijigīsitāro` (2 chỗ) |
| DN 2 | `appaṭikositvā` | SC dn2, VRI s0101m.mul1 | `appaṭikkositvā` |
| DN 5 | `catuhaṅgehi` | SC dn5, VRI s0101m.mul4 | `catūhaṅgehi` |
| DN 6 | `uekaṃ` (chữ thừa) | SC dn6, VRI s0101m.mul5 | `ekaṃ` |
| DN 10 | `sandeyya`, `purapuggalānaṃ` | SC dn10 (sanneyya, parapuggalānaṃ) | Sửa |
| DN 13 | `brahmasabyatāyāti` | SC dn13 | `brahmasahabyatāyāti` |
| DN 14 | `vijitāpī` | SC dn14, VRI s0102m.mul0 | `vijitāvī` |
| DN 16 | `tenupaṅkamissāmā`, `atāpī`, `osāritabbāni`, `Tena rokho pana`, `antaradhaṃāyissatī`, `ahaṃ pismi` | SC dn16, VRI s0102m.mul2 | Sửa: `tenupasaṅkamissāmā`, `ātāpī`, `osāretabbāni`, `Tena kho pana`, `antaradhāyissatī`, `ahampismi` |
| DN 20, 21 | Số kệ dính vào chữ (`335sattasahassā`…`342te`, `354upāsikā`, `370apariyositasaṅkappo`) | VRI s0102m.mul6, mul7 | Tách số kệ (10 chỗ) |
| DN 23 | `pahuto sukkhagūtho` | SC dn23 | `pahūto` |
| DN 26 | `cakkaratanaṃu`, `utarāsaṅgaṃ` | SC dn26 | `cakkaratanaṃ`, `uttarāsaṅgaṃ` |
| DN 33 | `ākiñcāññāyatanūpagā`, `uddhaccakukuccaṃ` | SC dn33 | `ākiñcaññā…`, `uddhaccakukkuccaṃ` |
| DN 34 | `uddhaccakukuccanīvaraṇaṃ`, `vīriyāramme` (2 chỗ) | SC dn34 | `…kukkucca…`, `vīriyārambhe` |
| DN 30 | 10 tiêu đề phụ tướng (ví dụ `Suppatiṭṭhitapādatālakkhaṇaṃ`) bị đánh số "(1)" như một đoạn, làm lệch số đoạn (54 so với 44 của VRI) | VRI s0103m.mul6 | Đưa về dòng tiêu đề thường |
| Tiêu đề 34 bài | Số bài theo phẩm | SC | Đổi sang 1–34 |

Giữ nguyên các chỗ khác biệt giữa VRI và SuttaCentral là dị bản hợp lệ: `tūṇhībhūtova`/`tuṇhībhūtova` (DN 5), `dhammānudhammappaṭippannaṃ` (DN 19), `assāsapassāssā` (DN 33, 34), `opayikatarāni` (DN 29), `savibhattaṃ`/`suvibhattaṃ` (DN 16). Các ghi chú dị bản `\[…(sī.)\]` của bản VRI giữ nguyên trong file.

## Nội dung: vn (bản HT. Thích Minh Châu)

Đối chiếu cả 34 bài, từng từ, với https://www.budsas.org/uni/u-kinh-truongbo/truong01.htm … truong34.htm. Bản trong repo có lỗi số hóa (dấu, chữ thừa, chữ sai), lỗi số đoạn và vài câu thiếu. Văn phong không đổi.

| Vị trí | Nhánh | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|---|
| DN 1 | vn | 4 lỗi chính tả số hóa, 10 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong01.htm | Đã sửa theo budsas (ví dụ: mị→mọi, và→là, tỉnh→tĩnh, xã→xả) |
| DN 2 | vn | 6 lỗi chính tả số hóa, 9 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong02.htm | Đã sửa theo budsas (ví dụ: hậu→hầu, lưởi→lưỡi, đả→đã, đả→đã) |
| DN 3 | vn | 2 lỗi chính tả số hóa, 2 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong03.htm | Đã sửa theo budsas (ví dụ: hãy→hay, hiên→hiện) |
| DN 4 | vn | 0 lỗi chính tả số hóa, 2 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong04.htm | Đã sửa theo budsas (ví dụ: ) |
| DN 5 | vn | 2 lỗi chính tả số hóa, 3 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong05.htm | Đã sửa theo budsas (ví dụ: dến→đến, vạt→vật) |
| DN 6 | vn | 0 lỗi chính tả số hóa, 2 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong06.htm | Đã sửa theo budsas (ví dụ: ) |
| DN 7 | vn | 0 lỗi chính tả số hóa, 1 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong07.htm | Đã sửa theo budsas (ví dụ: ) |
| DN 8 | vn | 2 lỗi chính tả số hóa, 6 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong08.htm | Đã sửa theo budsas (ví dụ: tỉnh→tĩnh, tỉnh→tĩnh) |
| DN 9 | vn | 4 lỗi chính tả số hóa, 5 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong09.htm | Đã sửa theo budsas (ví dụ: sự→sử, nữa→nửa, nha→như, Người→Ngươi) |
| DN 10 | vn | 1 lỗi chính tả số hóa, 7 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong10.htm | Đã sửa theo budsas (ví dụ: y→ly) |
| DN 11 | vn | 0 lỗi chính tả số hóa, 3 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong11.htm | Đã sửa theo budsas (ví dụ: ) |
| DN 12 | vn | 2 lỗi chính tả số hóa, 6 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong12.htm | Đã sửa theo budsas (ví dụ: nhỏ→nhổ, tỉnh→tĩnh) |
| DN 13 | vn | 0 lỗi chính tả số hóa, 4 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong13.htm | Đã sửa theo budsas (ví dụ: ) |
| DN 14 | vn | 12 lỗi chính tả số hóa, 9 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong14.htm | Đã sửa theo budsas (ví dụ: tĩnh→tỉnh, tĩnh→tỉnh, tương→tướng, co→có) |
| DN 15 | vn | 0 lỗi chính tả số hóa, 1 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong15.htm | Đã sửa theo budsas (ví dụ: ) |
| DN 16 | vn | 32 lỗi chính tả số hóa, 7 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong16.htm | Đã sửa theo budsas (ví dụ: khóc→cóc, tụ→tu, tụ→tu, rãi→rải) |
| DN 17 | vn | 20 lỗi chính tả số hóa, 2 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong17.htm | Đã sửa theo budsas (ví dụ: Ngày→Ngài, đáp→đẹp, di→đi, gia→ra) |
| DN 18 | vn | 13 lỗi chính tả số hóa, 1 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong18.htm | Đã sửa theo budsas (ví dụ: Nadikà→Nàdikà, thôm→thôn, Nãdikã→Nàdikà, trừ→từ) |
| DN 19 | vn | 14 lỗi chính tả số hóa, 1 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong19.htm | Đã sửa theo budsas (ví dụ: mạt→mặt, lời→loài, hiệu→hiểu, tan→tản) |
| DN 20 | vn | 1 lỗi chính tả số hóa, 1 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong20.htm | Đã sửa theo budsas (ví dụ: Sau→Sáu) |
| DN 21 | vn | 5 lỗi chính tả số hóa, 2 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong21.htm | Đã sửa theo budsas (ví dụ: chủa→chủ, túc→tục, tướng→tưởng, tướng→tưởng) |
| DN 22 | vn | 5 lỗi chính tả số hóa, 1 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong22.htm | Đã sửa theo budsas (ví dụ: quánn→quán, mồi→mồ, gi→gì, đứa→đưa) |
| DN 23 | vn | 26 lỗi chính tả số hóa, 1 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong23.htm | Đã sửa theo budsas (ví dụ: bầy→bấy, như→chư, cao→cạo, tphú→thú) |
| DN 24 | vn | 22 lỗi chính tả số hóa, 2 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong24.htm | Đã sửa theo budsas (ví dụ: chủ→của, đậu→đâu, hất→hết, Bhâggava→Bhaggava) |
| DN 25 | vn | 13 lỗi chính tả số hóa, 3 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong25.htm | Đã sửa theo budsas (ví dụ: để→đề, chỏ→chõ, chỏ→chõ, hành→hạnh) |
| DN 26 | vn | 6 lỗi chính tả số hóa, 1 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong26.htm | Đã sửa theo budsas (ví dụ: luận→luân, Tôn→Thiên, sau→sáu, Nhơ→Nhơn) |
| DN 27 | vn | 12 lỗi chính tả số hóa, 2 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong27.htm | Đã sửa theo budsas (ví dụ: gai→giai, trông→trong, đát→đất, thanh→thành) |
| DN 28 | vn | 7 lỗi chính tả số hóa, 1 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong28.htm | Đã sửa theo budsas (ví dụ: xuốn→xuống, Khì→Khi, và→vào, thượg→thượng) |
| DN 29 | vn | 10 lỗi chính tả số hóa, 1 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong29.htm | Đã sửa theo budsas (ví dụ: đệr→đệ, thuết→thuyết, nằn→năng, đắ→đắc) |
| DN 30 | vn | 7 lỗi chính tả số hóa, 3 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong30.htm | Đã sửa theo budsas (ví dụ: lỵ→ly, hoao→hoan, khôog→không, quyền→quyên) |
| DN 31 | vn | 1 lỗi chính tả số hóa, 2 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong31.htm | Đã sửa theo budsas (ví dụ: thị→vị) |
| DN 32 | vn | 3 lỗi chính tả số hóa, 2 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong32.htm | Đã sửa theo budsas (ví dụ: trí→trị, lặng→lặn, hốn→hỗn) |
| DN 33 | vn | 28 lỗi chính tả số hóa, 4 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong33.htm | Đã sửa theo budsas (ví dụ: và→là, sỡ→sở, ngực→ngự, ngực→ngự) |
| DN 34 | vn | 7 lỗi chính tả số hóa, 1 số đoạn | https://www.budsas.org/uni/u-kinh-truongbo/truong34.htm | Đã sửa theo budsas (ví dụ: hữa→hữu, bộ→bộc, khoe→kheo, Giời→Giới) |
Sửa tay thêm (nguồn: budsas như trên):

| Vị trí | Vấn đề | Xử lý |
|---|---|---|
| DN 5 | "mười sáu pháp" thiếu "tế" | `mười sáu tế pháp` |
| DN 11 | Thiếu câu hạng Tusità ở đoạn 73 | Thêm câu theo budsas |
| DN 16 | Thiếu "thể" (chưa có thể truyền bá); thiếu "quy y" trước "Tỷ-kheo Tăng"; "hương hương"; hai đoạn Đại giáo pháp thứ hai và ba chép sai ("và nếu chúng phù hợp… không phù hợp"); đoạn 21 ghi "21," không có số đoạn | Sửa theo budsas |
| DN 17 | "tám vạn ngàn nhũ ngưu" (2 chỗ thiếu "bốn"/"ngàn"); "của chúng"; "báu àl là" | Sửa |
| DN 18 | "tín đồ Nàdikà" thiếu "ở" | Sửa |
| DN 19, 21, 23, 24, 25, 32, 33, 34 | "sáu vị đế lỵ", "toàn yêm ly", "đống gai", thiếu "Pháp và", "chúng ta", "đình thần", "người người", "si thiện căn", "Thức là vô biên", "Chín tưởng" thiếu hai mục | Sửa |

Số đoạn: 108 số `#super[N]` sai hoặc thiếu đã sửa theo budsas (đoạn đầu mỗi bài đang mang số đoạn của tập chứ không phải 1). Sau khi sửa, số đoạn khớp budsas ở 33/34 bài. DN 34 còn lệch một đoạn đầu do nhãn "1" trong budsas; giữ nguyên.

Giữ nguyên: ký hiệu `Ð` (thay cho Đ) và dấu Pali kiểu `à` của bản số hóa gốc; "bàla môn"/"tỷ kheo" cách viết cũ của budsas. Ba đoạn công thức lặp trong DN 33, 34 (`padleft`) trình bày gọn bằng khối chữ nhỏ, không đổi.

## Nội dung: new (bản dịch AI)

Kiểm toàn bộ cấu trúc: số đoạn từng bài (liên tục, không trùng), câu cuối đoạn, trùng lặp đoạn, ký tự lạ, cú pháp Typst. Đối chiếu ngữ nghĩa 132 đoạn (đợt một 9,7%, thêm đợt hai 62 đoạn: tổng 194/1.360 = 14%; 3 đến 4 đoạn mỗi bài, đủ 34 bài, đủ ba phẩm) với Pali (VRI, SuttaCentral) và bản Anh của Bhikkhu Sujato (https://suttacentral.net/dn1/en/sujato …). Mô hình ngôn ngữ chọn 22 đoạn nghi ngờ, tôi đọc lại từng đoạn với Pali và Sujato.

Đợt tiếp theo kiểm lại DN 17 đoạn 1–5, 24; DN 20 đoạn 3, 5, 6, 8, 10–22 (theo số mới); và DN 30 đoạn 16 với Pali và Sujato. Các đoạn này có thể trùng mẫu cũ, chưa cộng vào tỷ lệ bao phủ; phần còn lại chưa được đối chiếu đầy đủ.

Đợt rà theo bài: đã đọc quét 33 đoạn DN 31 với bản Sujato, đối chiếu Pali tại các chỗ được sửa dưới đây. Công cụ `web/scripts/dump-dn-review.py` xuất các đoạn AI và các đoạn Pali/Sujato theo khoảng số do người đọc chọn; số đoạn của hai bản không được giả định là tương ứng. Chưa cộng 33 đoạn này vào tỷ lệ bao phủ cũ vì có thể trùng mẫu; các bài khác vẫn cần đối chiếu đầy đủ từng đoạn.

Đợt tiếp theo đọc quét 59 đoạn DN 6 (19), DN 7 (3) và DN 10 (37) với Sujato, kiểm Pali tại những chỗ được sửa. Những đoạn này có thể trùng các mẫu trước; chưa cộng vào tỷ lệ đối chiếu đầy đủ và vẫn cần soát từng câu các bài còn lại.

Đợt kế tiếp đọc thêm 125 đoạn: toàn bộ DN 4 (23), DN 8 (25), DN 5 đoạn 1–25; các đoạn 28, 29, 10, 2 của DN 3; 2, 68, 88 của DN 2; 1, 18, 19 của DN 6; 1–3 của DN 7; 7, 15, 30 của DN 10; 9, 35 của DN 13; 26–28 của DN 15; 9, 12 của DN 18; 25 của DN 19; 23–26 của DN 21; 1, 2, 6, 11, 15–17, 20–22 của DN 24; 9 của DN 25; 27 của DN 26; 1, 29–32 của DN 29; 11 của DN 30; 3, 9 của DN 32; 1–3, 6 của DN 33; 1 của DN 34. Cộng với 59 đoạn DN 6, 7, 10 trước đó (có trùng vài đoạn), 33 đoạn DN 31 và 194 đoạn mẫu ban đầu, khoảng 411/1.367 đoạn đã được đọc đối chiếu; còn khoảng 956 đoạn chưa đọc từng câu với Pali.

Đợt kế tiếp đọc toàn bộ 200 đoạn của DN 9 (38), DN 11 (20), DN 12 (17), DN 22 (34), DN 23 (36), DN 27 (30), DN 28 (23) với Pali và Sujato, thêm DN 1 đoạn 42 và DN 10 đoạn 3.

Đợt kế tiếp đọc toàn bộ 196 đoạn của DN 10 (37), DN 13 (42), DN 19 (38), DN 21 (26), DN 25 (31), DN 32 (21) và DN 2 đoạn 93 với Pali và Sujato. Sau đợt này còn khoảng 560/1.367 đoạn chưa đọc từng câu: DN 1 (phần còn lại), 2, 3, 5, 6, 7, 15, 16, 24, 26, 29, 30, 33, 34.

Đợt kế tiếp đọc toàn bộ 233 đoạn của DN 15 (36), DN 24 (48), DN 26 (31), DN 29 (34), DN 30 (44), thêm DN 15 đoạn 18 và DN 30 đoạn 16 đã có trong đợt trước, với Pali và Sujato. Sau đợt này còn khoảng 327/1.367 đoạn chưa đọc từng câu: DN 1 (phần còn lại), 2, 3, 5, 6, 7, 16, 33, 34.

Đợt kế tiếp đọc toàn bộ 532 đoạn còn lại của DN 1 (149), DN 2 (104), DN 3 (46), DN 5 (36), DN 6 (19), DN 7 (3), DN 16 (110), DN 33 (54), DN 34 (11) với Pali và Sujato; đọc thêm DN 4 đoạn 4 và 12 vì có cụm `lokāyatamahāpurisalakkhaṇesu`. Không còn bài nào chưa đọc toàn bộ đoạn.

| Vị trí | Vấn đề | Nguồn | Xử lý |
|---|---|---|---|
| DN 5 đoạn 5 | Thiếu cuộc du hành ở Magadha cùng khoảng năm trăm Tỷ-kheo | https://suttacentral.net/dn5/pli/ms , https://suttacentral.net/dn5/en/sujato | Bổ sung hai chi tiết theo Pali |
| DN 3 đoạn 43 | "vào ngày mai" (Pali `ajjatanāya`: hôm nay) | https://suttacentral.net/dn3/en/sujato ("today’s meal") | `vào hôm nay` |
| DN 3 đoạn 29 | "không đi theo cả bốn cửa ngõ" (nghĩa: còn thua kém cả bốn cửa ngõ); câu của Pokkharasāti gán cho Ambaṭṭha | Sujato DN 3 §2.5 | Sửa đoạn: ông và thầy còn thua kém bốn cửa ngõ, thầy ông (Pokkharasāti) đã nói câu đó |
| DN 2 đoạn 7 | Tên Nigaṇṭha Nāṭaputta chép lặp "Ni kiền tử (Nigaṇṭha) Ni-kiền-tử (Nāṭaputta)" | Pali `nigaṇṭho nāṭaputto` | Sửa gọn |
| DN 6, DN 7 | "đệ tử phái khổ hạnh mặc y bằng gỗ" cho `dārupattikantevāsī` (bát gỗ, không phải y gỗ) | Sujato "pupil of the wood-bowl ascetic" | Sửa ở DN 6 đoạn 18, DN 7 đoạn 1 |
| DN 18 đoạn 9 | Câu hỏi "Thật kỳ diệu thay…" gán cho Ānanda; Pali là lời Thế Tôn (nhân vật kể) | Pali dn18:10.11, Sujato | `[Ta hỏi:]` |
| DN 30 | 10 đoạn tiêu đề tướng bị đánh số riêng (54 đoạn thay vì 44) | VRI 44 đoạn | Bỏ số, đánh lại 1–44 |
| DN 14, 16 | Đoạn rút gọn công thức lặp (DN 14 đoạn 49–52, DN 16 đoạn 50–52) | docs/independent-translation-guide.md mục 4 | Giữ nguyên: đúng quy ước peyyāla |
| DN 17 đoạn 24 | Thêm ý “vất vả quá” không có trong Pali | https://suttacentral.net/dn17/pli/ms , https://suttacentral.net/dn17/en/sujato | Bỏ cụm diễn giải thêm |
| DN 17 đoạn 1 | Thiếu địa danh Upavattana; nhầm lễ cúng dường nhục thân thành cúng dường xá-lợi | https://suttacentral.net/dn17/pli/ms , https://suttacentral.net/dn17/en/sujato | Bổ sung địa danh, sửa đối tượng cúng dường |
| DN 17 đoạn 2, 4 | Tiếng vỗ tay bị gộp vào tiếng mời; bên vai được thêm cụ thể và các vua đối địch bị gọi là chư hầu trước khi thần phục | https://suttacentral.net/dn17/pli/ms , https://suttacentral.net/dn17/en/sujato | Tách tiếng vỗ tay, bỏ bên vai thêm vào và sửa danh xưng |
| DN 20 đoạn 1–22 | Năm đoạn gộp không khớp phân đoạn SuttaCentral và bản vn | https://suttacentral.net/dn20/pli/ms , https://suttacentral.net/dn20/en/sujato , https://www.budsas.org/uni/u-kinh-truongbo/truong20.htm | Tách thành 22 đoạn theo SuttaCentral và bản vn |
| DN 20 đoạn 3, 5, 6 | Động tác co duỗi bị đảo; thiếu địa thần trong kệ; “một ngàn không trăm bảy mươi” không đúng | https://suttacentral.net/dn20/pli/ms , https://suttacentral.net/dn20/en/sujato | Sửa động tác, bổ sung địa thần và sửa số lượng theo Sujato |
| DN 20 đoạn 10, 13 | Thiếu Māyā và Yasa; nhầm chức người đánh xe của Mātali thành tên riêng, gộp tên hai vua | https://suttacentral.net/dn20/pli/ms , https://suttacentral.net/dn20/en/sujato | Bổ sung và sửa danh xưng |
| DN 20 đoạn 3, 12–21 | Diễn giải thiếu chính xác: voi do bậc Có Mắt điều phục; A-tu-la sống trong biển; quân Bali gặp Rāhu; sáu lần thêm ý mỗi nhóm chia thành mười; một số chi tiết kệ khác | https://suttacentral.net/dn20/pli/ms , https://suttacentral.net/dn20/en/sujato | Sửa các chi tiết trên và lời kệ ở đoạn 19–21 theo nguồn |
| DN 30 đoạn 16 | Thêm gân xương, khớp chân và đầu gối thay cho thịt máu, da và phía trên bàn chân | https://suttacentral.net/dn30/pli/ms , https://suttacentral.net/dn30/en/sujato | Sửa theo Pali |
| DN 31 đoạn 12, 14, 20, 21, 24, 28 | Kệ nợ nần và ngủ ngày sai nghĩa; lặp câu; thiếu tài sản, việc gia đình; đại từ bí mật không rõ; sai vai trò quản lý người giúp việc | https://suttacentral.net/dn31/pli/ms , https://suttacentral.net/dn31/en/sujato | Sửa và bỏ câu lặp |
| DN 6 đoạn 1; DN 10 đoạn 7 | Lược mất phần mô tả Như Lai chứng ngộ thế giới; DN 10 còn thiếu ý đời tại gia khó sống Phạm hạnh viên mãn | https://suttacentral.net/dn6/pli/ms , https://suttacentral.net/dn6/en/sujato , https://suttacentral.net/dn10/pli/ms , https://suttacentral.net/dn10/en/sujato | Bổ sung theo Pali |
| DN 10 đoạn 15 | “Tưởng sáng suốt” làm mất ý tưởng về ánh sáng | https://suttacentral.net/dn10/pli/ms , https://suttacentral.net/dn10/en/sujato | Sửa thành “tưởng ánh sáng” |
| DN 6 đoạn 19; DN 7 đoạn 2–3 | Đảo nghĩa “thích đáng” thành “không nên” ở các mức thiền và trí trước khi lậu hoặc tận | https://suttacentral.net/dn6/pli/ms , https://suttacentral.net/dn6/en/sujato , https://suttacentral.net/dn7/pli/ms , https://suttacentral.net/dn7/en/sujato | Theo bản Pali SuttaCentral, khi lậu hoặc tận mới nói là không thích đáng; bản VRI ghi dị bản phủ định ở một số mức trước đó |
| DN 2 đoạn 68 | “Tưởng sáng suốt” cho `ālokasaññī` (tưởng ánh sáng) | dn2:68.3; Sujato “perceiving light” | Sửa thành “tưởng ánh sáng” |
| DN 2 đoạn 88; DN 10 đoạn 30 | “Lấy con rắn ra khỏi cái giỏ” cho `ahiṁ karaṇḍā uddhareyya` (rắn ra khỏi da lột) | dn2:86.7, dn10:2.24.7; Sujato “draw a snake out from its slough” | Sửa thành “khỏi vỏ lột” |
| DN 3 đoạn 2 | Lược mất phần Như Lai chứng ngộ thế giới và tuyên thuyết cho chư thiên, Ma vương, Phạm thiên, Sa-môn, Bà-la-môn, loài người | dn3:1.4.5, dn3:1.4.6; Sujato | Bổ sung theo Pali |
| DN 4 đoạn 1, 4; DN 5 đoạn 1; DN 12 đoạn 1; DN 3 đoạn 2 | “Như đất phong của Phạm thiên” cho `brahmadeyyaṁ` (đất vua ban cho Bà-la-môn) | dn3:1.2.1, dn4:1.3, dn5:1.4, dn12:1.3; Sujato “royal park endowed to a brahmin” | Sửa thành “trọn quyền, là tài sản của một Bà-la-môn” |
| DN 5 đoạn 10 | Thiếu “cả chôn dưới đất lẫn cất trên cao” cho `bhūmigatañca vehāsaṭṭhañca` | dn5:7.8; Sujato “stored above and below ground” | Bổ sung theo Pali |
| DN 5 đoạn 23, 25 | “Bơ, dầu” thiếu bơ đặc (`sappitelanavanīta`: bơ lỏng, dầu, bơ đặc) | dn5:18.5, dn5:20.9; Sujato “ghee, oil, butter” | Sửa thành “bơ lỏng, dầu, bơ đặc” |
| DN 13 đoạn 35 | “Rơi vào tuyệt vọng” cho `visāraṁ pāpuṇanti`; “vượt qua an toàn” cho `sukkhataraṁ ... taranti` | dn13:36.2; Sujato “undergo drowning, imagining they are crossing to the dry shore” | Sửa thành “bị chết đuối ... vượt qua tới bờ khô” |
| DN 13 đoạn 9 | Khoảng trắng sau gạch nối trong tên Vāmadeva, Yamataggi | dn13:13.1 | Sửa thành “Bà-ma-đề-bà”, “Gia-bà-đề-bà” |
| DN 25 đoạn 9 | “Dùng tay liếm sạch chén bát” cho `hatthāpalekhano` | dn25:8.4; Sujato “lick their hands” | Sửa thành “dùng tay liếm tay cho sạch” |
| DN 26 đoạn 27 | “Ham muốn, không ăn” cho `icchā, anasanaṁ` | dn26:23.5; Sujato “greed, starvation” | Sửa thành “tham lam, đói kém” |
| DN 29 đoạn 1; DN 33 đoạn 6 | Tên Ni-kiền-tử chép lặp | dn29:1.3, dn33:1.6.4; Sujato “Jain ascetic of the Ñātika clan” | Gộp thành “Ni-kiền-tử Nāṭaputta (Nigaṇṭha Nāṭaputta)” |
| DN 29 đoạn 29–32 | Đảo nghĩa `neva attanā samasamaṁ samanupassāmi kuto bhiyyo` thành “không tự thấy mình bằng họ, càng không nói là hơn họ” | dn29:35.11, 36.25, 38.11, 39.17; Sujato “I don’t see any such expositions that are equal to my own, still less superior” | Sửa cả bốn chỗ thành “không thấy có ai sánh bằng Ta, huống chi hơn Ta; trái lại...” |
| DN 30 đoạn 11 | `khandhe ussado` dịch thành “phần cổ (vai)” | dn30:1.13.5; Sujato “his chest” | Sửa thành “phần ngực” |
| DN 32 đoạn 9 | Tên Dạ-xoa `Dīgha` bị dịch sai thành “Trường Bộ (Dīgha)” | dn32:10.18; Sujato “Dīgha” | Sửa thành “Dīgha” |
| Nhiều bài | Khoảng trắng sau gạch nối trong tên phiên âm (Ly- xa, Mạt- la, Tỳ-xá- bà, Câu-xá- bà-đề, Diệm-mâu- na, Tô-vĩ- la, Câu- ly-nhã, Bà-ma -đề-bà, Gia-bà -đề-bà, Thường- già); thiếu phẩy trong “Vô Thượng Sĩ Điều Ngự Trượng Phu”; “Khứ-- nậu-bà-đế”; “hỏi:” đầu đoạn DN 5 | Pali/Sujato tên gốc | Sửa chính tả và dấu câu |
| DN 9 đoạn 1–2 | “giảng đường tranh luận Tinduka, khu vườn một mái” biến tên cây thành tên giảng đường | https://suttacentral.net/dn9/pli/ms , https://suttacentral.net/dn9/en/sujato (“single-halled monastery ... hedged by pale-moon ebony trees”) | Sửa thành khu vườn một mái có giảng đường dưới gốc cây tinduka |
| DN 9 đoạn 12–14 | “tưởng của ông sẽ là một, và bản ngã của ông sẽ là khác” dễ hiểu sai là tưởng chỉ có một | `dn9:15.2`, `dn9:16.2`, `dn9:17.2` (`aññā va saññā bhavissati añño atta`) | Sửa thành “tưởng sẽ là một đàng, bản ngã sẽ là một đàng khác” |
| DN 9 đoạn 15 | Câu hỏi về tà kiến “thế giới thường hằng” bị đổi thành câu hỏi có/không; “không trả lời” thay cho `abyākata` | `dn9:26.1`–`dn9:39.3`; Sujato “not declared” | Nêu nguyên văn tà kiến và dùng “không tuyên bố” |
| DN 1 đoạn 42; DN 11 đoạn 13–14 | `abhibhu anabhibhuto` dịch “đấng toàn năng” | `dn1:2.5.2`, `dn11:67.3`, `dn11:68.5`; Sujato “the Vanquisher, the Unvanquished” | Sửa thành “đấng chiến thắng, đấng không bị ai chinh phục” |
| DN 10 đoạn 3; DN 11 đoạn 4 | `kāyena vasaṁ vatteti` dịch “thân có thể bay đến tận cõi Phạm thiên” | `dn10:2.19.8`, `dn11:5.9`; Sujato “wields influence with the body as far as the Brahma realm” | Sửa thành “vận dụng quyền năng đến tận cõi Phạm thiên” |
| DN 11 đoạn 2 | `na ... dhamsemi` dịch “không có ý ép buộc” | `dn11:2.2`; PTS `dhamsati` = thách thức, xúc phạm; Sujato “I am not teaching you the Dhamma” (dịch lệch) | Sửa thành “không có ý chống đối” |
| DN 11 đoạn 17 | `anudisaṁ` dịch “khắp các hướng” | `dn11:71.5`; Sujato “intermediate direction” | Sửa thành “cả các hướng trung gian” |
| DN 12 đoạn 2, 13–15 | `evaṁ sampadamidaṁ ... vadāmi` dịch “ta gọi đó là một hành vi tham lam xấu ác” (mất ý “kết quả”) | `dn12:2.4`, `dn12:16.13`, `dn12:17.9`, `dn12:18.11`; Sujato “That’s the consequence of such a wicked, greedy deed” | Sửa thành “ta nói đó là kết quả của một hành vi tham lam xấu ác như vậy” |
| DN 12 đoạn 16 | `osakkantiyā vā ussakkeyya` dịch ngược thành “người đang xa lánh lại cứ đến gần” | `dn12:16.12`; Sujato “makes advances on a woman though she pulls away” | Sửa thành “người đang lùi lại cứ tiến tới” |
| DN 12 đoạn 17 | `niddāyitabbaṁ` dịch “chăm sóc” | `dn12:17.9`; Sujato “weed someone else’s field” | Sửa thành “làm cỏ ruộng” |
| DN 22 đoạn 24 | “bức rức” (lỗi chính tả) cho `upāyāsa` | `dn22:24.1`; Sujato “distress” | Sửa thành “bức rứt” |
| DN 23 đoạn 3 | “làm cho ... ngu dại, thiếu hiểu biết tin theo” biến `bāle abyatte` (định ngữ cho người nghe) thành kết quả việc làm | `dn23:2.10`; Sujato “those foolish and incompetent brahmins and householders” | Sửa thành mệnh đề giải thích “— những kẻ ngu dại, thiếu hiểu biết —” |
| DN 23 đoạn 24, 26, 28, 30 | `tirorājāno` dịch “các vua chư hầu”; `kopa/makkha/palāsa` dịch “lòng tự ái/khoe khoang/bảo thủ” | `dn23:22.2`, `22.7`, `24.2`, `24.6`, `26.2`, `26.7`, `28.2`, `28.7`; Sujato “foreign kings”, “anger, contempt, and spite” | Sửa thành “các vua lân bang”; “sân giận, khinh miệt, ganh tỵ” |
| DN 23 đoạn 25 | `sannaddhakalāpaṁ` dịch “mặc áo giáp” | `dn23:23.13`; Sujato “armored with a quiver” | Sửa thành “đeo ống tên” |
| DN 23 đoạn 28 | `yāva agganakhā` dịch “đến cả các ngón chân” | `dn23:25.10`, `25.12`; Sujato “down to his fingernails” | Sửa thành “cho đến tận đầu móng tay” |
| DN 23 đoạn 29 | `ekantikena jināsi ... pajohissāmi` dịch “chắc chắn bạn sẽ thắng ... làm lễ cầu khấn” | `dn23:27.6`; Sujato “you’ve won it all! ... I will roll them” | Sửa thành “chắc chắn bạn thắng ... gieo thử” |
| DN 23 đoạn 31 | `sāṇa/sāṇasutta/sāṇi`, `khoma` bị gộp và bỏ sót gai lanh | `dn23:29.7`–`29.34`; Sujato “sunn hemp / thread / cloth”, “flax / linen thread / linen cloth” | Thêm “sợi lanh, chỉ lanh, vải lanh” (khoma/khomasutta/khomadussa) |
| DN 23 đoạn 33 | `ajelakā` dịch “dê” (mất cừu) | `dn23:30.4`, `30.20`; Sujato “goats and sheep” | Sửa thành “dê và cừu” |
| DN 23 đoạn 34 | `kaṇājakaṁ bilaṅgadutiyaṁ` dịch “cơm gạo xấu với nước chấm chua”; `guḷavālakāni` dịch “viền bằng vải vụn” | `dn23:32.2`, `32.16`; Sujato “sour gruel with false black pepper”, “rough clothes with knotted fringes” | Sửa thành “cháo chua loãng với hạt tiêu đen dại”, “vải thô có tua buộc nút” |
| DN 23 đoạn 35–36 | `serīsakaṁ vimānaṁ` (cung điện bằng gỗ sirisa) bị biến thành tên riêng Serissaka | `dn23:32.22`, `33.1`, `33.12`, `33.15`, `34.3`; Sujato “palace of sirisa wood” | Sửa thành “cung điện trống trải làm bằng gỗ sirisa” |
| DN 27 đoạn 1–2 | “ngoài trời trống” thừa nghĩa cho `abbhokāse` | `dn27:1.4`, `2.1`; Sujato “in the open air” | Bỏ “trống” |
| DN 27 đoạn 10, 13–14 | “bơ đặc hay sữa đông hảo hạng” cho `sappi ... navanīta` (bơ lỏng/bơ đặc) | `dn27:11.6`, `14.3`, `14.14`; Sujato “ghee or butter” | Sửa thành “bơ lỏng hay bơ đặc hảo hạng” |
| DN 27 đoạn 13–14 | “giống như một loại nấm”, “loại cây kalambukā” | `dn27:14.2` (`ahicchattako`: nấm lá), `dn27:14.13` (`kalambukā`: trái cây); Sujato “mushroom”, “fruit of the kadam tree” | Sửa thành “nấm lá”, “trái cây kalambukā” |
| DN 27 đoạn 15–17 | `apadānaṁ` dịch “dấu hiệu bị gặt hái”; `methunaṁ dhammaṁ paṭiseviṁsu` dịch “hành sự giao hợp” | `dn27:16.4`, `16.10`, `17.2`; Sujato “leaving no trace”, “had sex” | Sửa thành “dấu vết gặt hái”, “làm việc giao hợp” |
| DN 28 đoạn 9 | “vượt qua da, thịt, máu của thân ấy, quan sát đến tận xương” làm nhập hai bước quán; tầng thứ tư thêm “đã đoạn tận, không còn tái sinh” thay vì `appatiṭṭhita` | `dn28:7.6`–`7.19`; Sujato “examine a person’s bones with skin, flesh, and blood”, “not established in either this world or the next” | Sửa thành “vượt qua da, thịt, máu của thân ấy, vị ấy quan sát đến tận xương”; “không còn chỗ đứng ở đời này cũng không còn chỗ đứng ở đời sau” |
| DN 2 đoạn 93; DN 10 đoạn 33 | `sauttara`/`anuttara` dịch “tâm còn tâm khác cao hơn hay không còn” | `dn2:94.4`, `dn10:2.28.13`–`14`; Sujato “not supreme”/“supreme”; bản DN 22 dịch “pháp cao hơn” | Sửa thành “tâm còn pháp cao hơn hay không còn pháp cao hơn” |
| DN 10 đoạn 34 | Simile `puriso sakamhā gāmā ...` bị rút còn “nhớ lại mình đã làm gì ở mỗi nơi” | `dn10:2.31.1`; Sujato “stood like this, sat like that, spoke like this” | Sửa thành “tại đó mình đã đứng thế nào, ngồi thế nào, nói thế nào, im lặng thế nào” |
| DN 13 đoạn 3–5, 8, 10–11, 14, 16, 19, 23–25, 27 | `niyyāti takkarassa brahmasahabyatāya` dịch “dẫn đến giải thoát” (nghĩa là dẫn đến cộng trú Phạm thiên, không phải giải thoát) | `dn13:4.2`, `5.2`, `10.2`, `10.4`, `11.1`–`6`, `14.9`, `24.6`; Sujato “delivers one who applies it to the company of Divinity” | Bỏ “dẫn đến giải thoát”; sửa câu hỏi lặp thành “đều đưa tới” |
| DN 13 đoạn 13–14 | `anuparivattanti` dịch “đi vòng quanh đảnh lễ” | `dn13:16.2`, `17.2`; Sujato “following their course … with cupped palms” | Sửa thành “chắp tay cung kính, đi vòng theo” |
| DN 13 đoạn 28 | `anduyā ... gāḷhabandhanaṁ` dịch “sợi dây bền chắc” | `dn13:26.3`; Sujato “strong chain” | Sửa thành “sợi dây xích bền chắc” |
| DN 13 đoạn 33–34, 40–41 | `vasavattī/avasavattī` (Phạm thiên có quyền chi phối) dịch “tự tại” | `dn13:31.10`–`11`, `32.10`–`11`, `35.4`, `36.1`; Sujato “wield power” | Sửa thành “có quyền chi phối / không có quyền chi phối” |
| DN 13 đoạn 35 | `āsīditvā` dịch “khi bước xuống” | `dn13:36.2`; Sujato “having dived in” | Sửa thành “khi lội xuống nước” |
| DN 19 đoạn 2 | `deve purakkhatvā` dịch “nhường chỗ cho chư thiên” | `dn19:2.3`–`2.6`; Sujato “in front of his gods” | Sửa thành “ngồi trước mặt chư thiên” |
| DN 21 đoạn 22 | `ekantaajjhosānā` dịch “mục đích tối hậu”; lặp cụm “cùng một chủ trương” trong câu trả lời | `dn21:2.6.2`, `2.6.8`, `2.6.9`; Sujato “desire, and attachment” | Sửa thành “cùng một ước muốn, cùng một khuynh hướng”; bỏ cụm lặp |
| DN 21 đoạn 10 | “con của chúng con” cho `amhākaṁ puttattaṁ` | `dn21:1.11.7`; Sujato “she became one of my sons”; Minh Châu “sanh ra làm con của chúng con” | Giữ nguyên |
| DN 21 đoạn 25 | `disvāna ... vītabhayo` và kệ Sakka bị thêm “người bạn của ánh mặt trời” cho `ādiccabandhu`; `itthittaṁ virājetvā purisattaṁ bhāvetvā` dịch “tâm tính nữ nhân/nam nhân” | `dn21:2.8.20`, `2.11.?` (`ādiccabandhunaṁ` = Kinsman of the Sun); `dn21:1.11.6`; Sujato “Losing her attachment to femininity, she developed masculinity” | Sửa “bậc thân quyến của mặt trời” và “tính nữ/tính nam” |
| DN 25 đoạn 5, 27 | `suññāgārahatā ... paññā` dịch “chỉ quen với nhà trống” (hiểu sai: nhập định trong nhà trống làm mất trí tuệ) | `dn25:5.3`, `20.6`; Sujato “Staying in empty huts has destroyed the ascetic Gotama’s wisdom” | Sửa thành “Sống trong nhà trống đã làm hư trí tuệ của Sa-môn Gotama” |
| DN 32 đoạn 7, 17 | `Navanavutiyo ambaraambaravatiyo` bị gộp thành “chín mươi chín ngàn thành (Ambara-ambaravatī)” | `dn32:7.38`–`7.39`; Sujato “Navanavutiya, Ambara-ambaravatiya, and the royal capital named Āḷakamandā” | Sửa thành “thành Navanavutiyā, thành Ambara-ambaravatī” |
| DN 15 đoạn 18 | “cùng hội tụ tại một điểm là thọ” cho `dvayena vedanāya ekasamosaraṇā` (cùng gặp nhau ở hai mặt của thọ) | `dn15:18.6`; Sujato “meet at the two aspects of feeling” | Sửa thành “cùng gặp nhau ở hai mặt của thọ” |
| DN 15 đoạn 32 | `tad akallaṁ` dịch “điều đó không đúng” thành phán đoán về quan điểm; `tad abhiññāvimuttaṁ ... na jānāti na passati` bị đổi thành “không biết, không thấy” | `dn15:32.5`–`32.11`; Sujato “it wouldn’t be appropriate to say … holds the following views”, “holds the view: ‘There is no such thing as knowing and seeing’” | Sửa thành “không thích hợp để nói rằng … đó là quan điểm của vị ấy” và “không biết, không thấy” là quan điểm của vị ấy |
| DN 24 đoạn 3–5 | `ko santo kaṁ paccācikkhasi` dịch “ông là ai mà từ bỏ ai” (hỏi đối tượng bị từ bỏ, không phải người) | `dn24:1.3.15`, `1.4.12`, `1.5.12`; Sujato “who are you and what do you disavow?” | Sửa thành “ông là ai mà từ bỏ cái gì?” |
| DN 24 đoạn 8 | `ekadvīhikāya sattarattindivāni gaṇesi` dịch “đếm từng ngày một hoặc hai ngày một suốt bảy ngày đêm” | `dn24:1.8.8`; Sujato “counted up the days until the seventh day” | Sửa thành “đếm từng ngày cho đến ngày thứ bảy” |
| DN 24 đoạn 11, 13 | `odanakummāsaṁ` dịch “cơm và bánh” (cháo đậu, không phải bánh) | `dn24:1.11.4`, `1.13.17`, `1.13.18`; Sujato “rice and porridge” | Sửa thành “cơm và cháo” |
| DN 24 đoạn 28–29 | `sugatāpadānesu jīvamāno` dịch “sống nhờ di sản của các vị Thiện Thệ” | `dn24:2.7.3`, `2.8.7`, `2.9.9`, `2.10.9`; Sujato “living off the leavings of the Holy One” | Sửa thành “sống nhờ đồ thừa của các vị Thiện Thệ” |
| DN 24 đoạn 30 | `aññaṁ anucaṅkamanaṁ, attānaṁ vighāse samekkhiya, yāva attānaṁ na passati` dịch “đi lang thang một mình, tự nhìn lại thân mình giữa đám tàn thực; chưa từng thấy rõ chính mình” | `dn24:2.9.3`–`2.9.6`; Sujato “Following in the steps of another, seeing himself grown fat on scraps, until he doesn’t even see himself” | Sửa thành “đi theo bước chân người khác, tự thấy mình béo lên nhờ đồ thừa; cho đến khi không còn thấy chính mình” |
| DN 24 đoạn 44 | `aññamaññaṁ upanijjhāyanti` dịch “nhìn nhau quá lâu với lòng ganh tị” (thêm “ganh tị”) | `dn24:2.19.9`, `2.19.14`, `2.19.16`; Sujato “gazing at each other” | Sửa thành “nhìn chằm chằm nhau quá lâu” |
| DN 26 đoạn 24 | `kudrūsaka` dịch “hạt kê dại” (kê trồng, không phải kê dại) | `dn26:19.5`; Sujato “finger millet” | Sửa thành “một loại hạt kê” |
| DN 26 đoạn 26 | `ñātikkhayaṁ pattā` dịch “lâm vào cảnh diệt vong người thân kéo dài như vậy” | `dn26:21.12`; Sujato “suffered such an extensive loss of our relatives” | Sửa thành “gánh chịu sự mất mát người thân nghiêm trọng đến như vậy” |
| DN 26 đoạn 27 | `avīci maññe phuṭo` dịch “đông đúc như địa ngục Vô gián hay A-tỳ (Avīci)” (Avīci ở đây nghĩa “không có kẽ hở”) | `dn26:23.7`; Sujato “so full of humans you’d think they were squashed together” | Sửa thành “đông đúc đến mức như bị ép chặt vào nhau” |
| DN 29 đoạn 19 | `hirikopīnapaṭicchādanatthaṁ` dịch “che thân cho có sự khiêm tốn” | `dn29:22.6`; Sujato “covering up the private parts” | Sửa thành “che thân kín đáo” |
| DN 30 đoạn 3, 23 | “che kín kín đáo” lặp từ; “hai tay, hai chân, hai vai và phần cổ” | `dn30:1.2.15`–`1.2.16`, `1.31.6`; Sujato “private parts are sheathed”, “seven places: hands, feet, shoulders, and chest” | Sửa “che kín đáo”; “phần ngực” |
| DN 30 đoạn 18 | “nếu không xuất gia.” cụt ý cho `yaṁ gihissapi tadatthajotakaṁ` | `dn30:1.15.10`; Sujato “as a householder, that’s what that means” | Sửa thành “đó là ý nghĩa của tướng này đối với người tại gia” |
| DN 30 đoạn 36 | “có được da mịn màng đẹp đẽ” thêm ý không có trong kệ; “tự nhận giữ lời chân thật” cho `saccappaṭiñño` | `dn30:2.18.2`–`2.18.9`; Sujato “true to his promise”, “A tuft so very white” | Bỏ “da mịn màng đẹp đẽ”; sửa “giữ đúng lời hứa của mình” |
| DN 30 đoạn 44 | “như hàm chim thước (loài chim có răng đều tăm tắp)” cho `susukkadāṭho` (răng trắng sáng đều) | `dn30:2.28.5`, `2.31.13`; Sujato “teeth are even and perfectly white” | Sửa thành “răng đều đặn, trong sạch, trắng sáng, đẹp đẽ” |
| DN 1 đoạn 10; DN 2 đoạn 45 | Thiếu `vaḷavā` (ngựa cái) trong danh sách vật không nhận | `dn1:1.10.14`, `dn2:45`; Sujato “elephants, cows, horses, and mares” | Bổ sung “ngựa cái” |
| DN 1 đoạn 14, 49; DN 2 đoạn 49 | `yathāvajjaṁ` dịch “nhại điệu bộ người khuyết tật” | `dn1:1.14.2`; Sujato “imitating musical instruments” | Sửa thành “bắt chước tiếng nhạc cụ” |
| DN 1 đoạn 17, 52; DN 9 đoạn 3 | `lokakkhāyikaṁ samuddakkhāyikaṁ itibhavābhavakathaṁ` tách sai thành “chuyện bàn suông… nguồn gốc thế giới… có không vẩn vơ” | `dn1:1.17.2`; Sujato “tales of land and sea; talk about being reborn in this or that place” | Sửa thành “chuyện về thế gian và biển cả, chuyện về đời này đời khác” |
| DN 1 đoạn 22, 57 | `kaṇṇikālakkhaṇaṁ` dịch “tướng hoa tai” | `dn1:1.22.2`; Sujato “rabbits” | Sửa thành “tướng thỏ” |
| DN 1 đoạn 25, 60; DN 3 đoạn 3; DN 4 đoạn 4, 12; DN 5 đoạn 19 | `lokāyata`/`lokāyatamahāpurisalakkhaṇa` dịch “duy vật thế tục”/“khoa duy vật luận” | `dn1:1.25.2`, `dn3:1.3.1`, `dn4:5.10`, `13.6`, `dn5:6.10`; Sujato “cosmology” | Sửa thành “khoa học thế gian” |
| DN 1 đoạn 47–48 | `upanijjhāyanti` thêm “với lòng đố kỵ” | `dn1:2.10.2`, `2.12.2`; Sujato “spend too much time gazing at each other” | Sửa thành “nhìn chằm chằm nhau quá lâu” / “không nhìn chằm chằm nhau quá lâu” |
| DN 2 đoạn 10 | “cho mỗi phu nhân cưỡi một trong năm trăm thớt voi cái” (Pali: mỗi thớt một người nữ) | `dn2:10.1`; Sujato “had women mounted on each of the five hundred female elephants” | Sửa thành “cho mỗi thớt voi cái trong năm trăm thớt ấy một người phụ nữ cưỡi” |
| DN 2 đoạn 14 | `ugga rājaputta pakkhandino mahānāgā sūrā cammayodhino` gộp và dịch “như voi lớn” | `dn2:14.2`; Sujato “warrior-chiefs, princes, chargers, great warriors, heroes, leather-clad soldiers” | Tách lại thành “các thủ lĩnh chiến binh, vương tử, người xung phong, đại chiến binh, anh hùng, lính mặc giáp da” |
| DN 2 đoạn 17–32 | `labuja` (trái mít) dịch “trái mít” (breadfruit) | `dn2:18.2`, `21.2`, `24.2`, `27.2`, `30.2`, `33.2`; Sujato “breadfruit” | Sửa cả sáu chỗ thành “trái sa kê” |
| DN 2 đoạn 28–29 | `cātuyāmasaṁvara` dịch “bốn loại cấm giới” | `dn2:29.2`–`30.3`; Sujato “fourfold constraint” | Sửa thành “bốn sự chế ngự” |
| DN 3 đoạn 29 | `attanā āpāyikopi aparipūramāno` dịch “chưa đạt được dù chỉ phần nhỏ nhất” | `dn3:2.5.4`; Sujato “he himself has not even fulfilled one of the quittings” | Sửa thành “chưa làm trọn dù chỉ một trong bốn cửa ngõ sa đọa ấy”; “xúc phạm” → “gây lỗi” (`aparaddhaṁ`) |
| DN 3 đoạn 33 | Thiếu chi tiết nữ trang, bờm ngựa, rào chắn và gươm dài | `dn3:2.10.5`, `2.10.8`, `2.10.11`; Sujato “girls wearing thongs that show off their curves”, “plaited manes”, “barriers”, “men with long swords” | Bổ sung theo Pali |
| DN 3 đoạn 38 | Lời mắng Ambaṭṭha bị hiểu thành “Ta tưởng con thông minh” và “xúc phạm Tôn giả Gotama” | `dn3:2.15.2`–`2.15.4`; Sujato “our bloody fake scholar… ought to be reborn in a place of loss”, “repeatedly attacked” | Sửa lại lời mắng theo Pali |
| DN 5 đoạn 16 | `akiccakārī assa` dịch “việc làm không đúng” | `dn5:11.3`; Sujato “he would not be doing his duty” | Sửa thành “không làm tròn phận sự của mình” |
| DN 5 đoạn 17, 25 | `cattāro anumatipakkhā` dịch “bốn sự chấp thuận”; `gahapatinecayikā` dịch “phú thương” | `dn5:12.9`, `19.1`, `20.4`; Sujato “four consenting factions”, “well-off householders” | Sửa thành “bốn nhóm người đồng thuận”; “gia chủ khá giả” |
| DN 5 đoạn 21 | `paṭiggāhakesu vippaṭisāraṁ` gán hối tiếc cho người nhận | `dn5:16.1`, `16.16`; Sujato “dispelled the king’s regret regarding the recipients” | Sửa thành “xua tan mọi hối tiếc nơi vua Mahāvijita về những người đến nhận lễ vật” |
| DN 5 đoạn 27 | `daṇḍappahārāpi galaggahāpi` dịch “roi vọt, trói cổ” | `dn5:23.4`, `23.8`; Sujato “beatings and throttlings” | Sửa thành “cảnh đánh đập, cảnh bóp cổ” |
| DN 16 đoạn 31 | Đổi chủ thể vụ va chạm xe: Ambapālī va chạm các công tử Licchavī | `dn16:2.16.1`–`2.16.3`; Sujato “Ambapālī the courtesan collided with those Licchavi youths” | Sửa lại câu, bỏ “tránh né” |
| DN 16 đoạn 39 | `abhindī kavacamivattasambhavaṁ` dịch “phá vỡ vỏ bọc của hữu, như áo giáp tự sinh” | `dn16:3.10.7`; Sujato “shattered self-creation like a suit of armor” | Sửa thành “phá vỡ sự tự tạo của bản thân, như phá vỡ một chiếc áo giáp” |
| DN 16 đoạn 43–44 | `ajjhattaṁ arūpasaññī` dịch “có tưởng về vô sắc bên trong” | `dn16:3.27.1`, `3.28.1`, `3.29.1`–`3.32.1`, `3.33.5`; Sujato “Not perceiving form internally” | Sửa thành “không có tưởng về sắc bên trong” (4 chỗ) |
| DN 16 đoạn 48–49 | `dveva te vācā tathāgato paṭikkhipeyya` dịch “có thể sẽ từ chối” | `dn16:3.40.8`, `3.41.8`; Sujato “I would have turned you down twice” | Bỏ “có thể” |
| DN 16 đoạn 53 | `jīvitahetu puna paccāvamissatīti netaṁ ṭhānaṁ vijjati` dịch “sẽ không vì mạng sống mà rút lại” | `dn16:3.48.7`; Sujato “It’s not possible… to take back the life force” | Sửa thành “không thể vì mạng sống mà rút lại lời ấy” |
| DN 16 đoạn 71 | `pathavīsaññiniyo` dịch “tâm còn tưởng chấp vào cõi đất” | `dn16:5.6.2`, `5.6.4`; Sujato “who are aware of the earth” | Sửa thành “còn tưởng đến đất” |
| DN 16 đoạn 81, 96 | `mallasunisa … mallapajapatiyo` dịch “dâu rể” | `dn16:6.16.1`, `6.18.5`; Sujato “daughters-in-law, and wives” | Sửa thành “con dâu và vợ” |
| DN 16 đoạn 90 | `balappatto` dịch “đầy đủ mười lực” | `dn16:6.11.7`; Sujato “attained to power” | Sửa thành “đã đạt đến sức mạnh” |
| DN 16 đoạn 97, 105 | `dussayugasatānaṁ` dịch “năm trăm xấp vải” | `dn16:6.23.6`; Sujato “five hundred pairs of garments” | Sửa thành “năm trăm đôi y phục” |
| DN 16 đoạn 101 | `Ājīvaka` dịch “tu sĩ lõa thể” | `dn16:6.20.1`; Sujato “Ājīvaka ascetic” | Sửa thành “tu sĩ phái Ajivaka” |
| DN 16 đoạn 105 | `lasikā` dịch “các khớp nối” | `dn16:6.23.1`; Sujato “synovial fluid” | Sửa thành “dịch khớp” |
| DN 33 đoạn 9 | `ṭhānakusalatā`, `ajjavañca lajjavañca`, `saṁvego ca saṁvejanīyesu ṭhānesu` dịch sai | `dn33:1.9.15`, `1.9.16`, `1.9.33`; Sujato “skill in what is possible”, “Integrity and scrupulousness”, “Inspiration… when inspired by inspiring places” | Sửa thành “khéo biết điều có thể”, “ngay thẳng và biết hổ thẹn”, “sự cảm động trước những điều đáng cảm động” |
| DN 33 đoạn 15; DN 34 đoạn 5 | `pariye ñāṇaṁ` dịch “trí biết rõ tâm người khác”/“trí phân định rõ ràng” | `dn33:1.11.103`, `dn34:1.5.35`; Sujato “knowledge of encompassing” | Sửa thành “trí bao quát” |
| DN 33 đoạn 23 | Đảo thứ tự `asaṅkhāraparinibbāyī` và `sasaṅkhāraparinibbāyī` | `dn33:2.1.75`; Sujato “without extra effort”, “with extra effort” | Sửa thứ tự: “không cần nhiều cố gắng” rồi “nhờ có sự tinh cần” |
| DN 33 đoạn 24 | `cetokhilā` dịch “năm chướng ngại của tâm”; `khilajāto` dịch “hoang vu” | `dn33:2.1.76`, `2.1.83`; Sujato “hard-heartedness”, “closed off” | Sửa thành “năm sự chai cứng của tâm”, “chai cứng” |
| DN 33 đoạn 31; DN 34 đoạn 6 | `metta cetovimutti` dịch “tâm giải thoát từ tâm” (nghĩa sai) | `dn33:2.1.102`–`2.1.115`, `dn34:1.6.42`–`1.6.65`; Sujato “heart’s release by love” | Sửa thành “tâm giải thoát bằng từ tâm” và tương tự cho bi, hỷ, xả; bỏ “có tuệ khéo giải thoát” → “được khéo giải thoát bằng tuệ” |
| DN 33 đoạn 35; DN 34 đoạn 8 | `asaddhammā`/`saddhammā` dịch “phi diệu pháp”/“diệu pháp”, “phi chánh”/“chánh pháp” | `dn33:2.3.10`, `dn34:1.8.32`, `1.8.36`; Sujato “bad qualities”, “good qualities” | Sửa thành “bảy pháp bất thiện” / “bảy pháp thiện” |
| DN 33 đoạn 41 | `asajja dānaṁ deti` dịch “bị xúc phạm (miễn cưỡng)” | `dn33:2.3.34`; Sujato “after insulting the recipient” | Sửa thành “sau khi phi báng người nhận” |
| DN 33 đoạn 45; DN 34 đoạn 10 | `taṁ kutettha labbhā` dịch “nào có được gì”/“làm sao tránh được” | `dn33:3.2.15`–`3.2.23`, `dn34:2.2.48`–`2.2.56`; Sujato “what can I possibly do?” | Sửa thành “biết làm gì với việc ấy” |
| DN 33 đoạn 47; DN 34 đoạn 9 | `milakkha` dịch “mọi rợ” (trái quy ước dự án) | `dn33:3.2.33`, `dn34:2.1.143`; docs/independent-translation-guide.md “milakkha là tiếng ngoài” | Sửa thành “người ngoại quốc không hiểu biết” |
| DN 33 đoạn 50 | `abhidhamme abhivinaye` dịch “Thắng Pháp, Thắng Luật” | `dn33:2.3.20`; Sujato “full of joy in the teaching and training” | Sửa thành “trong Pháp và Luật” |
| DN 33 đoạn 53 | `suvimuttapañño` dịch “có tuệ khéo giải thoát” | `dn33:3.3.51`, `3.3.81`–`3.3.85`; Sujato “well freed by wisdom” | Sửa thành “được khéo giải thoát bằng tuệ” |
| DN 34 đoạn 6 | `sakkāya` dịch “tự thân (thân kiến)” | `dn34:1.6.62`–`1.6.66`; Sujato “substantial reality” | Sửa thành “cõi tự thân (sakkāya)” |
| DN 34 đoạn 8 | `paṭighānusayo` dịch “sân (đối nghịch)” | `dn34:1.8.29`; Sujato “aversion” | Sửa thành “sân hận” |
| DN 34 đoạn 8 | `niddasavatthūni` dịch “không trì trệ” lệch với DN 33 | `dn34:1.8.48`; Sujato “qualifications for graduation” | Đổi thành “không còn thoái thất” cho khớp DN 33 đoạn 36 |
| DN 34 đoạn 9 | `umāpuppha` dịch “hoa gai” | `dn34:2.1.174`; Sujato “flax flower” | Sửa thành “hoa lanh” |
| DN 34 đoạn 10 | `pariḷāha` dịch “sự nhiệt tình” | `dn34:2.2.60`; Sujato “passions” | Sửa thành “sự nung nau” |
| DN 34 đoạn 11 | `samavayasaṭṭhesano` dịch “đều đặn mọi tìm cầu”; `suvimuttapañño` dịch “tuệ đã khéo giải thoát” | `dn34:2.3.66`, `2.3.87`–`2.3.105`; Sujato “totally given up searching”, “well freed by wisdom” | Sửa thành “hoàn toàn dứt bỏ mọi tìm cầu”; “đã được khéo giải thoát bằng tuệ” |
| DN 20 đoạn 5 | `silokamanukassāmi` dịch “ứng khẩu”; `sallīnā` dịch “quy tụ”; `anāvila` dịch “không vướng bận”; thêm “quán sát” cho `ātappamakaruṁ` | `dn20:5.1`, `5.5`, `5.8`, `5.15`; Sujato “paean of praise”, “like lonely lions”, “unclouded”, “grew keen”; Minh Châu “Bài kệ Ta sẽ giảng”, “Như sư tử, tuy nằm” | Sửa thành “đọc lên bài kệ tán thán”, “ẩn mình”, “không vẩn đục”, “tinh tấn nỗ lực” |
| DN 20 đoạn 7, 9, 13–18 | `jutimanto` dịch “uy đức” (nghĩa là rực sáng) | `dn20:7.3`, `9.7`, `13.9`, `14.13`, `15.11`, `16.11`, `17.11`, `18.9`; Sujato “brilliant” | Sửa thành “hào quang” |
| DN 20 đoạn 10 | `māyāvino` dịch “biến hóa” | `dn20:10.1`; Sujato “deceitful” | Sửa thành “gian dối” |
| DN 20 đoạn 11 | Thiếu `dijā` (nhị sanh) và tên `Citrā`; `sahasā` dịch “thường bắt”; thêm “Nhưng trước đó” | `dn20:11.9`–`11.14`; Sujato “twice-born birds with piercing vision”, “their name is ‘Rainbow Phoenix’”, “seize … by force”, “Buddha kept them safe”; Minh Châu “thiên điểu nhị sanh”, “Tên chúng là Citrà, Và tên Supannà” | Bổ sung “nhị sanh”, “Citrā”; sửa “cưỡng bắt”; bỏ “Nhưng trước đó” |
| DN 20 đoạn 13 | `kāyika` dịch thừa “thuộc thân chúng (kāyika)” | `dn20:13.5`; Sujato “gods of love and compassion” | Ghi “nhóm Từ (Mettā) và nhóm Bi (Karuṇā)” |
| DN 20 đoạn 15 | `umāpuppha` dịch “hoa Umā” | `dn20:15.4`; Sujato “flax flowers”; DN 34 đoạn 9 sửa cùng từ thành “hoa lanh” | Sửa thành “hoa lanh” |
| DN 20 đoạn 19 | `pavuṭṭhajātimakhilaṁ` và `oghataraṁ nāgaṁ` là đối cách số ít (bậc ấy), không phải nhiều vị; `oghataraṁ` bị hiểu là “đưa các vị ấy vượt qua”; `asita` dịch “bóng tối” | `dn20:19.5`–`19.8`; Sujato “the kindly ones”; Minh Châu “Chúng con thấy vị ấy, Như voi vượt bộc lưu, Như trăng thoát mây tối”; Pali `oghatara` = người đã vượt dòng lũ | Sửa thành “bậc đã dứt tái sinh, hiền lành, không còn lậu hoặc, đã vượt dòng nước lũ — bậc đại tượng đã vượt dòng nước lũ, sáng như vầng trăng thoát khỏi mây tối” |
| DN 20 đoạn 20 | `Upapanno jutimanto, bhismākāyo yasassiso` bị thêm “đầy đủ thần thông, uy đức” | `dn20:20.7`–`20.8`; Sujato “He has arisen, brilliant, his formidable body so glorious” | Sửa thành “sinh ra ở đó, có hào quang, thân hình phi thường, danh tiếng lẫy lừng” |
| DN 20 đoạn 21 | `kaṇhassa mandiyaṁ` dịch “sự khốn cùng” | `dn20:21.4`; Sujato “stupidity”; Minh Châu “ngu si” | Sửa thành “sự ngu dại” |

Các đoạn mô hình đánh dấu nhưng không phải lỗi sau khi đọc lại: DN 1 đoạn 57, 92; DN 17 đoạn 24; DN 24 đoạn 20; DN 26 đoạn 17; DN 19 đoạn 22, 24; DN 16 đoạn 51, 52; DN 24 đoạn 33 (`kāmabhogīn`); DN 29 đoạn 29–32 (đã sửa trước, nay đọc lại xác nhận); DN 30 đoạn 10–15, 20, 22, 25–30, 33–35, 37–43 (kệ tóm tắt, đối chiếu Pali khớp). Riêng DN 3 đoạn 38 đợt này đọc lại với Pali thấy lời mắng bị hiểu sai nên đã sửa (xem bảng trên).

## Còn nghi vấn, cần người xem

- Đợt mẫu thứ hai (62 đoạn khác, tổng 194 đoạn, 14%): 6 đoạn bị đánh dấu. Sau khi đọc lại, DN 5 đoạn 5 bỏ cụm "ở Magadha" và "cùng năm trăm Tỷ-kheo" so với Pali (đã bổ sung). Các đoạn DN 4 đoạn 9, DN 10 đoạn 7, DN 12 đoạn 8, DN 26 đoạn 18, DN 32 đoạn 14 là rút gọn công thức hoặc kệ dịch ý, không sai nghĩa.

- Đã đối chiếu toàn văn DN 20 đoạn 5–22 (bản kệ diễn giải) với Pali, Sujato và Minh Châu ngày 2026-12-22; các chỗ sửa ở đoạn 5, 7, 9–11, 13–21 ghi trong bảng trên. Không còn đoạn DN 20 nào để ngỏ. DN 17 đoạn 24 và DN 30 đoạn 16 đã sửa các chi tiết nêu trên.
- DN 21 đoạn 10: `amhākaṁ puttattaṁ ajjhupagatā` (`dn21:1.11.7`; Sujato “she became one of my sons”; Minh Châu “sanh ra làm con của chúng con”) là “con của chúng con”; giữ nguyên, không sửa.
- DN 34 (vn): Pali `dn34:1.1.1`–`1.1.2` và Sujato gộp cả “Evaṁ me sutaṁ” với “ekaṁ samayaṁ” vào đoạn 1.1; bản Minh Châu/budsas để “Như vầy tôi nghe.” ngoài số đoạn rồi mới đánh “1.”, và đánh lại “1.” ở đầu Tụng Phẩm II (Tám pháp; Chín pháp, Mười pháp không có số). Vn trong repo giữ đúng theo Minh Châu/budsas nên không đổi; bản AI theo SuttaCentral có 11 đoạn 1–11. Ghi nhận khác biệt này, không sửa.
- Đã đọc toàn bộ đoạn còn lại của DN 1, 2, 3, 5, 6, 7, 16, 33, 34 và các đoạn DN 4 có `lokāyatamahāpurisalakkhaṇa`; toàn bộ 34 bài đã được đối chiếu đoạn. Vẫn nên để người đọc Pali kiểm lại các chỗ đã sửa.
- DN 19, DN 33, DN 34 đã được đọc toàn bộ đoạn trong các đợt sau; vẫn cần người đọc Pali kiểm lại các chỗ đã sửa.
- Sau khi build, `web/lastmod.json` không đổi; không cần tạo lại.
- Kiểm lại ngày 2026-12-22: không sửa vn; chỉ sửa bản AI DN 20.
- vn: DN 34 giữ nhãn “1.” của budsas ở đầu Tụng Phẩm II; quyết định và nguồn ở mục trên.
- Sau khi push cần build và deploy lại (không làm trong lượt này). URL pali cũ đã có 301.
