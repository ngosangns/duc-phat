# ns-buddha — Thư viện Kinh điển Nam Tông (Pāli)

Kho kinh điển Theravāda dạng Typst: bản Việt đã lưu hành, nguyên bản Pāli, và bản dịch Việt độc lập từ Pāli gốc. Chỉ tuyển những bản **do chính Đức Phật giảng**, hoặc được Đức Phật **trực tiếp xác chứng**. Không gồm Luận tạng, chú giải, Bổn Sanh, Trưởng Lão Tăng/Ni Kệ, và các tác phẩm do đệ tử đời sau biên soạn.

## Lưu ý về bản dịch AI

**Toàn bộ bản dịch độc lập trong thư mục `kinh/ban-dich-doc-lap-tu-pali-goc/` (nhánh `new` trên web) do AI dịch từ nguyên bản Pāli.** Đây không phải bản dịch của tăng sĩ hay học giả đã thẩm định.

Người duy trì kho **không chịu trách nhiệm** nếu bản dịch sai, lệch nghĩa, thiếu sót, hoặc không phù hợp để trích dẫn học thuật, ấn tống, hay hành trì. Đọc để tham khảo; khi cần độ tin cậy, hãy đối chiếu nguyên tác Pāli (thư mục `kinh/tam-tang-pali-goc/`) hoặc các bản dịch đã xuất bản (thư mục `kinh/kinh-tieng-viet-suu-tam/`).

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
|---|---|
| `kinh/kinh-tieng-viet-suu-tam/` | Bản Việt đã xuất bản (HT. Thích Minh Châu và các dịch giả khác), chuẩn hóa sang Typst; 6 tập `.typ` và `muc-luc.typ` |
| `kinh/tam-tang-pali-goc/` | Nguyên bản Pāli (ấn bản Chaṭṭha Saṅgāyana) |
| `kinh/ban-dich-doc-lap-tu-pali-goc/` | Bản Việt dịch thẳng từ Pāli, độc lập với các bản đã lưu hành — **do AI dịch** |
| `docs/` | Quy ước dịch, hướng dẫn agent, ghi chú lỗi chuyển Typst và lệch mục lục |
| `scripts/` | Trích/gộp bản dịch, bảng tên, xuất dữ liệu web, kiểm tra và audit |
| `web/` | Site đọc SolidJS/Vite, prerender SEO, kiểm thử và báo cáo audit |
| `Taskfile.yml` | Các task build, dev, web và deploy |
| `bots/`, `formal/` | Bot kiểm tra chạy tay; property test và mô hình TLA+ |
| `wrangler.toml` | Cấu hình Cloudflare Pages cho project `gn-duc-phat` (tên project Cloudflare giữ nguyên sau khi repo đổi tên thành `ns-buddha`) |
| `.agents/skills/` | Skill biên tập tiếng Việt và phiên âm Pāli cho agent |

`web/` gồm `src/` (giao diện SolidJS), `public/` (`_redirects`, `_headers`; dữ liệu sinh ra ở `public/data/`), `scripts/` (`prerender.mjs`, `audit-toc.mjs`, `dump-dn-review.py`), `prerender/`, `test/`, `e2e/`, `audit/`, `lastmod.json` và `package.json`. Script xuất dữ liệu web là `scripts/build-web.py` ở thư mục gốc.

## Các bộ kinh và bản dịch

Phạm vi: Trường Bộ, Trung Bộ, Tương Ưng Bộ, Tăng Chi Bộ, Tiểu Bộ (tuyển), Luật tạng (tuyển, không gồm Tập Yếu).

| Nhóm | Mã | Nội dung |
|---|---|---|
| Trường Bộ (Dīgha Nikāya) | `dn` | 34 kinh, 3 phẩm: Sīlakkhandhavagga, Mahāvagga, Pāthikavagga |
| Trung Bộ (Majjhima Nikāya) | `mn` | 152 kinh, 3 paṇṇāsa, 15 phẩm |
| Tương Ưng Bộ (Saṃyutta Nikāya) | `sn` | 56 saṃyutta, 5 vagga |
| Tăng Chi Bộ (Aṅguttara Nikāya) | `an` | 11 nipāta |
| Tiểu Bộ (Khuddaka Nikāya) | `kn` | 9 bộ: Tiểu Tụng, Pháp Cú, Phật Tự Thuyết, Phật Thuyết Như Vậy, Kinh Tập, Thiên Cung, Ngạ Quỷ, Phật Sử, Sở Hạnh Tạng |
| Luật Tạng (Vinaya Piṭaka) | `vinaya` | 4 tập: Pārājikapāḷi, Pācittiyapāḷi, Mahāvagga, Cūḷavagga (không có Parivāra) |

Ba bản đọc và trang ghi chú trên web:

| Mã / URL | Nhãn trên web | Nguồn trong kho |
|---|---|---|
| `new` — `/new/…` | Bản dịch AI | `kinh/ban-dich-doc-lap-tu-pali-goc/` |
| `vn` — `/vn/…` | Bản dịch sưu tầm | `kinh/kinh-tieng-viet-suu-tam/` |
| `pali` — `/pali/…` | Tiếng Pali gốc | `kinh/tam-tang-pali-goc/` |
| `note` — `/note/…` | Giải nghĩa | Chưa có nội dung riêng; trang chỗ trống |

- `new` là bản dịch độc lập do AI dịch từ Pāli gốc.
- `vn` là bản dịch sưu tầm đã xuất bản; bản Tiểu Bộ là tuyển tập 7 phần.
- `pali` là nguyên bản Pāli Chaṭṭha Saṅgāyana, dùng để đối chiếu.
- `note` hiện trả trang chỗ trống "Thư viện chưa có bản giải nghĩa riêng cho bài này." cho đường dẫn hợp lệ, kèm `noindex`; đường dẫn sai trả 404.

## Đọc trên web

- https://phat.gnas.dev
- https://gn-duc-phat.pages.dev

Kệ sách chỉ hiển thị nhánh `new`. Trang đọc có tab chuyển bản đọc (`Bản dịch AI`, `Bản dịch sưu tầm`, `Tiếng Pali gốc`, `Giải nghĩa`) khi có bản song song; mỗi bản có đường dẫn riêng (`/new/…`, `/vn/…`, `/pali/…`, `/note/…`). Địa chỉ hash cũ (`#/…`) được mở thành đường dẫn thường; `/vn`, `/pali`, `/new`, `/note` (đường dẫn gốc) chuyển 301 về `/`.

Build sinh HTML prerender cho từng route (title, description, canonical, hreflang `pi`↔`vi` cho `pali`/`new`), sitemap có `lastmod`, `robots.txt`, `404.html` và worker cho `/note/*`. Chi tiết site: [`web/README.md`](web/README.md).

### Bình luận

Mỗi trang kinh có phần bình luận, chỉ tải khi người đọc cuộn tới. Bình luận hiện sau khi được duyệt và được lưu trên dịch vụ chung `comments.gnas.dev` (mã cấu hình, duyệt và triển khai nằm ở repo `infra`, thư mục `comments/`). Trang quyền riêng tư: `web/public/quyen-rieng-tu.html`. Muốn trỏ bản build vào server local thì đặt `VITE_COMMENTS_ORIGIN`.

## Đọc trên máy

Cần [Typst](https://typst.app/) ≥ 0.15, [Task](https://taskfile.dev/), Node 20+ và npm (cho site), Python 3 (cho `task web:data`). `task dev` cần `fswatch`; deploy cần Wrangler trên PATH.

```bash
task web:install  # npm install trong web/ (khi package-lock.json đổi)
task web:data     # compile .typ thành HTML fragments + catalog.json trong web/public/data
task web:dev      # site đọc local: http://localhost:5173, tự build data nếu thiếu
task web          # build production vào web/dist (tsc, vite, prerender)
task web:preview  # chạy thử web/dist
task web:deploy   # build rồi deploy Cloudflare Pages project gn-duc-phat
task build        # biên mọi file .typ thành PDF cạnh file nguồn
task dev          # biên rồi theo dõi, biên lại khi sửa .typ
task web:clean    # xóa web/dist và web/public/data
task clean        # xóa mọi PDF đã sinh
```

Chỉ build một phần dữ liệu web: `task web:data -- --only new/dn`. Lần đầu `task web:dev` sẽ compile Typst sang HTML (vài chục giây).

Kiểm thử sau khi build (`task web` tạo `web/public/data` và `web/dist`):

```bash
cd web && npm test             # SEO, mục lục, liên kết, review nội dung
cd web && npm run test:e2e     # focus/tab/sidebar bằng Chrome thật; cần Google Chrome
```

`task web:deploy` chạy `task web` rồi `wrangler pages deploy web/dist --project-name gn-duc-phat --branch main --commit-dirty=true`; cần Wrangler và quyền deploy project `gn-duc-phat` (ví dụ token qua `CLOUDFLARE_API_TOKEN`).

## Kiểm tra, UAT và bot

```bash
task gate        # toàn bộ: build, test, e2e, property test, TLA+, UAT local có ghi hình
task formal      # property test + mô hình TLA+
task uat         # UAT trên bản build local
task uat:prod    # UAT trên https://phat.gnas.dev
task bot -- --role prod-watch   # một vai bot; thêm --dry-run để xem lệnh
task bot -- --report            # bảng tổng hợp các lần chạy
```

Bot nằm ngay trong repo (`bots/run-bot.mjs`), chạy tay, không có lịch tự động. Các vai:

| Vai | Bước |
| --- | --- |
| `content` | dựng data, build, kiểm toàn vẹn file nội dung |
| `formal` | dựng data, property test, TLA+ |
| `uat` | dựng data, build, UAT local |
| `prod-watch` | UAT trên production |
| `gate` | tất cả, trừ production |

Kết quả ghi ngoài repo ở `~/ns-buddha-uat/results/` (đổi bằng `UAT_RESULTS_DIR`): `meta.json`, `summary.json`, `summary.md`, `run.log`. Chi tiết: [`web/uat/README.md`](web/uat/README.md), [`formal/README.md`](formal/README.md).

## Bản dịch độc lập

Quy ước văn phong, số đoạn, cách xử lý peyyāla và lỗi Typst nằm ở [`docs/independent-translation-guide.md`](docs/independent-translation-guide.md). Số đoạn `#super[N]` bám theo bản Pāli nguồn, đếm lại từ đầu trong từng kinh. Hướng dẫn riêng cho agent: [`docs/an-agent-instructions.md`](docs/an-agent-instructions.md), [`docs/kn-agent-instructions.md`](docs/kn-agent-instructions.md), [`docs/vinaya-agent-instructions.md`](docs/vinaya-agent-instructions.md).

Pipeline dùng `.parts` trong thư mục đích và gói nguồn `.build/` (gitignored):

- `scripts/extract-pali-suttas.py` (Trường Bộ, Trung Bộ), `scripts/extract-sn-suttas.py`, `scripts/extract-an-suttas.py`, `scripts/extract-kn-suttas.py`, `scripts/extract-vinaya-suttas.py` tách gói nguồn từ `.typ` Pāli.
- `scripts/assemble-dn-translation.py`, `scripts/assemble-mn-translation.py`, `scripts/assemble-sn-translation.py`, `scripts/assemble-an-translation.py`, `scripts/assemble-kn-translation.py`, `scripts/assemble-vinaya-translation.py` ghép `.parts` thành `.typ` hoàn chỉnh.
- `scripts/check-sn-parts.py`, `scripts/check-kn-parts.py` rà `.part` theo gói nguồn; bảng tên nằm ở `scripts/*-titles.tsv` và `scripts/name-map*.tsv`; `scripts/annotate-names.py` thêm chú thích tên `Việt (Pali)`.

## Rà soát và đối chiếu (audit)

Báo cáo và dữ liệu tham chiếu nằm ở `web/audit/`:

- `canon-dn.json`, `canon-mn.json`, `canon-an.json`, `canon-kn.json`, `sn-canon.json`: mục lục tham chiếu SuttaCentral (nguồn ghi trong từng file; AN/KN sinh bằng `scripts/gen-an-canon.py`, `scripts/gen-kn-canon.py`; SN lấy từ API menu SuttaCentral).
- `dn.md`, `mn.md`, `sn.md`, `an.md`, `an-inventory.md`, `kn.md`, `kn-sample-index.md`, `kn-sample-results.md`, `kn-pali-changes.md`: kết quả rà soát theo bộ, gồm vị trí lệch, nguồn đối chiếu và cách xử lý.

Nguồn đối chiếu chính: SuttaCentral (Pāli Mahāsaṅgīti, bản Sujato, bản Minh Châu), VRI/tipitaka.org (Chaṭṭha Saṅgāyana) và `bilara-data`; nguồn khác (Trần Phương Lan/Budsas, Sutta Friends…) được ghi kèm trong báo cáo. Báo cáo có thể còn phần chưa rà hết; khớp mục lục không chứng minh nội dung khớp.

Công cụ `web/scripts/audit-toc.mjs` so mục lục giữa `pali`, `vn`, `new` và với mục lục SuttaCentral, kiểm tra canonical/hreflang/tab trên HTML prerender khi có `--dist`. Chạy từ `web/` sau `task web`:

```bash
node scripts/audit-toc.mjs dn --dist dist
node scripts/audit-toc.mjs mn --dist dist
node scripts/audit-toc.mjs sn --json
node scripts/audit-toc.mjs an --data dist/data --dist dist --json /tmp/audit-an.json
node scripts/audit-toc.mjs kn --data dist/data --json /tmp/audit-kn.json
```

`scripts/audit-an-sweep.py` và `scripts/audit-kn-samples.py` là công cụ đối chiếu bổ sung, cần checkout `bilara-data`/VRI bên ngoài. `web/test/` có các test tự động cho SEO, mục lục, liên kết và các chỉnh sửa nội dung đã rà soát; chạy bằng `cd web && npm test`.

## Cách đóng góp

- Sửa trực tiếp file nguồn `.typ` trong `kinh/`; không sửa tay `web/public/data/`, `web/dist/` hay PDF (đều sinh và gitignored). `web/lastmod.json` do `npm run build` tự cập nhật khi nội dung trang đổi.
- Với bản dịch độc lập, theo `docs/independent-translation-guide.md` và hướng dẫn riêng của từng bộ; giữ đúng số đoạn `#super[N]` theo gói nguồn.
- Với sửa Pāli hoặc bản sưu tầm, ghi nguồn đối chiếu và cập nhật báo cáo `web/audit/` nếu thay đổi thuộc phạm vi rà soát.
- Chạy kiểm tra trước khi gửi:

  ```bash
  task build
  task web
  cd web && npm test
  # tùy chọn, cần Google Chrome:
  cd web && npm run test:e2e
  ```

  `task build` biên thử toàn bộ `.typ`; `task web` sinh catalog và site; `npm test` kiểm tra SEO, mục lục, liên kết và các review hiện có. Nếu đổi đường dẫn, thêm chuyển hướng 301 vào `web/public/_redirects` và kiểm tra lại test.
- Gửi thay đổi qua issue hoặc pull request trên GitHub (`ngosangns/ns-buddha`), kèm vị trí và nguồn đối chiếu.

## Nguồn

- Bản Việt sưu tầm: các bản đã xuất bản, chuyển sang Typst và chỉnh cấu trúc; bản Tiểu Bộ dùng tuyển tập 7 phần, phần Thiên Cung và Ngạ Quỷ theo Trần Phương Lan (Budsas), xem [`web/audit/kn.md`](web/audit/kn.md).
- Pāli gốc: truyền bản Chaṭṭha Saṅgāyana (VRI/tipitaka.org).
- Bản dịch độc lập: AI dịch từ Pāli gốc trong kho này; xem mục lưu ý ở trên.
- Đối chiếu/audit: SuttaCentral (Mahāsaṅgīti, Sujato, Minh Châu), `bilara-data`, VRI/tipitaka.org; nguồn cụ thể trong `web/audit/*.md`.
