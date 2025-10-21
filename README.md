# 🎬 Studio Manager - Full-Stack Application

> Hệ thống quản lý studio chụp ảnh hiện đại với Django Ninja + Next.js 15 + PostgreSQL

[![Django](https://img.shields.io/badge/Django-5.0-green.svg)](https://www.djangoproject.com/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue.svg)](https://www.postgresql.org/)

---

## 📋 Tổng quan

**Studio Manager** là hệ thống quản lý toàn diện cho studio chụp ảnh, bao gồm:

- ✅ Quản lý dự án và khách hàng
- ✅ Quản lý nhân viên và phân công công việc
- ✅ Quản lý gói chụp và đối tác
- ✅ Tính lương tự động theo milestone
- ✅ Báo cáo tài chính chi tiết
- ✅ Dashboard trực quan với biểu đồ

**Dự án được migrate hoàn toàn từ MongoDB/Express/LocalStorage sang kiến trúc hiện đại:**

```
MongoDB + Express + Vanilla JS  →  PostgreSQL + Django Ninja + Next.js 15
```

---

## 🏗️ Kiến trúc

```
┌──────────────────────────────────────────────────────────────┐
│                         Frontend                             │
│  Next.js 15 (App Router) + React 19 + TypeScript + Tailwind │
│                      Port: 3000                              │
└──────────────────┬───────────────────────────────────────────┘
                   │ REST API (JSON)
┌──────────────────▼───────────────────────────────────────────┐
│                         Backend                              │
│         Django Ninja + Python 3.12 + Pydantic                │
│                      Port: 8000                              │
└──────────────────┬───────────────────────────────────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
┌───────▼────────┐   ┌────────▼────────┐
│   PostgreSQL   │   │      Redis      │
│   Port: 5432   │   │   Port: 6379    │
└────────────────┘   └─────────────────┘
```

---

## 🚀 Quick Start (10 phút)

### Option 1: Docker Compose (Khuyến nghị)

```bash
# 1. Clone repository
cd "D:\sửa lại studio"

# 2. Cấu hình environment
copy .env.example .env
# Sửa file .env với thông tin của bạn

# 3. Start tất cả services
docker-compose up -d

# 4. Initialize database
docker-compose exec backend python manage.py migrate
docker-compose exec backend python manage.py createsuperuser

# 5. Access application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/api/docs
```

### Option 2: Manual Setup

#### Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Setup database (ensure PostgreSQL is running)
python manage.py migrate
python manage.py createsuperuser

# Run server
python manage.py runserver
```

#### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install
# or: pnpm install

# Run development server
npm run dev
```

---

## 📁 Cấu trúc dự án

```
D:\sửa lại studio\
│
├── 📂 backend/                         # Django Ninja Backend
│   ├── 📂 api/                         # API configuration
│   │   ├── main.py                     # API instance chính
│   │   ├── exceptions.py               # Error handlers
│   │   └── dependencies.py             # Auth dependencies
│   │
│   ├── 📂 apps/                        # Django applications
│   │   ├── users/                      # Authentication
│   │   ├── employees/                  # Quản lý nhân viên
│   │   ├── projects/                   # Quản lý dự án
│   │   ├── packages/                   # Gói chụp
│   │   ├── partners/                   # Đối tác
│   │   ├── salaries/                   # Tính lương
│   │   └── finance/                    # Tài chính
│   │
│   ├── 📂 config/                      # Django settings
│   │   ├── settings/
│   │   │   ├── base.py
│   │   │   ├── development.py
│   │   │   ├── production.py
│   │   │   └── testing.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   │
│   ├── 📂 tests/                       # Integration tests
│   ├── requirements.txt
│   ├── requirements-dev.txt
│   ├── Dockerfile
│   └── README.md
│
├── 📂 frontend/                        # Next.js 15 Frontend
│   ├── 📂 app/                         # App Router
│   │   ├── (auth)/login/               # Login page
│   │   └── (dashboard)/                # Protected routes
│   │       ├── dashboard/              # Main dashboard
│   │       ├── employees/              # Employee management
│   │       ├── projects/               # Project management
│   │       ├── packages/               # Package management
│   │       ├── partners/               # Partner management
│   │       ├── salary/                 # Salary management
│   │       └── finance/                # Financial reports
│   │
│   ├── 📂 components/                  # React components
│   │   ├── ui/                         # UI primitives
│   │   ├── layout/                     # Layout components
│   │   ├── dashboard/                  # Dashboard widgets
│   │   └── features/                   # Feature components
│   │
│   ├── 📂 lib/                         # Utilities
│   │   ├── api.ts                      # API client
│   │   ├── types.ts                    # TypeScript types
│   │   └── utils.ts                    # Helper functions
│   │
│   ├── 📂 stores/                      # Zustand stores
│   │   ├── auth.store.ts               # Auth state
│   │   └── theme.store.ts              # Theme state
│   │
│   ├── middleware.ts                   # Auth middleware
│   ├── next.config.mjs
│   ├── tailwind.config.ts
│   ├── package.json
│   └── README.md
│
├── docker-compose.yml                  # Docker orchestration
├── docker-compose.dev.yml              # Dev configuration
├── .env.example                        # Environment template
├── SETUP-GUIDE.md                      # Hướng dẫn setup
├── DOCKER-GUIDE.md                     # Hướng dẫn Docker
├── project-structure-guide.md          # Chi tiết cấu trúc
└── README.md                           # File này
```

---

## 🎯 Tính năng chính

### 1. 🔐 Authentication & Authorization
- JWT token authentication
- Role-based access control (Admin, Manager, Sales, Employee)
- Protected routes middleware
- Auto token refresh

### 2. 👥 Quản lý nhân viên
- CRUD operations đầy đủ
- Phân loại theo vai trò (Photo/Retouch, Makeup, Sales)
- Quản lý kỹ năng (skills)
- Lịch sử công việc và lương

### 3. 📋 Quản lý dự án
- Project code tự động (PRJ2410001)
- Thông tin khách hàng
- Quản lý gói chụp chính + gói phụ
- **Milestone system** - chia dự án thành nhiều giai đoạn
- Team assignment cho từng milestone
- Payment tracking (deposit 60%, final 40%)
- Progress tracking (shooting, retouch, delivered)
- File management

### 4. 🎁 Quản lý gói chụp
- Các gói mẫu (Basic, Standard, Premium, Luxury)
- Chi tiết dịch vụ (photo, makeup, retouch)
- Pricing và popularity tracking
- CRUD operations

### 5. 🤝 Quản lý đối tác
- Phân loại: Trang phục, In ảnh, Hoa tươi, Venue, Thiết bị
- Thông tin liên hệ và ngân hàng
- Rating system
- Project relationship tracking

### 6. 💰 Tính lương
- **Automatic salary calculation** theo milestone hoàn thành
- Lương theo từng dự án
- Breakdown chi tiết (base salary, bonuses, deductions)
- Monthly salary reports
- Payment status tracking

### 7. 💸 Báo cáo tài chính
- Monthly overview (revenue, expense, profit)
- Revenue by package type
- Cash flow tracking
- Partner cost analysis
- Export reports

### 8. 📊 Dashboard & Analytics
- Real-time statistics
- Revenue trends chart
- Project status distribution
- Recent activities
- Quick actions

---

## 🛠️ Tech Stack

### Backend
- **Framework**: Django 5.0 + Django Ninja 1.1
- **Language**: Python 3.12
- **Database**: PostgreSQL 16 (UUID primary keys)
- **Cache**: Redis 7
- **Validation**: Pydantic 2.5
- **Testing**: Pytest + Factory Boy

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5.3 (Strict mode)
- **UI**: React 19 + Tailwind CSS
- **State**: Zustand
- **Data Fetching**: Tanstack React Query
- **Charts**: Recharts
- **Icons**: Lucide React

### DevOps
- **Containerization**: Docker + Docker Compose
- **Database**: PostgreSQL 16 Alpine
- **Cache**: Redis 7 Alpine
- **Web Server**: Gunicorn (production)
- **Code Quality**: Black, Flake8, isort, mypy, Pre-commit hooks

---

## 📚 API Documentation

### API Base URL
- Development: `http://localhost:8000/api`
- API Docs: `http://localhost:8000/api/docs` (Swagger UI)

### Main Endpoints

#### Authentication
```
POST   /api/auth/register     # Register new user
POST   /api/auth/login        # Login
GET    /api/auth/me           # Get current user
```

#### Employees
```
GET    /api/employees/        # List employees
POST   /api/employees/        # Create employee
GET    /api/employees/{id}    # Get employee
PUT    /api/employees/{id}    # Update employee
DELETE /api/employees/{id}    # Delete employee
```

#### Projects
```
GET    /api/projects/                    # List projects
POST   /api/projects/                    # Create project
GET    /api/projects/{id}                # Get project
PUT    /api/projects/{id}                # Update project
POST   /api/projects/{id}/milestones     # Add milestone
PUT    /api/projects/{id}/progress       # Update progress
POST   /api/projects/{id}/payments       # Add payment
```

#### Salaries
```
GET    /api/salaries/                    # List salaries
POST   /api/salaries/calculate-monthly   # Calculate monthly
GET    /api/salaries/report/{month}      # Monthly report
```

#### Finance
```
GET    /api/finance/monthly-overview/{month}  # Overview
GET    /api/finance/profit                    # Profit calculation
GET    /api/finance/cash-flow/{month}         # Cash flow
```

*Xem đầy đủ tại: http://localhost:8000/api/docs*

---

## 🗄️ Database Schema

### Core Models (All use UUID)

```
User
├── id (UUID)
├── username
├── email
├── role (admin/manager/sales/employee)
└── password_hash

Employee
├── id (UUID)
├── name
├── role (Photo/Retouch, Makeup, Sales)
├── skills[] (array)
├── default_rates (JSON)
└── is_active

Project
├── id (UUID)
├── project_code (auto: PRJ2410001)
├── customer_name
├── package_type (FK)
├── team (JSON)
│   ├── main_photographer
│   ├── assist_photographers[]
│   ├── makeup_artists[]
│   └── retouch_artists[]
├── milestones[] (JSON)
├── partners (JSON)
└── payment (JSON)

Package
├── id (UUID)
├── package_id (auto: PKG00001)
├── name
├── price
└── details (JSON)

Partner
├── id (UUID)
├── partner_id (auto: PTN00001)
├── name
├── type
└── contact_info (JSON)

Salary
├── id (UUID)
├── employee (FK)
├── project (FK)
├── month
├── amount
└── breakdown (JSON)
```

---

## 🧪 Testing

### Backend Tests
```bash
cd backend

# Run all tests
pytest

# Run with coverage
pytest --cov=apps --cov-report=html

# Run specific test
pytest apps/users/tests/test_api.py
```

### Frontend Tests
```bash
cd frontend

# Unit tests
npm test

# E2E tests
npm run e2e
```

---

## 📦 Deployment

### Production Checklist

#### Backend
- [ ] Set `DEBUG=False` in `.env`
- [ ] Change `SECRET_KEY` and `JWT_SECRET_KEY`
- [ ] Configure `ALLOWED_HOSTS`
- [ ] Setup SSL/TLS
- [ ] Configure CORS properly
- [ ] Setup database backups
- [ ] Configure logging
- [ ] Run `collectstatic`

#### Frontend
- [ ] Update `NEXT_PUBLIC_API_URL` to production URL
- [ ] Build with `npm run build`
- [ ] Setup CDN for static assets
- [ ] Configure environment variables
- [ ] Setup error tracking (Sentry)

#### Database
- [ ] Setup PostgreSQL with SSL
- [ ] Configure regular backups
- [ ] Setup connection pooling
- [ ] Create read replicas (optional)

#### Docker Deployment
```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Xem chi tiết tại: [DOCKER-GUIDE.md](./DOCKER-GUIDE.md)

---

## 🔧 Development

### Pre-commit Hooks
```bash
cd backend

# Install hooks
pre-commit install

# Run manually
pre-commit run --all-files
```

### Code Quality
```bash
# Format code
black .
isort .

# Lint
flake8

# Type check
mypy .
```

### Database Migrations
```bash
# Create migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Rollback
python manage.py migrate app_name previous_migration
```

---

## 📖 Documentation

- **[SETUP-GUIDE.md](./SETUP-GUIDE.md)** - Hướng dẫn setup chi tiết
- **[DOCKER-GUIDE.md](./DOCKER-GUIDE.md)** - Hướng dẫn Docker deployment
- **[project-structure-guide.md](./project-structure-guide.md)** - Chi tiết cấu trúc dự án
- **[backend/README.md](./backend/README.md)** - Backend API documentation
- **[frontend/README.md](./frontend/README.md)** - Frontend documentation

---

## 🤝 Contributing

### Workflow
1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

### Code Style
- Backend: Follow PEP 8, use Black formatter
- Frontend: Follow Airbnb style guide, use ESLint/Prettier
- Commits: Use conventional commits

---

## 📝 License

This project is proprietary software for studio management.

---

## 🎯 Roadmap

### Phase 1 (Completed ✅)
- [x] Backend API với Django Ninja
- [x] Frontend với Next.js 15
- [x] Docker setup
- [x] Authentication system
- [x] Basic CRUD operations

### Phase 2 (In Progress 🚧)
- [ ] Seed data và sample projects
- [ ] Integration testing
- [ ] Email notifications
- [ ] File upload & storage

### Phase 3 (Planned 📋)
- [ ] Advanced analytics
- [ ] Mobile app (React Native)
- [ ] Automated backups
- [ ] Multi-language support
- [ ] Payment gateway integration

---

## 💡 Notes

### Differences from Old System

**Old System** (MongoDB + Express):
- LocalStorage + API hybrid
- MongoDB với ObjectId
- Vanilla JavaScript
- Simple authentication
- Manual salary calculation

**New System** (PostgreSQL + Django Ninja + Next.js):
- Full API-driven architecture
- PostgreSQL với UUID
- TypeScript + React 19
- JWT authentication với role-based access
- **Automated milestone-based salary calculation**
- Modern UI với Tailwind CSS
- Docker containerization
- Comprehensive testing

---

## 📞 Support

Nếu gặp vấn đề:

1. Check documentation trong folder `docs/`
2. Check API documentation: http://localhost:8000/api/docs
3. Check logs: `docker-compose logs -f`
4. Check environment variables in `.env`

---

## 🎉 Credits

Developed with ❤️ for Studio Management

**Tech Stack Credits:**
- Django Ninja - https://django-ninja.rest-framework.com/
- Next.js - https://nextjs.org/
- Tailwind CSS - https://tailwindcss.com/
- PostgreSQL - https://www.postgresql.org/
- Docker - https://www.docker.com/

---

**Ready to manage your studio like a pro! 🚀📸**
