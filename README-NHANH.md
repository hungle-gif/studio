# 🚀 HƯỚNG DẪN CHẠY NHANH NHẤT

## ✅ Tôi đã build Docker cho bạn, chỉ cần đợi 3-5 phút

### Bước 1: Kiểm tra containers đã chạy chưa

Mở CMD và chạy:
```bash
docker ps
```

Nếu thấy 2 containers: `studio_backend` và `studio_frontend` với STATUS `Up` → OK!

### Bước 2: Tạo admin user

```bash
cd "D:\sửa lại studio"
docker exec -it studio_backend python manage.py createsuperuser
```

Nhập:
- Username: `admin`
- Email: (Enter)
- Password: `admin123`
- Password again: `admin123`

### Bước 3: Truy cập

- Frontend: http://localhost:3000
- Backend: http://localhost:8000/api/docs

---

## ❌ Nếu containers chưa chạy

### Option A: Dùng file BAT (Windows)
Double-click: `DOCKER-START.bat`

### Option B: Dùng CMD
```bash
cd "D:\sửa lại studio"
docker-compose -f docker-compose-simple.yml up -d --build
```

---

## 📋 Các lệnh hữu ích

### Xem logs
```bash
docker-compose -f docker-compose-simple.yml logs -f
```

### Dừng containers
```bash
docker-compose -f docker-compose-simple.yml down
```

### Khởi động lại
```bash
docker-compose -f docker-compose-simple.yml restart
```

---

## 🐛 Troubleshooting

### Frontend không connect được backend
Đợi thêm 1-2 phút, backend đang khởi động

### Port đã được sử dụng
```bash
# Dừng containers cũ
docker-compose -f docker-compose-simple.yml down

# Start lại
docker-compose -f docker-compose-simple.yml up -d
```

### Xem chi tiết lỗi
```bash
# Backend logs
docker logs studio_backend

# Frontend logs
docker logs studio_frontend
```

---

**Đợi 3-5 phút rồi truy cập http://localhost:3000 nhé!** 🚀
