# HƯỚNG DẪN CẤU TRÚC DỰ ÁN FULL-STACK

## 📋 TỔNG QUAN DỰ ÁN

### Công nghệ sử dụng:
- **Backend**: Python 3.12, Django Ninja
- **Frontend**: Next.js 15, React 19, TypeScript (strict mode), Tailwind CSS
- **Database**: PostgreSQL 16 (UUID cho tất cả ID), Redis (cache)
- **Testing**: Pytest (Backend), Vitest + Playwright (Frontend)
- **Container**: Docker, Docker Compose

---

## 🔧 PHẦN 1: BACKEND (DJANGO NINJA)

### 1.1. Cấu trúc thư mục Backend

```
my_api_project/
├── .env                          # Biến môi trường
├── .env.example                  # Template môi trường
├── .gitignore                    # Git ignore
├── requirements.txt              # Dependencies Python
├── requirements-dev.txt          # Dev dependencies
├── manage.py                     # Django management
├── README.md                     # Documentation
├── docker-compose.yml            # Docker compose config
├── Dockerfile                    # Docker config
├── pytest.ini                    # Pytest config
├── .pre-commit-config.yaml       # Pre-commit hooks
│
├── config/                       # Cấu hình chính
│   ├── __init__.py
│   ├── settings/
│   │   ├── __init__.py
│   │   ├── base.py              # Settings cơ bản
│   │   ├── development.py       # Settings dev
│   │   ├── production.py        # Settings production
│   │   └── testing.py           # Settings test
│   ├── urls.py                  # URL configuration
│   ├── wsgi.py                  # WSGI application
│   └── asgi.py                  # ASGI application
│
├── api/                         # API core
│   ├── __init__.py
│   ├── main.py                  # API instance chính
│   ├── router.py                # Đăng ký routers
│   ├── middleware.py            # Custom middlewares
│   ├── exceptions.py            # Global exception handlers
│   └── dependencies.py          # Common dependencies
│
├── apps/                        # Các module ứng dụng
│   ├── __init__.py
│   └── [module_name]/           # Mỗi module theo pattern này
│       ├── __init__.py          # Định nghĩa package
│       ├── models.py            # ORM models (Django ORM)
│       ├── schemas.py           # Pydantic schemas
│       ├── api.py               # API endpoints (GET, POST, PUT, DELETE)
│       ├── services.py          # Business logic
│       ├── permissions.py       # Module permissions
│       ├── filters.py           # Query filters
│       ├── tests/               # Unit tests
│       │   ├── __init__.py
│       │   ├── test_api.py      # Test endpoints
│       │   ├── test_services.py # Test business logic
│       │   ├── test_models.py   # Test models
│       │   └── factories.py     # Test data factories
│       └── migrations/          # Database migrations
│
└── tests/                       # Integration tests
    ├── __init__.py
    ├── conftest.py              # Pytest fixtures
    ├── test_integration.py
    ├── test_authentication.py
    ├── fixtures/
    │   ├── __init__.py
    │   └── api_data.json
    └── utils/
        ├── __init__.py
        └── test_helpers.py
```

### 1.2. Quy tắc phát triển Backend

#### Cấu trúc Module (apps/[module_name]/)
- **models.py**: Định nghĩa ORM models, tất cả ID sử dụng UUID
- **schemas.py**: Pydantic schemas cho request/response validation
- **api.py**: Khai báo endpoints với Django Ninja Router
- **services.py**: Logic nghiệp vụ, tách biệt khỏi API layer
- **permissions.py**: Xử lý phân quyền module
- **filters.py**: Query filters cho GET requests
- **tests/**: Chứa toàn bộ test cases của module

#### Naming Conventions
- Models: PascalCase (VD: `ProductOrder`, `CustomerProfile`)
- Schemas: PascalCase + suffix (VD: `ProductCreate`, `OrderUpdate`, `CustomerRead`)
- Services: snake_case (VD: `create_order()`, `update_inventory()`)
- API endpoints: RESTful URLs (VD: `/api/products/`, `/api/orders/{id}`)

---

## 💻 PHẦN 2: FRONTEND (NEXT.JS 15)

### 2.1. Cấu trúc thư mục Frontend

```
my-app/
├── app/                         # App Router (Next.js 15)
│   ├── (marketing)/            # Marketing routes group
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── (dashboard)/            # Dashboard routes (auth required)
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── settings/page.tsx
│   ├── api/                    # Route Handlers
│   │   ├── hello/route.ts
│   │   └── revalidate/route.ts
│   ├── actions.ts              # Server Actions
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
│
├── components/
│   ├── ui/                     # Reusable UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   └── card.tsx
│   ├── theme-provider.tsx      # Theme context
│   └── navbar.tsx              # Layout components
│
├── stores/                      # State management (Zustand)
│   └── theme.store.ts
│
├── lib/                         # Utilities & helpers
│   ├── utils.ts                # Common utilities (cn, format)
│   ├── fetcher.ts              # API client wrapper
│   ├── auth.ts                 # Auth helpers
│   └── validators.ts           # Zod/Yup schemas
│
├── public/                      # Static assets
├── styles/
│   └── globals.css             # Global styles
│
├── middleware.ts               # Route protection
├── next.config.mjs
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── .eslintrc.json
├── .prettierrc
├── .env.example
├── vitest.config.ts
├── playwright.config.ts
└── package.json
```

### 2.2. Cấu hình Frontend

#### Package Manager
```bash
# Sử dụng pnpm (khuyến nghị)
pnpm dlx create-next-app@latest my-app --ts --eslint --app --src-dir false --tailwind --import-alias "@/*"
```

#### Dependencies cốt lõi
```bash
pnpm add lucide-react zustand @tanstack/react-query
pnpm add -D @types/node vitest @playwright/test
```

#### TypeScript Config (tsconfig.json)
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "baseUrl": ".",
    "paths": { "@/*": ["./*"] }
  }
}
```

### 2.3. Quy tắc phát triển Frontend

#### Component Structure
- **Server Components**: Mặc định cho mọi component
- **Client Components**: Chỉ khi cần state/interaction (thêm "use client")
- **Server Actions**: Xử lý form submissions
- **Route Handlers**: API endpoints nội bộ

#### Naming Conventions
- Components: PascalCase (VD: `ProductCard`, `UserProfile`)
- Hooks: camelCase với prefix "use" (VD: `useAuth`, `useTheme`)
- Utilities: camelCase (VD: `formatDate`, `parseJson`)
- Types/Interfaces: PascalCase với prefix "I" hoặc "T" (VD: `IUser`, `TProduct`)

---

## 🗄️ PHẦN 3: DATABASE & INFRASTRUCTURE

### 3.1. Docker Compose Configuration

```yaml
version: '3.9'

services:
  # PostgreSQL 16
  postgres:
    image: postgres:16-alpine
    container_name: project_postgres
    environment:
      POSTGRES_DB: project_db
      POSTGRES_USER: project_user
      POSTGRES_PASSWORD: project_password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./init.sql:/docker-entrypoint-initdb.d/init.sql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U project_user"]
      interval: 10s
      timeout: 5s
      retries: 5

  # Redis Cache
  redis:
    image: redis:7-alpine
    container_name: project_redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    command: redis-server --appendonly yes
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  # Backend API
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: project_backend
    environment:
      DATABASE_URL: postgresql://project_user:project_password@postgres:5432/project_db
      REDIS_URL: redis://redis:6379
      DJANGO_SETTINGS_MODULE: config.settings.development
    ports:
      - "8000:8000"
    volumes:
      - ./backend:/app
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    command: python manage.py runserver 0.0.0.0:8000

  # Frontend
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: project_frontend
    environment:
      NEXT_PUBLIC_API_URL: http://backend:8000
    ports:
      - "3000:3000"
    volumes:
      - ./frontend:/app
      - /app/node_modules
      - /app/.next
    depends_on:
      - backend
    command: pnpm dev

volumes:
  postgres_data:
  redis_data:
```

### 3.2. Database Schema Guidelines

#### UUID Implementation
```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Example table with UUID
CREATE TABLE products (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

#### Django Model với UUID
```python
import uuid
from django.db import models

class BaseModel(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        abstract = True
```

---

## 🚀 PHẦN 4: DEVELOPMENT WORKFLOW

### 4.1. Khởi động dự án

```bash
# Clone repository
git clone <repository-url>
cd project

# Khởi động services với Docker
docker-compose up -d

# Backend setup
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser

# Frontend setup
cd ../frontend
pnpm install
pnpm dev
```

### 4.2. Development Scripts

#### Backend
```bash
# Run development server
python manage.py runserver

# Run tests
pytest

# Create migration
python manage.py makemigrations

# Apply migrations
python manage.py migrate
```

#### Frontend
```bash
# Development
pnpm dev

# Build production
pnpm build

# Run production
pnpm start

# Testing
pnpm test        # Unit tests
pnpm e2e         # E2E tests
pnpm lint        # Linting
pnpm typecheck   # Type checking
```

### 4.3. Git Workflow

```bash
# Branch naming
feature/[feature-name]
fix/[bug-description]
chore/[task-description]

# Commit message format
[type]: [description]

# Types:
# feat: New feature
# fix: Bug fix
# docs: Documentation
# style: Code style
# refactor: Code refactoring
# test: Testing
# chore: Maintenance
```

---

## 📝 PHẦN 5: BEST PRACTICES

### 5.1. Backend Best Practices
1. **Separation of Concerns**: Tách biệt logic nghiệp vụ (services) khỏi API layer
2. **Schema Validation**: Sử dụng Pydantic cho mọi input/output
3. **Error Handling**: Centralized exception handling trong api/exceptions.py
4. **Testing**: Viết test cho mọi endpoint và service function
5. **Security**: Implement authentication, authorization, rate limiting

### 5.2. Frontend Best Practices
1. **Server-First**: Ưu tiên Server Components
2. **Data Fetching**: Sử dụng Server Actions cho mutations
3. **State Management**: Zustand cho global state, React Query cho server state
4. **Type Safety**: Strict TypeScript, no any
5. **Performance**: Dynamic imports, image optimization, font optimization

### 5.3. Database Best Practices
1. **UUID Usage**: Tất cả primary keys sử dụng UUID
2. **Indexing**: Index foreign keys và fields thường query
3. **Migrations**: Không edit migration files đã apply
4. **Caching**: Sử dụng Redis cho frequently accessed data
5. **Backup**: Regular database backups

---

## 📚 PHẦN 6: DEPLOYMENT CHECKLIST

### Production Ready Checklist
- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] Static files collected (Django)
- [ ] Next.js production build
- [ ] SSL certificates configured
- [ ] Security headers implemented
- [ ] Rate limiting configured
- [ ] Monitoring setup (Sentry, etc.)
- [ ] Backup strategy implemented
- [ ] CI/CD pipeline configured

---

## 🔗 QUICK REFERENCE

### API Endpoint Pattern
```
GET    /api/[resource]/          # List
POST   /api/[resource]/          # Create
GET    /api/[resource]/{id}/     # Detail
PUT    /api/[resource]/{id}/     # Update
DELETE /api/[resource]/{id}/     # Delete
```

### Environment Variables
```env
# Backend
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
REDIS_URL=redis://localhost:6379
SECRET_KEY=your-secret-key
DEBUG=False

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=Your App Name
```

---

**LƯU Ý CHO CLAUDE**: Khi code theo hướng dẫn này, hãy tuân thủ:
1. Cấu trúc thư mục đã định nghĩa
2. Naming conventions cho từng phần
3. Sử dụng UUID cho tất cả ID trong database
4. Tách biệt concerns trong backend (models, schemas, services, api)
5. Ưu tiên Server Components trong frontend
6. Viết tests cho mọi chức năng quan trọng