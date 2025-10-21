# 🚀 KHỞI CHẠY NGAY - 5 PHÚT

## ⚠️ Quan trọng

Code đã được tạo hoàn chỉnh, nhưng bạn cần **cài đặt dependencies và khởi chạy services** trước khi truy cập!

---

## 🎯 Option 1: Chạy nhanh KHÔNG CẦN DOCKER (Khuyến nghị cho test)

### Bước 1: Setup Backend (2 phút)

```bash
# Mở Command Prompt hoặc PowerShell
cd "D:\sửa lại studio\backend"

# Tạo virtual environment
python -m venv venv

# Kích hoạt virtual environment
venv\Scripts\activate

# Cài đặt dependencies
pip install -r requirements.txt

# Tạo file .env
copy .env.example .env
```

**Sửa file `backend\.env`:**
```env
DJANGO_SETTINGS_MODULE=config.settings.development
SECRET_KEY=django-insecure-for-development-only-change-in-production
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Dùng SQLite cho test nhanh (không cần PostgreSQL)
DB_ENGINE=sqlite3
DB_NAME=db.sqlite3

# Redis không bắt buộc cho dev
REDIS_URL=redis://localhost:6379/0

JWT_SECRET_KEY=your-jwt-secret-key-change-this
JWT_ALGORITHM=HS256
JWT_EXPIRATION_DAYS=7

CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

**Hoặc đơn giản hơn, tạo file `backend\.env` với nội dung:**
```env
SECRET_KEY=dev-secret-key-12345678901234567890
DEBUG=True
```

```bash
# Tạo database tables
python manage.py makemigrations
python manage.py migrate

# Tạo admin user
python manage.py createsuperuser
# Username: admin
# Password: admin123 (hoặc password bạn muốn)

# Chạy server
python manage.py runserver
```

✅ Backend đang chạy tại: **http://localhost:8000**

---

### Bước 2: Setup Frontend (2 phút)

**Mở terminal/cmd MỚI:**

```bash
cd "D:\sửa lại studio\frontend"

# Cài đặt dependencies (có thể mất 1-2 phút)
npm install
# Hoặc nếu có pnpm: pnpm install

# Tạo file .env.local
copy .env.example .env.local
```

**Sửa file `frontend\.env.local`:**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_NAME=Studio Manager
```

```bash
# Chạy development server
npm run dev
```

✅ Frontend đang chạy tại: **http://localhost:3000**

---

### Bước 3: Truy cập và Test (1 phút)

1. **Mở browser**: http://localhost:3000
2. **Login** với username/password bạn vừa tạo
3. **Test các chức năng**

**Nếu gặp lỗi:**
- Backend API: http://localhost:8000/api/docs (xem API docs)
- Backend Admin: http://localhost:8000/admin
- Check terminal xem có lỗi gì không

---

## 🐳 Option 2: Chạy với Docker (Production-like)

### Yêu cầu:
- Docker Desktop đã cài đặt và đang chạy
- Docker Compose

### Bước 1: Cấu hình

```bash
cd "D:\sửa lại studio"

# Copy .env
copy .env.example .env
```

**Sửa file `.env`** (đổi passwords):
```env
# PostgreSQL
POSTGRES_DB=studio_db
POSTGRES_USER=studio_user
POSTGRES_PASSWORD=ĐỔI_PASSWORD_NÀY_123456

# Redis
REDIS_PASSWORD=ĐỔI_PASSWORD_NÀY_789012

# Django
SECRET_KEY=django-insecure-GENERATE-NEW-SECRET-KEY-HERE-50-CHARS-LONG
JWT_SECRET_KEY=ĐỔI_JWT_SECRET_NÀY_345678

# Other settings
DEBUG=False
DJANGO_SETTINGS_MODULE=config.settings.production
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

### Bước 2: Khởi động

```bash
# Build và start tất cả services
docker-compose up -d

# Xem logs
docker-compose logs -f

# Chờ services khởi động (30 giây - 1 phút)
```

### Bước 3: Initialize Database

```bash
# Tạo migrations
docker-compose exec backend python manage.py makemigrations

# Apply migrations
docker-compose exec backend python manage.py migrate

# Tạo superuser
docker-compose exec backend python manage.py createsuperuser
```

### Bước 4: Truy cập

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/api/docs

---

## ❌ Troubleshooting - Lỗi thường gặp

### 1. "Port 8000 already in use"
```bash
# Windows - Tìm và kill process
netstat -ano | findstr :8000
taskkill /PID <process_id> /F

# Hoặc đổi port trong backend:
python manage.py runserver 8001
```

### 2. "Port 3000 already in use"
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# Hoặc đổi port:
# Sửa file frontend\package.json
"dev": "next dev -p 3001"
```

### 3. "ModuleNotFoundError: No module named..."
```bash
cd backend
venv\Scripts\activate
pip install -r requirements.txt
```

### 4. "npm: command not found"
- Cài đặt Node.js: https://nodejs.org/
- Restart terminal sau khi cài

### 5. Backend chạy nhưng Frontend không connect được
- Kiểm tra `frontend\.env.local` có đúng API URL không
- Kiểm tra CORS trong backend `.env`
- F12 Console xem lỗi gì

### 6. "django.db.utils.OperationalError"
- Nếu dùng PostgreSQL: Đảm bảo PostgreSQL đang chạy
- Hoặc dùng SQLite cho dev (xem Option 1)

---

## 🎯 Nhanh nhất - Test Frontend trước (KHÔNG CẦN BACKEND)

Nếu bạn chỉ muốn xem giao diện:

```bash
cd "D:\sửa lại studio\frontend"

# Cài dependencies
npm install

# Chạy
npm run dev
```

Truy cập: http://localhost:3000

**Lưu ý:** Các chức năng cần API sẽ báo lỗi (bình thường), nhưng bạn có thể xem layout, design, routing.

---

## 📋 Checklist từng bước

### Backend:
- [ ] `cd backend`
- [ ] `python -m venv venv`
- [ ] `venv\Scripts\activate`
- [ ] `pip install -r requirements.txt`
- [ ] Tạo file `.env`
- [ ] `python manage.py migrate`
- [ ] `python manage.py createsuperuser`
- [ ] `python manage.py runserver`
- [ ] Mở http://localhost:8000/api/docs

### Frontend:
- [ ] `cd frontend` (terminal mới)
- [ ] `npm install`
- [ ] Tạo file `.env.local`
- [ ] `npm run dev`
- [ ] Mở http://localhost:3000
- [ ] Login với user đã tạo

---

## 🆘 Nếu vẫn không được

### Kiểm tra prerequisites:

```bash
# Check Python
python --version
# Cần: Python 3.12 hoặc mới hơn

# Check Node.js
node --version
# Cần: Node.js 18 hoặc mới hơn

# Check npm
npm --version
```

### Nếu thiếu:
- **Python**: https://www.python.org/downloads/
- **Node.js**: https://nodejs.org/
- **Docker Desktop** (nếu dùng Docker): https://www.docker.com/products/docker-desktop/

---

## 💡 Đề xuất cho bạn

**Để test nhanh nhất:**

1. **Install Python + Node.js** (nếu chưa có)
2. **Chạy Option 1** (không cần Docker, dùng SQLite)
3. **Backend** chạy terminal 1
4. **Frontend** chạy terminal 2
5. **Truy cập** http://localhost:3000

Thời gian: ~5 phút nếu đã có Python + Node.js

---

## 📞 Cần hỗ trợ?

Cho tôi biết:
1. Bạn đã cài Python/Node.js chưa?
2. Bạn muốn dùng Docker hay manual setup?
3. Lỗi cụ thể là gì (nếu có)?

Tôi sẽ giúp bạn setup từng bước! 🚀
