# ✅ SAU KHI BUILD DOCKER XONG (Đang chạy...)

## 🎯 Docker đang build, đợi thêm 2-3 phút

Khi build xong, bạn sẽ thấy:
```
✔ Container studio_backend   Started
✔ Container studio_frontend  Started
```

---

## 📋 Bước tiếp theo (3 bước)

### 1. Kiểm tra containers đã chạy
```bash
docker ps
```

Bạn sẽ thấy 2 containers:
- `studio_backend` - Port 8000
- `studio_frontend` - Port 3000

### 2. Tạo admin user
```bash
docker exec -it studio_backend python manage.py createsuperuser
```

Nhập thông tin:
- Username: `admin`
- Email: (nhấn Enter)
- Password: `admin123`
- Password (again): `admin123`

**Lưu ý**: Khi nhập password không thấy gì là bình thường!

### 3. Truy cập ứng dụng
- **Frontend**: http://localhost:3000
- **Backend API Docs**: http://localhost:8000/api/docs
- **Django Admin**: http://localhost:8000/admin

Login với: `admin` / `admin123`

---

## 🔍 Xem logs nếu cần

```bash
# Xem tất cả logs
docker-compose -f docker-compose-simple.yml logs -f

# Chỉ xem backend
docker logs -f studio_backend

# Chỉ xem frontend
docker logs -f studio_frontend
```

---

## ⏹️ Dừng containers

```bash
cd "D:\sửa lại studio"
docker-compose -f docker-compose-simple.yml down
```

Hoặc double-click: `DOCKER-STOP.bat`

---

## 🔄 Khởi động lại

```bash
docker-compose -f docker-compose-simple.yml up -d
```

Hoặc double-click: `DOCKER-START.bat`

---

## 🎉 BẠN SẮP XONG RỒI!

Chỉ cần đợi thêm 2-3 phút để Docker build xong!
