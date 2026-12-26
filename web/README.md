# ns-buddha — thư viện đọc kinh

Site tĩnh: kệ sách mở ra mặt đọc kiểu giấy. Kệ chỉ gồm bản dịch độc lập trong `kinh/ban-dich-doc-lap-tu-pali-goc/`. Pipeline không sửa file `.typ`.

Bản đang chạy: https://phat.gnas.dev (cũng có https://gn-duc-phat.pages.dev).

## Chạy local

Từ gốc repo (cần `typst` ≥ 0.15 và Node 20+):

```bash
task web:dev
```

Mở http://localhost:5173. Lần đầu sẽ compile các tập bản dịch độc lập sang HTML.

Chỉ build một tập để thử:

```bash
python3 scripts/build-web.py --only new/dn
cd web && npm install && npm run dev
```

Bản production: `task web` → `web/dist/`. Đẩy Cloudflare Pages: `task web:deploy`. Kiểm thử SEO sau khi build: `cd web && npm test`. Kiểm thử focus/tab/sidebar bằng Chrome thật sau khi build: `cd web && npm run test:e2e` (dùng `playwright-core`, cần Google Chrome trên máy).

## SEO và prerender

`npm run build` chạy `scripts/prerender.mjs` sau `vite build`: mỗi route trong catalog thành một file HTML thật (`dist/<route>.html`, ~10.100 file) có `<title>`, meta description, canonical tự trỏ, hreflang (Pali `pi` ↔ bản dịch AI `vi`) và nội dung kinh nằm trong `<article id="sutta">` (giữa hai marker `<!--sutta-->`). Client vẫn dựng lại bằng JS và đọc kinh từ chính trang prerender, nên `dist/data/texts` bị xoá để tổng file còn ~10.150 (giới hạn Pages: 20.000 file). Cùng một văn bản lặp trong một bản thì canonical về bản đầu và không vào sitemap.

Mỗi URL trong sitemap có `<lastmod>` thật: `web/lastmod.json` (commit cùng code) lưu băm nội dung từng trang và ngày thấy băm đó lần đầu; build chỉ đổi ngày của trang có nội dung HTML đổi, build lại không sửa gì thì mọi ngày giữ nguyên. Mỗi trang kinh có ghi chú bản đọc (Pāli gốc, bản dịch sưu tầm, bản dịch AI), title và description riêng. Trang mục lục liệt kê toàn bộ cây con bằng `<a href>`, nên mọi URL trong sitemap đi tới được từ trang chủ không cần JS (có test).

Cũng sinh `robots.txt`, `sitemap.xml` (tự tách index khi quá 45.000 URL), `404.html` (Pages trả mã 404 khi không có rewrite `/*`) và `_worker.js` chỉ chạy cho `/note/*` (đường dẫn hợp lệ trả 200 kèm `noindex`, còn lại 404). `/vn`, `/pali`, `/new`, `/note` chuyển 301 về `/` trong `public/_redirects`. Khi dev (`npm run dev`) client vẫn đọc `public/data/texts`.

## Logo và biểu tượng

Dấu hiệu là bánh xe Pháp `dharmachakra` (tám nan, Bát Chánh Đạo) của [Font Awesome Free](https://fontawesome.com) 7.3.1, © Fonticons, Inc., giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) ([chi tiết](https://fontawesome.com/license/free)). Đường nét giữ nguyên; màu và nền là màu riêng của dấu hiệu (nâu vàng), không theo theme. Nguồn path ở `src/logo.ts`; `node scripts/gen-icons.mjs` sinh lại `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192/512/maskable-512.png`, `og-image.png` và `site.webmanifest` trong `public/` (cần Chrome, hoặc đặt `CHROME_PATH`). Các file sinh ra được commit.

## Cấu trúc

- `scripts/build-web.py` — Typst HTML export, cắt theo heading, ghi `public/data/`
- `src/` — kệ sách, mục lục tập, mặt đọc (SolidJS, Vite)
- Thư viện giao diện: [HeroUI](https://heroui.com) (`@heroui/styles`, chỉ CSS, Apache-2.0) trên Tailwind CSS 4, theo cách dùng của các web app trong `gnasdev/infra`; [Zag.js](https://zagjs.com) (`@zag-js/solid`) cho hành vi (ngăn mục lục trên màn hẹp là `dialog`: giữ focus, Esc, khóa cuộn; tab bản đọc là `tabs` kích hoạt thủ công; bảng cỡ chữ và nền giấy là `popover`); icon [Lucide](https://lucide.dev) (`lucide-solid`); media query, listener, debounce, theo dõi kích thước từ [Solid Primitives](https://primitives.solidjs.community) (MIT, bản cho Solid 1); trang quyền riêng tư (`quyen-rieng-tu.html`, entry Vite thứ hai) dùng typography của HeroUI; font [Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) (OFL, tự host qua Fontsource), ký tự nó không có (ví dụ Devanagari) rơi về font hệ thống.
- Bố cục: header của `AppShell` kiểu `top`; trang đọc là danh sách (mục lục) + chi tiết (cột đọc), dưới 1025px mục lục thành HeroUI `drawer`. `src/style.css` nạp từng thành phần HeroUI; CSS tự viết chỉ còn cho văn bản kinh (HTML do Typst xuất, không có class), vùng chạm 44px và vài trạng thái hover/focus của thẻ liên kết.
- Màu (`src/theme/`): `palette.css` và `heroui-theme.css` chép nguyên từ `gnasdev/infra` (`ui-shared/tokens`, giá trị [Radix Colors](https://www.radix-ui.com/colors), MIT), accent xanh dương; `paper.css` là nền "Sẹpia" bằng thang `brown` của Radix. "Giấy" là sáng, "Đêm" là tối. Repo build được mà không cần `infra`.
- `public/data/` — artifact (gitignore)

Đường dẫn đọc: `/new/dn/silakkhandhavagga/gioi-uan-silakkhandhavaggo/1` (Trường Bộ, kinh Phạm võng). Địa chỉ hash cũ (`#/…`) được mở thành đường dẫn này.
