# 🚀 HƯỚNG DẪN CHẠY DỰ ÁN (5 PHÚT)

## ✅ Yêu cầu trước khi bắt đầu

1. **Python 3.10+** đã cài đặt
   - Kiểm tra: Mở CMD và gõ `python --version`
   - Download: https://www.python.org/downloads/

2. **Node.js 18+** đã cài đặt
   - Kiểm tra: Mở CMD và gõ `node --version`
   - Download: https://nodejs.org/

---

## 🎯 CÁCH CHẠY NHANH NHẤT

### Bước 1: Setup Backend (2 phút)

**Double-click** file: `START-HERE.bat`

File này sẽ tự động:
- Tạo virtual environment
- Cài đặt Django + dependencies
- Tạo database SQLite
- Chạy migrations

### Bước 2: Tạo Admin User (30 giây)

Vào thư mục `backend` và **double-click**: `run-create-user.bat`

Nhập thông tin:
```
Username: admin
Email: (để trống - Enter)
Password: admin123
Password (again): admin123
```

### Bước 3: Chạy Backend (1 giây)

**Double-click**: `backend\run-backend.bat`

✅ Backend đang chạy tại: **http://localhost:8000**

**GIỮ NGUYÊN CỬA SỔ CMD NÀY!**

### Bước 4: Chạy Frontend (2 phút - lần đầu)

Mở cửa sổ mới, vào thư mục `frontend` và **double-click**: `run-frontend.bat`

Lần đầu sẽ cài `node_modules` (1-2 phút)
Lần sau chỉ mất vài giây

✅ Frontend đang chạy tại: **http://localhost:3000**

### Bước 5: Truy cập và Login! 🎉

1. Mở browser: **http://localhost:3000**
2. Login với:
   - Username: `admin`
   - Password: `admin123`

---

## 📋 Tóm tắt nhanh

```
1. Double-click: START-HERE.bat
2. Double-click: backend\run-create-user.bat (nhập admin/admin123)
3. Double-click: backend\run-backend.bat (giữ nguyên cửa sổ)
4. Double-click: frontend\run-frontend.bat (giữ nguyên cửa sổ)
5. Mở browser: http://localhost:3000
```

---

## ❌ Nếu gặp lỗi

### Lỗi: "python không phải là lệnh hợp lệ"
➡️ Cài đặt Python: https://www.python.org/downloads/
➡️ Khi cài, **tick vào "Add Python to PATH"**

### Lỗi: "npm không phải là lệnh hợp lệ"
➡️ Cài đặt Node.js: https://nodejs.org/

### Lỗi: "Port 8000 đã được sử dụng"
➡️ Mở CMD và chạy:
```bash
netstat -ano | findstr :8000
taskkill /PID <số_process_id> /F
```

### Lỗi: "Port 3000 đã được sử dụng"
➡️ Mở CMD và chạy:
```bash
netstat -ano | findstr :3000
taskkill /PID <số_process_id> /F
```

### Frontend không connect được Backend
➡️ Kiểm tra file `frontend\.env.local` có dòng:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

---

## 🎯 Sau khi chạy thành công

### Test các tính năng:
1. **Dashboard** - Xem tổng quan
2. **Employees** - Thêm nhân viên
3. **Projects** - Tạo dự án mới
4. **Packages** - Xem gói chụp
5. **Partners** - Quản lý đối tác
6. **Salary** - Tính lương
7. **Finance** - Xem báo cáo tài chính

### API Documentation:
- **Swagger UI**: http://localhost:8000/api/docs
- **Django Admin**: http://localhost:8000/admin

---

## 💡 Tips

### Lần sau chạy dự án:
Bạn chỉ cần 2 bước:
1. `backend\run-backend.bat`
2. `frontend\run-frontend.bat`
3. Mở http://localhost:3000

### Dừng servers:
- Nhấn `Ctrl+C` trong cửa sổ CMD
- Hoặc đóng cửa sổ CMD

### Xem logs:
- Backend logs hiện trong cửa sổ CMD backend
- Frontend logs hiện trong cửa sổ CMD frontend
- Mở F12 trong browser để xem client logs

---

## 📞 Cần trợ giúp?

Nếu gặp vấn đề:
1. Đọc phần "Nếu gặp lỗi" ở trên
2. Kiểm tra Python và Node.js đã cài đúng chưa
3. Đảm bảo 2 cửa sổ CMD (backend + frontend) đều đang chạy
4. Check console F12 trong browser

---

**Chúc bạn sử dụng thành công! 🚀📸**
