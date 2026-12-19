# Cách xuất và cài APK FPS Hero qua GitHub

1. Nhấn nút **GitHub** trong khung chat AI Studio để đẩy dự án này lên repository GitHub của bạn.
2. Mở repository trên GitHub → chọn tab **Actions** → chọn workflow **Build Android APK (FPS Hero)** (tự chạy sau khi push, hoặc bấm **Run workflow** để chạy thủ công).
3. Chờ vài phút đến khi build hiện dấu tích xanh, cuộn xuống mục **Artifacts** và tải **FPS-Hero-APK** (giải nén để lấy file `FPS-Hero-debug.apk`).
4. Chép `FPS-Hero-debug.apk` vào điện thoại Android và mở để cài đặt (bật cho phép cài ứng dụng từ nguồn không xác định nếu Android hỏi).

> Workflow tự động thêm quyền `INTERNET`, `POST_NOTIFICATIONS` và khóa màn hình ngang `sensorLandscape` khi đóng gói.
