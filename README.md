# Shenlong Flower Assistant

Dashboard tinh de quan ly Knowledge, Actions, loi nhuan bo hoa va prompt cau hinh GPT cho shop hoa Shenlong.

## Chay nhanh

Mo truc tiep file `index.html` trong trinh duyet. App khong can backend, khong can cai package va du lieu duoc luu bang `localStorage`.

## Tinh nang

- Quan ly danh sach Knowledge can tai len GPT: bang gia, combo, hoa theo mua, mau bai dang, quy trinh, nha cung cap.
- Theo doi lo trinh Actions/API: don hang, ton kho, thoi tiet, bao cao noi bo.
- Tinh gia von, loi nhuan va bien loi nhuan cua bo hoa/combo.
- Tao prompt cau hinh cho Shenlong Flower Assistant.
- Xuat Markdown hoac JSON de luu lai, review, hoac dua vao repo.

## Deploy GitHub Pages

1. Push thu muc nay len GitHub.
2. Vao `Settings > Pages`.
3. Chon branch chua `index.html`.
4. Chon root folder va luu lai.

## Cau truc

- `index.html`: giao dien dashboard.
- `styles.css`: layout va responsive.
- `app.js`: logic luu du lieu, tinh loi nhuan, xuat file va prompt builder.
- `docs/shenlong-knowledge-actions.md`: tom tat tu tai lieu `.docx` goc.

## Luu y

Actions trong dashboard la lo trinh cau hinh. De GPT goi he thong that, can API endpoint va OpenAPI schema rieng cho tung he thong.
