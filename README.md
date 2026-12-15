# Music Battle — ICTU × CodeGym

Ứng dụng mobile-first dùng cho MC Company Tour 16/12/2026.

## Sử dụng

Sau khi kích hoạt GitHub Pages, địa chỉ dự kiến:
https://growthz.github.io/company-tour-music-battle/

- **Âm nhạc:** Chọn bài, chọn thời lượng 3/5/10/15/30/60 giây hoặc Full, phát nhạc dạo hay điệp khúc.
- **Điệp khúc:** Cần đặt mốc giây riêng của phiên bản đã chọn. Mốc chưa xác nhận mặc định là 0.
- **Đoán bài:** Nút Ẩn đáp án để không lộ tên bài và ca sĩ khi nhìn màn hình.
- **Bảng điểm:** Hai đội trái/phải, điểm được lưu bằng localStorage.
- **Quiz:** 15 câu hỏi ngắn.
- **Nguồn nhạc:** Một số link video chính thức có sẵn; các bài còn lại dùng tìm kiếm YouTube Music và cần người dùng chọn đúng bản rồi nhập link.
- **Premium:** YouTube Music Premium của tài khoản đăng nhập trong ứng dụng YouTube Music không tự chuyển quyền Premium sang trình phát nhúng ở website. Trình phát sử dụng YouTube IFrame Player API; khi không nhúng được, dùng link ngoài.

## Xuất bản

Repository có workflow `.github/workflows/deploy.yml` triển khai tĩnh qua GitHub Actions.

Nếu Pages chưa bật, chủ repository vào **Settings → Pages → Build and deployment → Source: GitHub Actions**. Sau đó vào **Actions → Deploy Music Battle → Run workflow** (hoặc push commit) và theo dõi deployment.

## Lưu ý

Không có nhạc được lưu trữ hoặc tải xuống trong kho mã nguồn. Các video có thể chặn nhúng hoặc yêu cầu tương tác người dùng trên điện thoại. Hãy chạy thử trên đúng thiết bị, trình duyệt, loa xe trước khi đi.
