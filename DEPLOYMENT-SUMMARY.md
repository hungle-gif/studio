# Deployment Summary - Studio Management Application

Tóm tắt các file Docker và deployment đã được tạo cho dự án Studio Management.

## Files Created

### Root Directory (D:\sửa lại studio)

1. **docker-compose.yml** (3.8 KB)
   - Orchestrates 4 services: postgres, redis, backend, frontend
   - Production configuration with health checks
   - Volume persistence for database and static files
   - Network configuration for inter-service communication

2. **docker-compose.dev.yml** (1.4 KB)
   - Development-specific configuration
   - Hot reload enabled for both backend and frontend
   - Source code mounted as volumes
   - Simplified setup without passwords

3. **.env** (896 bytes)
   - Environment variables template
   - Database, Redis, Django, JWT configurations
   - IMPORTANT: Change all passwords and secrets before production!

4. **.gitignore** (596 bytes)
   - Prevents committing sensitive files (.env)
   - Excludes Docker artifacts, Python cache, Node modules

5. **DOCKER-GUIDE.md** (This file)
   - Complete Docker deployment documentation
   - Troubleshooting guide
   - Production best practices

### Backend Directory (D:\sửa lại studio\backend)

1. **Dockerfile** (2.3 KB)
   - Multi-stage build: base → development → builder → production
   - Python 3.12-slim base image
   - Optimized layer caching
   - Non-root user for security
   - Health check configured
   - Gunicorn with 4 workers

2. **.dockerignore** (560 bytes)
   - Excludes unnecessary files from Docker build
   - Reduces image size and build time

3. **README.md** (8.5 KB)
   - Comprehensive backend documentation
   - API endpoints listing (7 major sections)
   - Setup instructions (local & Docker)
   - Development workflow guide
   - Testing instructions

4. **pytest.ini** (2.0 KB)
   - Pytest configuration with Django integration
   - Test markers for categorization (unit, integration, api, etc.)
   - Coverage settings (ready to enable)
   - 10 slowest tests tracking
   - Database reuse for faster tests

5. **.pre-commit-config.yaml** (3.8 KB)
   - 10 pre-commit hooks configured:
     - Black (code formatting)
     - isort (import sorting)
     - Flake8 (linting)
     - mypy (type checking)
     - Bandit (security)
     - Django-specific checks
     - General file checks

### Frontend Directory (D:\sửa lại studio\frontend)

1. **Dockerfile** (1.9 KB)
   - Multi-stage build: deps → builder → development → production
   - Node 20-alpine base image
   - Optimized for Next.js standalone output
   - Non-root user for security
   - Health check configured

2. **.dockerignore** (595 bytes)
   - Excludes Node modules, build artifacts
   - Reduces Docker context size

## Quick Start Guide

### 1. Initial Setup (First Time Only)

```bash
# Navigate to project directory
cd "D:\sửa lại studio"

# Configure environment (IMPORTANT!)
notepad .env
# Change all passwords and secret keys!

# Build images
docker-compose build
```

### 2. Start Application

```bash
# Production mode
docker-compose up -d

# Development mode (with hot reload)
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up

# View logs
docker-compose logs -f
```

### 3. Initialize Database

```bash
# Run migrations
docker-compose exec backend python manage.py migrate

# Create admin user
docker-compose exec backend python manage.py createsuperuser

# Load initial data (if any)
# docker-compose exec backend python manage.py loaddata initial_data.json
```

### 4. Access Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/api/docs
- **Database**: localhost:5432 (studio_user / studio_password)
- **Redis**: localhost:6379

### 5. Stop Application

```bash
# Stop services
docker-compose down

# Stop and remove volumes (CAUTION: Deletes all data!)
docker-compose down -v
```

## Service Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Studio Network                        │
│                                                          │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐          │
│  │ Frontend │───>│ Backend  │───>│PostgreSQL│          │
│  │ Next.js  │    │  Django  │    │    DB    │          │
│  │  :3000   │    │  :8000   │    │  :5432   │          │
│  └──────────┘    └─────┬────┘    └──────────┘          │
│                        │                                 │
│                        v                                 │
│                  ┌──────────┐                           │
│                  │  Redis   │                           │
│                  │  Cache   │                           │
│                  │  :6379   │                           │
│                  └──────────┘                           │
└─────────────────────────────────────────────────────────┘
```

## Key Features Implemented

### Docker Compose Services

1. **PostgreSQL 16 Alpine**
   - Persistent volume: `postgres_data`
   - Health check: `pg_isready`
   - UTF-8 encoding
   - Port: 5432

2. **Redis 7 Alpine**
   - Persistent volume: `redis_data`
   - AOF persistence enabled
   - Password protected
   - Health check: ping
   - Port: 6379

3. **Django Backend**
   - Gunicorn WSGI server (4 workers, 2 threads)
   - Auto-migration on startup
   - Static files collection
   - Health check endpoint: /api/health/
   - Depends on: postgres, redis
   - Port: 8000

4. **Next.js Frontend**
   - Production-optimized build
   - Environment variable injection
   - Health check on root path
   - Depends on: backend
   - Port: 3000

### Backend Docker Features

- **Multi-stage build** (4 stages)
  - Base: System dependencies
  - Development: Dev tools included
  - Builder: Compile dependencies
  - Production: Minimal runtime

- **Security**
  - Non-root user (UID 1000)
  - No unnecessary packages
  - Minimal attack surface

- **Optimization**
  - Layer caching
  - pip cache disabled
  - Clean APT cache

### Development Tools

1. **Pre-commit Hooks** (10 tools)
   - Code quality enforcement
   - Auto-formatting
   - Security scanning
   - Type checking

2. **Pytest Configuration**
   - Django integration
   - Coverage reporting
   - Test categorization
   - Parallel execution ready

3. **Hot Reload**
   - Backend: Django runserver
   - Frontend: Next.js dev server
   - Volume mounts for live updates

## Environment Variables Reference

### Required Variables

```env
# Database (Change these!)
POSTGRES_DB=studio_db
POSTGRES_USER=studio_user
POSTGRES_PASSWORD=CHANGE_ME_STRONG_PASSWORD

# Redis (Change this!)
REDIS_PASSWORD=CHANGE_ME_REDIS_PASSWORD

# Django (Change these!)
SECRET_KEY=CHANGE_ME_LONG_RANDOM_STRING_50_CHARS
JWT_SECRET_KEY=CHANGE_ME_JWT_SECRET

# Application
DEBUG=False  # Set to True only for development
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com
```

### Optional Variables

```env
JWT_ALGORITHM=HS256
JWT_EXPIRATION_DAYS=7
STUDIO_NAME=Studio Manager
FIXED_MONTHLY_RENT=20700000
```

## API Endpoints Summary

Backend exposes 7 major API sections:

1. **System** - Health checks
2. **Authentication** - Login, register, JWT tokens
3. **Employees** - CRUD operations, assignments
4. **Projects** - Project management, completion tracking
5. **Packages** - Service packages
6. **Partners** - Partner relationships
7. **Salaries** - Salary calculations, payment tracking
8. **Finance** - Financial reports, dashboards

Full documentation: http://localhost:8000/api/docs

## Common Commands

### Docker Commands

```bash
# Build specific service
docker-compose build backend
docker-compose build frontend

# Restart service
docker-compose restart backend

# View service logs
docker-compose logs -f backend
docker-compose logs --tail=100 backend

# Execute command in container
docker-compose exec backend python manage.py shell
docker-compose exec postgres psql -U studio_user -d studio_db
docker-compose exec redis redis-cli

# Check service status
docker-compose ps

# Resource usage
docker stats
```

### Django Commands

```bash
# Migrations
docker-compose exec backend python manage.py makemigrations
docker-compose exec backend python manage.py migrate
docker-compose exec backend python manage.py showmigrations

# User management
docker-compose exec backend python manage.py createsuperuser
docker-compose exec backend python manage.py changepassword username

# Static files
docker-compose exec backend python manage.py collectstatic --noinput

# Shell
docker-compose exec backend python manage.py shell
docker-compose exec backend python manage.py dbshell

# Tests
docker-compose exec backend pytest
docker-compose exec backend pytest --cov=apps
```

### Database Commands

```bash
# Backup database
docker-compose exec -T postgres pg_dump -U studio_user studio_db > backup.sql

# Restore database
docker-compose exec -T postgres psql -U studio_user studio_db < backup.sql

# Access database
docker-compose exec postgres psql -U studio_user -d studio_db
```

## Security Checklist

Before deploying to production:

- [ ] Change all default passwords in `.env`
- [ ] Generate strong `SECRET_KEY` and `JWT_SECRET_KEY`
- [ ] Set `DEBUG=False`
- [ ] Configure proper `ALLOWED_HOSTS`
- [ ] Configure proper `CORS_ALLOWED_ORIGINS`
- [ ] Enable HTTPS with SSL certificates
- [ ] Set up regular database backups
- [ ] Configure firewall rules
- [ ] Review and update security settings
- [ ] Enable logging and monitoring
- [ ] Add rate limiting
- [ ] Configure email for error notifications

## Troubleshooting Quick Reference

| Issue | Solution |
|-------|----------|
| Port already in use | Change port in `docker-compose.yml` or stop conflicting service |
| Database connection error | Check `DATABASE_URL`, verify postgres is running |
| Redis connection error | Check `REDIS_URL`, verify redis is running |
| Static files not loading | Run `collectstatic` command |
| Migration conflicts | Run `migrate --fake` or reset migrations |
| Container keeps restarting | Check logs: `docker-compose logs <service>` |
| Out of disk space | Clean Docker: `docker system prune -a` |
| Permission denied | Check volume permissions, run as correct user |

## Performance Tuning

### Backend (Gunicorn)

```bash
# Optimal workers: (2 x CPU cores) + 1
# Current: 4 workers, 2 threads per worker
# Handles: 4 x 2 = 8 concurrent requests

# Modify in docker-compose.yml:
command: gunicorn config.wsgi:application \
  --workers 4 \
  --threads 2 \
  --timeout 60 \
  --max-requests 1000 \
  --max-requests-jitter 50
```

### Database Connection Pooling

```python
# In settings.py
DATABASES = {
    'default': {
        'CONN_MAX_AGE': 600,  # 10 minutes
        'OPTIONS': {
            'connect_timeout': 10,
        }
    }
}
```

### Redis Caching

Already configured in `REDIS_URL`. Use in views:

```python
from django.core.cache import cache

# Set cache
cache.set('key', 'value', timeout=300)

# Get cache
value = cache.get('key')
```

## Next Steps

1. **Review and customize** environment variables in `.env`
2. **Install pre-commit hooks**: `docker-compose exec backend pre-commit install`
3. **Write tests** for your application
4. **Set up CI/CD** pipeline (GitHub Actions, GitLab CI, etc.)
5. **Configure monitoring** (Prometheus, Grafana, Sentry)
6. **Set up SSL/TLS** for production
7. **Configure backup strategy**
8. **Review security settings**

## Additional Documentation

- Full deployment guide: `DOCKER-GUIDE.md`
- Backend API documentation: `backend/README.md`
- Project structure: `project-structure-guide.md`
- Setup guide: `SETUP-GUIDE.md`

## Support

For issues or questions:
- Check logs: `docker-compose logs -f`
- Review documentation in `DOCKER-GUIDE.md`
- Check Django documentation: https://docs.djangoproject.com/
- Check Docker documentation: https://docs.docker.com/

---

**Created**: 2025-10-12
**Docker Compose Version**: 3.8
**Services**: PostgreSQL 16, Redis 7, Django 5.0, Next.js (Node 20)
