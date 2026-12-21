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

Các đoạn mô hình đánh dấu nhưng không phải lỗi sau khi đọc lại: DN 1 đoạn 57, 92; DN 3 đoạn 38; DN 17 đoạn 24; DN 24 đoạn 20; DN 26 đoạn 17; DN 19 đoạn 22, 24; DN 16 đoạn 51, 52.

## Còn nghi vấn, cần người xem

- Đợt mẫu thứ hai (62 đoạn khác, tổng 194 đoạn, 14%): 6 đoạn bị đánh dấu. Sau khi đọc lại, DN 5 đoạn 5 bỏ cụm "ở Magadha" và "cùng năm trăm Tỷ-kheo" so với Pali (đã bổ sung). Các đoạn DN 4 đoạn 9, DN 10 đoạn 7, DN 12 đoạn 8, DN 26 đoạn 18, DN 32 đoạn 14 là rút gọn công thức hoặc kệ dịch ý, không sai nghĩa.

- DN 20 đoạn 5 và các đoạn kệ diễn giải tự do khác vẫn cần đối chiếu toàn văn. DN 17 đoạn 24 và DN 30 đoạn 16 đã sửa các chi tiết nêu trên.
- DN 19 và DN 33 và DN 34: tôi chỉ đối chiếu 3 đến 4 đoạn mỗi bài với Pali. 90% đoạn của bản AI chưa đọc từng câu với Pali. Cần người đọc Pali kiểm nếu muốn độ tin cậy cao.
- vn: DN 34 còn một đoạn đầu lệch nhãn "1" của budsas; giữ nguyên.
- Sau khi push cần build và deploy lại (không làm trong lượt này). URL pali cũ đã có 301.
