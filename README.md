# Tiệc Xanh

Bản web tiếng Việt của trò chơi bàn tiệc, thiết kế để nhiều người chơi chung trên một điện thoại.

## Tính năng

- Toàn bộ giao diện và nội dung thẻ bằng tiếng Việt.
- Bàn chơi hình số tám gồm 32 ô.
- Từ 2 đến 12 người chơi trên một thiết bị.
- Ba nhóm thẻ: Hành động, Thử thách và Quy tắc.
- Tối đa 2 quy tắc cùng hoạt động, có đồng hồ tự hết hạn.
- Chế độ không cồn, âm thanh/rung và biến cố bất ngờ.
- Cho phép thêm thẻ riêng của nhóm; dữ liệu lưu trên thiết bị.
- Tự lưu ván, tiếp tục sau khi tải lại trang.
- PWA chạy ngoại tuyến sau lần mở đầu tiên.
- Giao diện responsive cho điện thoại dọc, ngang và máy tính.

## Chạy thử trên máy

Có thể mở `index.html` trực tiếp. Để PWA và lưu ngoại tuyến hoạt động đầy đủ, nên chạy qua máy chủ tĩnh:

```bash
python -m http.server 8080
```

Sau đó mở `http://localhost:8080`.

## Đưa lên GitHub Pages

1. Tạo repository mới trên GitHub.
2. Tải toàn bộ nội dung thư mục này lên nhánh `main`.
3. Vào `Settings` → `Pages`.
4. Chọn `Deploy from a branch`.
5. Chọn nhánh `main`, thư mục `/ (root)`, rồi lưu.

## Đưa lên Render

1. Đưa mã nguồn lên GitHub.
2. Trong Render chọn `New` → `Blueprint` và kết nối repository có file `render.yaml`.
3. Hoặc tạo `Static Site`, để `Publish Directory` là `.` và không cần lệnh build.

## Ghi chú sử dụng

Trò chơi không khuyến khích uống quá mức. Người chơi có thể bật chế độ không cồn để thay hình phạt uống bằng điểm vui. Không lái xe sau khi dùng đồ uống có cồn.
