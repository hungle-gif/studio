# 🚀 HƯỚNG DẪN SETUP DỰ ÁN STUDIO MANAGER

## Tổng quan
Dự án Studio Manager đã được migrate từ MongoDB/Express sang PostgreSQL/Django Ninja/Next.js theo cấu trúc hiện đại.

## Cấu trúc dự án
```
D:\sửa lại studio/
├── backend/                # Django Ninja API
│   ├── apps/              # Các module ứng dụng
│   │   ├── users/         # Authentication & users
│   │   ├── employees/     # Quản lý nhân viên
│   │   ├── projects/      # Quản lý dự án
│   │   ├── packages/      # Gói chụp
│   │   ├── partners/      # Đối tác
│   │   ├── salaries/      # Tính lương
│   │   └── finance/       # Tài chính
│   ├── api/               # API configuration
│   ├── config/            # Django settings
│   └── tests/             # Integration tests
│
├── frontend/              # Next.js 15 App
│   ├── app/               # App Router
│   ├── components/        # React components
│   ├── lib/               # Utilities
│   └── stores/            # State management
│
├── docker-compose.yml     # Docker services
└── project-structure-guide.md  # Cấu trúc chi tiết

```

## 📦 Yêu cầu hệ thống
- Python 3.12+
- Node.js 20+
- PostgreSQL 16
- Redis 7
- Docker & Docker Compose (tùy chọn)

## 🔧 SETUP BACKEND (Django Ninja)

### 1. Tạo môi trường Python
```bash
cd "D:\sửa lại studio\backend"

# Tạo virtual environment
python -m venv venv

# Kích hoạt (Windows)
venv\Scripts\activate

# Kích hoạt (Linux/Mac)
source venv/bin/activate
```

### 2. Cài đặt dependencies
```bash
pip install -r requirements.txt
pip install -r requirements-dev.txt
```

### 3. Cấu hình môi trường
```bash
# Copy file .env.example
copy .env.example .env

# Sửa file .env với thông tin của bạn
```

### 4. Khởi động database với Docker
```bash
cd ..
docker-compose up -d postgres redis
```

### 5. Chạy migrations
```bash
cd backend
python manage.py makemigrations
python manage.py migrate
```

### 6. Tạo superuser
```bash
python manage.py createsuperuser
```

### 7. Chạy development server
```bash
python manage.py runserver
```

API sẽ chạy tại: http://localhost:8000
API Docs: http://localhost:8000/api/docs

## 🎨 SETUP FRONTEND (Next.js 15)

### 1. Cài đặt dependencies
```bash
cd "D:\sửa lại studio\frontend"
pnpm install
```

### 2. Cấu hình environment
```bash
# Copy file .env.example
copy .env.example .env.local

# Sửa file .env.local
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 3. Chạy development server
```bash
pnpm dev
```

Frontend sẽ chạy tại: http://localhost:3000

## 🐳 SETUP VỚI DOCKER (Khuyến nghị)

### Chạy toàn bộ stack
```bash
cd "D:\sửa lại studio"
docker-compose up -d
```

Services:
- Backend API: http://localhost:8000
- Frontend: http://localhost:3000
- PostgreSQL: localhost:5432
- Redis: localhost:6379

### Xem logs
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Dừng services
```bash
docker-compose down
```

## 📊 Chức năng chính

### Backend API Endpoints

#### Authentication
- POST `/api/auth/login` - Đăng nhập
- POST `/api/auth/register` - Đăng ký
- GET `/api/auth/me` - Thông tin user hiện tại

#### Employees
- GET `/api/employees/` - Danh sách nhân viên
- POST `/api/employees/` - Thêm nhân viên
- GET `/api/employees/{id}` - Chi tiết nhân viên
- PUT `/api/employees/{id}` - Cập nhật nhân viên
- DELETE `/api/employees/{id}` - Xóa nhân viên

#### Projects
- GET `/api/projects/` - Danh sách dự án
- POST `/api/projects/` - Thêm dự án
- GET `/api/projects/{id}` - Chi tiết dự án
- PUT `/api/projects/{id}` - Cập nhật dự án
- POST `/api/projects/{id}/milestones` - Thêm giai đoạn

#### Packages
- GET `/api/packages/` - Danh sách gói chụp
- POST `/api/packages/` - Thêm gói chụp

#### Partners
- GET `/api/partners/` - Danh sách đối tác
- POST `/api/partners/` - Thêm đối tác

#### Salaries
- GET `/api/salaries/calculate` - Tính lương tháng
- GET `/api/salaries/report` - Báo cáo lương

#### Finance
- GET `/api/finance/overview` - Tổng quan tài chính
- GET `/api/finance/monthly` - Báo cáo tháng

## 🧪 Testing

### Backend tests
```bash
cd backend
pytest
pytest --cov  # With coverage
```

### Frontend tests
```bash
cd frontend
pnpm test        # Unit tests
pnpm e2e         # E2E tests với Playwright
```

## 📝 Database Schema

### Các bảng chính (sử dụng UUID cho tất cả ID):
- `users` - Người dùng hệ thống
- `employees` - Nhân viên
- `projects` - Dự án
- `packages` - Gói chụp
- `partners` - Đối tác
- `salaries` - Lương
- `project_milestones` - Giai đoạn dự án

## 🔐 Default Accounts

Sau khi chạy seed data:

**Admin:**
- Username: `admin`
- Password: `admin123`

**Sales:**
- Username: `sale`
- Password: `sale123`

⚠️ **QUAN TRỌNG:** Đổi password ngay sau khi setup!

## 📚 Tài liệu tham khảo

- Django: https://docs.djangoproject.com/
- Django Ninja: https://django-ninja.rest-framework.com/
- Next.js 15: https://nextjs.org/docs
- PostgreSQL: https://www.postgresql.org/docs/
- Docker: https://docs.docker.com/

## 🐛 Troubleshooting

### Backend không kết nối database
```bash
# Kiểm tra PostgreSQL đang chạy
docker-compose ps

# Xem logs
docker-compose logs postgres
```

### Frontend không call được API
- Kiểm tra CORS settings trong backend
- Kiểm tra `NEXT_PUBLIC_API_URL` trong frontend

### Port đã được sử dụng
```bash
# Thay đổi port trong docker-compose.yml hoặc .env
```

## 📞 Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra logs: `docker-compose logs`
2. Xem API docs: http://localhost:8000/api/docs
3. Kiểm tra file .env đã đúng chưa

## 🎯 Next Steps

1. ✅ Setup backend và frontend
2. ✅ Tạo database và run migrations
3. ✅ Test API endpoints
4. ✅ Test UI trên browser
5. 📦 Deploy lên production

Chúc bạn thành công! 🚀
