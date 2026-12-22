# Đối chiếu Tiểu Bộ

Nguồn danh mục: [SuttaCentral Bilara, nhánh published](https://github.com/suttacentral/bilara-data/tree/published/root/pli/ms/sutta/kn), commit `8105c9fa86e604e7aa7399fc3b2453faceac9686`. Bản Pāli và bản dịch độc lập hiện cùng có 500 mục ở chín bộ; công cụ `web/scripts/audit-toc.mjs` báo không còn lệch tên/cấu trúc sau khi nhận diện các dị bản dưới đây. Sự khớp mục lục không chứng minh nội dung dịch đúng.


## Tổng hợp mục lục và nội dung

Số trong bảng là số mục được công cụ nhận diện, theo thứ tự bản độc lập/Pāli trước → sau. Đơn vị Pháp Cú là phẩm, không phải từng kệ.

| Bộ | Trước | Sau |
| --- | ---: | ---: |
| Tiểu Tụng | 9/5 | 9/9 |
| Pháp Cú | 26/26 | 26/26 |
| Phật Tự Thuyết | 80/80 | 80/80 |
| Phật Thuyết Như Vậy | 111/111 | 112/112 |
| Kinh Tập | 71/54 | 73/73 |
| Thiên Cung | 119/7 | 85/85 |
| Ngạ Quỷ | 51/4 | 51/51 |
| Phật Sử | 29/29 | 29/29 |
| Sở Hạnh Tạng | 35/3 | 35/35 |
| Tổng | 531/319 | 500/500 |

Báo cáo máy ban đầu có 1.404 mục cảnh báo, sau còn 2 cảnh báo thiếu liên kết (Phật Sử và Sở Hạnh Tạng không có bản sưu tầm trong tuyển tập); các cảnh báo không phải 1.404 lỗi độc lập vì một nguyên nhân có thể tạo nhiều cảnh báo. Sai lệch mục lục về số mục/tên/cấu trúc còn 0 sau khi tính các dị bản có nguồn nêu bên dưới.

Trong 84 mẫu, 41 mẫu có ít nhất một chỗ nội dung đã sửa (ít nhất 41 chỗ; nhiều mẫu có nhiều chỗ), 43 mẫu khớp ở phần được đọc, không còn mẫu nghi vấn; đây là số mẫu, không phải số lỗi độc lập. Ngoài ra có 35 dòng sửa chính tả Pāli được liệt kê trong bảng riêng, một số dòng ghi cùng một lỗi ở nhiều nơi. Các mẫu từng nghi vấn đã được đối chiếu Pali, Sujato, Minh Châu/Trần Phương Lan và chú giải nơi cần; các dị biệt của bản sưu tầm được ghi lại và giữ nguyên nguồn; xem từng mục trong bảng kết quả.

Hai nhan đề Itivuttaka 35–36 `Paṭhamanakuhana` và `Dutiyanakuhana` là tên trong [VRI, Itivuttaka](https://github.com/sarbanandabhikkhu/tipitaka-xml/blob/main/cscd/s0504m.mul1.xml); SuttaCentral dùng `Paṭhamajananakuhana` và `Dutiyajananakuhana`. Cariyāpiṭaka 16 được VRI gọi là [`Rururājacariyā`](https://github.com/sarbanandabhikkhu/tipitaka-xml/blob/main/cscd/s0512m.mul1.xml), SuttaCentral gọi `Rurumigarājacariya`. Pháp Cú được so theo tên phẩm (heading trước tên tích), thay vì nhầm tên tích đầu phẩm với tên phẩm.

Tuyển tập tiếng Việt lưu tại `kinh/kinh-tieng-viet-suu-tam/kinh-tieu-bo-tuyen-tap-7-phan.typ` gồm bản dịch và lời giải Trần Phương Lan cho Chuyện Thiên Cung và Chuyện Ngạ Quỷ, dẫn nguồn [Budsas, tập 2](https://budsas.net/uni/u-kinh-tieubo2/tb2-00.htm). Công đoạn dựng đánh dấu các chuyện để liên kết: cả 85 chuyện Thiên Cung có liên kết (11–17 đã bổ sung), 25–26 dùng chung một đoạn nên có 84 mục; 51/51 chuyện Ngạ Quỷ có liên kết. Tập tuyển này không có Phật Sử và Sở Hạnh Tạng. Các mục chưa có nguồn không được bổ sung bản dịch.

Bảy chuyện Thiên Cung 11–17 đã được đối chiếu và nhập từ [bản Trần Phương Lan, Phẩm I.b](https://budsas.net/uni/u-kinh-tieubo2/tb2-tc12.htm). [Bản tại Hương Sen](https://huongsentemple.com/index.php/vn/kinh-sach/kinh-nikaya/tieu-bo-kinh/4882-t-p-vi-thien-cung-s) và [bản PDF tập II](https://daitangkinh.truyenphatgiao.com/Resource/Dai-Tang-Kinh-Viet-Nam/thuvienhoasen/cac-sach-khac-pdf/tieubokinh-tapii.pdf) đã được ghi nhận là nguồn bổ sung; trang Budsas chứa đủ văn bản dùng để nhập. Chuyện 15 trong bản sưu tầm ghi quả Bất Lai ở cuối truyện, trong khi Pāli ghi quả Nhất Lai (`sakadāgāmiphale`); giữ nguyên bản sưu tầm và ghi khác biệt này.

Bản Trần Phương Lan trong tuyển tập chứa cả phần chú giải, nên thông báo ở thẻ Giải nghĩa được sửa thành chưa có bản giải nghĩa *riêng*, tránh nói sai rằng trang đọc chỉ chứa lời kinh. Nội dung trong tuyển tập được giữ nguyên.

`kn-samples.txt` là 84 mục được chọn ngẫu nhiên có hạt giống 20261221, ít nhất 10% các mục mỗi nhóm theo cây Pāli (mỗi phẩm Pháp Cú được lấy riêng). Lệnh `python3 scripts/audit-kn-samples.py /tmp/kn-pali /tmp/kn-audit/bilara-data /tmp/kn-audit/cscd` so chuỗi ba từ Pāli đã chuẩn hóa với văn bản SuttaCentral và, ở cột vri, toàn văn VRI của bộ tương ứng; tỷ lệ là phép rà soát tự động, không xác nhận nghĩa, không thay cho việc đọc từng bản, cũng không thay cho đối chiếu ngữ nghĩa với VRI, Minh Châu, Sujato hoặc Bodhi. Các tỷ lệ này không được tính là đối chiếu nội dung.

[kn-sample-index.md](kn-sample-index.md) ghi liên kết SuttaCentral và nguồn tiếng Anh đã xác định cho từng mẫu. Các tỷ lệ ở đây không đánh giá bản dịch. Đã đối chiếu phần mở đầu và nội dung chính của cả 84 mẫu; phạm vi này không phải kiểm từng câu của mọi bài dài.

[kn-sample-results.md](kn-sample-results.md) ghi kết quả đủ 84 mẫu, gồm 43 khớp và 41 đã sửa; không còn mẫu nghi vấn.

Đối chiếu đầy đủ mẫu **kp5, Kinh Điềm Lành**: bản độc lập có phần duyên khởi và đủ 12 bài kệ; thứ tự các ý từ gần người trí, phụng dưỡng cha mẹ, tránh điều ác đến tâm không dao động và kết quả an lành phù hợp [Minh Châu](https://phatphapungdung.com/phap-bao/kinh-tieu-bo-tap-1-kinh-tieu-tung-111818.html), [Pāli](https://github.com/suttacentral/bilara-data/blob/published/root/pli/ms/sutta/kn/kp/kp5_root-pli-ms.json) và [Sujato](https://github.com/suttacentral/bilara-data/blob/published/translation/en/sujato/sutta/kn/kp/kp5_translation-en-sujato.json). Ở kp5:10, bản độc lập ghi “dễ dạy bảo”, Sujato hiểu tương tự, trong khi Minh Châu ghi “lời hòa nhã”; đây là khác cách hiểu `sovacassatā`, giữ “dễ dạy bảo” vì sát Pali và Sujato. Các chú thích dị bản trong tệp Pāli ở kp5:3, 4 và 9 lần lượt ghi `pūjanīyānaṃ`, `atthasammāpaṇīdhī` và các dạng `dhammassāvaṇaṃ`/`dhammasavanaṃ`; bản dịch đang theo cách đọc chính, chưa có căn cứ đổi theo dị bản. Không phát hiện lỗi rõ ràng cần sửa trong mẫu này.

Nguồn thay thế đã được chấp thuận: [tập 1, Minh Châu](https://phatphapungdung.com/phap-bao/kinh-tieu-bo-thich-minh-chau-111811.html) cho năm bộ đầu; [tập 2, Trần Phương Lan](https://budsas.net/uni/u-kinh-tieubo2/tb2-00.htm) cho Thiên Cung và Ngạ Quỷ; [Phật Sử](https://budsas.net/uni/u-kinh-phatsu/00.htm) và [Hạnh Tạng](https://budsas.net/uni/u-kinh-hanhtang/htid00.htm), Indacanda, cho hai bộ cuối. [Sujato trên Bilara](https://github.com/suttacentral/bilara-data/tree/published/translation/en/sujato/sutta/kn) có dữ liệu cho Tiểu Tụng, Pháp Cú, Phật Tự Thuyết, Phật Thuyết Như Vậy, Kinh Tập và Sở Hạnh Tạng; [Gnānānanda, Thiên Cung](https://mahamevnawa.org/stories-of-heavenly-mansions-from-the-vimanavatthu/) là nguồn Anh thay thế cần được đối chiếu, không phải Sujato hay Bodhi. Việc đối chiếu từng mẫu và các dị biệt được ghi trong bảng kết quả; một số bài dài chỉ kiểm phần mở đầu và nội dung chính.

Đã kiểm lại nguồn tiếng Việt cho Phật Sử và Sở Hạnh Tạng ngày 2026-12-22. Bản đầy đủ tìm được là bản của Tỳ khưu Indacanda (Trương Đình Dũng): [Phật Sử, 29 mục](https://budsas.net/uni/u-kinh-phatsu/00.htm) (2005) và [Sở Hạnh Tạng, 35 hạnh](https://budsas.net/uni/u-kinh-hanhtang/htid00.htm) (2006). Bản in Pāḷi–Việt cùng nội dung có ở [tập 42, Phật Sử](https://www.tamtangpaliviet.net/VHoc/42/Bv_00.htm) và [tập 42, Hạnh Tạng](https://www.tamtangpaliviet.net/VHoc/42/Cp_00.htm). Bản Tỳ khưu Thiện Minh dịch Hạnh Tạng cũng đủ toàn văn tại [BuddhaSasana](https://budsas.org/uni/u-kinh-hanhtang/hanhtang00.htm); [Chánh Giác Tông](https://budsas.org/uni/u-chanh-giac-tong/chanh-giac-01.htm) của Hòa thượng Bửu Chơn chỉ là bản tóm lược, không dùng làm bản dịch đối chiếu. Không tìm thấy bản dịch Phật Sử hay Sở Hạnh Tạng của Thích Minh Châu hoặc Trần Phương Lan: Đại Tạng Kinh Việt Nam Tiểu Bộ Kinh tập I–X chỉ gồm mười bộ đầu (xem [danh mục BuddhaSasana](https://budsas.org/uni/index.htm)). Các bản Indacanda được lưu hành miễn phí trên mạng nhưng không có tuyên bố giấy phép mở; muốn nhập toàn văn vào tuyển tập thì cần xin phép dịch giả/nhà xuất bản và ghi công, nên hiện chỉ ghi liên kết nguồn, không nhập văn bản.

Các sửa chính tả Pāli đã nhận bàn giao được liệt kê cùng vị trí XML VRI trong [kn-pali-changes.md](kn-pali-changes.md); đã tra từ và văn cảnh xung quanh, đặc biệt cẩn trọng với các từ rất thông dụng.

Đối chiếu thêm Pv 2.11: Pāli [pv23:4–5](https://github.com/suttacentral/bilara-data/blob/published/root/pli/ms/sutta/kn/pv/pv23_root-pli-ms.json) phân biệt bảy trăm năm và bảy năm. Bản Trần Phương Lan và bản AI giữ sự phân biệt này; [bản tiếng Anh trên Sutta Friends](https://suttafriends.org/sutta/pv2-11/) ghi bảy trăm năm ở cả hai lời. Do đó không đổi bản Việt theo bản Anh ở câu này.

Ở [Vv 4.12, kệ 1](https://suttacentral.net/vv50/pli/ms), `hatthapāde ca viggayha` tả động tác tay chân lúc múa. Bản Trần Phương Lan diễn đạt là tứ chi uyển chuyển, [bản Anh đối chiếu](https://epitaka.org/en/book/Vv/12.-rajjum%C4%81l%C4%81vim%C4%81navatthu-1889) nói múa bằng tay chân; sửa bản AI từ “nắm tay nắm chân” thành “vung tay vung chân”.

Ở [Vv 3.8, kệ 1](https://suttacentral.net/vv36/pli/ms), `apiḷandhāva sobhasi` được Trần Phương Lan và [bản Anh](https://suttafriends.org/sutta/vv3-8/) hiểu là vẫn rực rỡ dù không đeo trang sức. Bản AI trước đó ghi “như đang đeo”; đã sửa lại theo nghĩa này.

Ở [Pv 2.5, kệ 2](https://suttacentral.net/pv17/pli/ms), người thanh niên đang nói về nỗi khổ của mình, không phải đã chết vì nỗi khổ ấy. Bản Trần Phương Lan ghi “muốn lìa trần”, [bản Anh](https://suttafriends.org/sutta/pv2-5/) cũng diễn đạt ý định; đổi “tôi bỏ mạng” trong bản AI thành “tôi muốn lìa đời”.

Cũng tại Pv 2.5, kệ 8, `ghatasittaṁva pāvakaṁ` là lửa được tưới bơ, không phải mật; đối chiếu bản Trần Phương Lan và [bản Anh](https://suttafriends.org/sutta/pv2-5/). Cùng công thức đó xuất hiện tại [Pv 1.8](https://suttacentral.net/pv8/pli/ms), [Pv 2.6](https://suttacentral.net/pv18/pli/ms), [Pv 2.13](https://suttacentral.net/pv25/pli/ms), và [Vv 7.9](https://suttacentral.net/vv83/pli/ms); đã sửa cả năm chỗ trong bản AI.

Tên [Pv 1.4](https://suttacentral.net/pv4/pli/ms), `Piṭṭhadhītalikā`, chỉ hình nhân bằng bột ([từ điển CPED](https://lucid24.org/tped/cped/)); bản Trần Phương Lan cũng đặt tên như vậy. Đã sửa tên bản AI vốn ghi “Chở Hủ Vàng”.

Tên [Pv 4.16](https://suttacentral.net/pv51/pli/ms) và chính kệ trong bài nói đến sáu mươi ngàn búa, không phải “Sáu Mươi Gian Trá”; đã sửa nhan đề bản AI. Với [Vv 2.3](https://suttacentral.net/vv20/pli/ms), `ācāma` là nước hoặc bọt cơm đang nấu ([PTS Pāli-English Dictionary](https://media.voog.com/0000/0037/7838/files/Pali-English%20Dictionary%20Free.pdf#page=237)), không phải nước súc miệng hay nước vo gạo. Đã sửa nhan đề và các lần dùng tương ứng trong bản AI thành “nước cơm”.

Đã chạy `task web`, sau đó `cd web && npm test`: tất cả kiểm thử thành công sau khi rebase, gồm kiểm thử liên kết từng chuyện hai bộ và năm kiểm thử DN được giữ lại. Chưa deploy.
