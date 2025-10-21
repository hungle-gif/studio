# Docker Deployment Guide

Complete guide for deploying the Studio Management application using Docker and Docker Compose.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Configuration](#configuration)
- [Development Mode](#development-mode)
- [Production Deployment](#production-deployment)
- [Service Management](#service-management)
- [Troubleshooting](#troubleshooting)

## Prerequisites

- Docker 24.0+
- Docker Compose 2.20+
- At least 4GB RAM available for containers
- 10GB free disk space

## Quick Start

### 1. Clone and Setup

```bash
cd "D:\sửa lại studio"
```

### 2. Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your configuration
# IMPORTANT: Change all passwords and secret keys!
```

### 3. Start Services

```bash
# Production mode
docker-compose up -d

# View logs
docker-compose logs -f
```

### 4. Initialize Database

```bash
# Run migrations
docker-compose exec backend python manage.py migrate

# Create superuser
docker-compose exec backend python manage.py createsuperuser

# Collect static files
docker-compose exec backend python manage.py collectstatic --noinput
```

### 5. Access Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/api/docs
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## Configuration

### Environment Variables

Edit `.env` file with your configuration:

```env
# Database
POSTGRES_DB=studio_db
POSTGRES_USER=studio_user
POSTGRES_PASSWORD=CHANGE_ME_STRONG_PASSWORD

# Redis
REDIS_PASSWORD=CHANGE_ME_REDIS_PASSWORD

# Django
SECRET_KEY=CHANGE_ME_LONG_RANDOM_STRING_50_CHARS_MINIMUM
DEBUG=False
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com

# JWT
JWT_SECRET_KEY=CHANGE_ME_JWT_SECRET
JWT_EXPIRATION_DAYS=7

# CORS
CORS_ALLOWED_ORIGINS=https://yourdomain.com

# Application
STUDIO_NAME=Your Studio Name
FIXED_MONTHLY_RENT=20700000
```

### Generate Secure Keys

```bash
# Generate SECRET_KEY
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"

# Generate JWT_SECRET_KEY
openssl rand -base64 32
```

## Development Mode

Use development configuration for local development with hot reload:

```bash
# Start in development mode
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up

# Or use the shorthand
docker-compose -f docker-compose.dev.yml up
```

### Development Features

- Hot reload for both backend and frontend
- Debug mode enabled
- Source code mounted as volumes
- Easier log access
- No password on Redis

### Development Commands

```bash
# Run Django shell
docker-compose exec backend python manage.py shell

# Run tests
docker-compose exec backend pytest

# Run migrations
docker-compose exec backend python manage.py makemigrations
docker-compose exec backend python manage.py migrate

# Install new Python package
docker-compose exec backend pip install package-name
# Then rebuild: docker-compose build backend

# Install new npm package
docker-compose exec frontend npm install package-name
# Then rebuild: docker-compose build frontend
```

## Production Deployment

### 1. Prepare Production Environment

```bash
# Set production environment variables
nano .env

# Ensure DEBUG=False
# Set strong passwords
# Configure proper ALLOWED_HOSTS and CORS_ALLOWED_ORIGINS
```

### 2. Build Production Images

```bash
# Build all services
docker-compose build --no-cache

# Or build specific service
docker-compose build backend
docker-compose build frontend
```

### 3. Start Production Services

```bash
# Start all services
docker-compose up -d

# Check service status
docker-compose ps

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

### 4. Initialize Production Database

```bash
# Run migrations
docker-compose exec backend python manage.py migrate

# Create superuser
docker-compose exec backend python manage.py createsuperuser

# Collect static files
docker-compose exec backend python manage.py collectstatic --noinput
```

### 5. SSL/TLS Configuration (Optional)

For production, add Nginx reverse proxy with SSL:

```yaml
# Add to docker-compose.yml
nginx:
  image: nginx:alpine
  ports:
    - "80:80"
    - "443:443"
  volumes:
    - ./nginx/nginx.conf:/etc/nginx/nginx.conf
    - ./nginx/ssl:/etc/nginx/ssl
    - static_volume:/var/www/static
    - media_volume:/var/www/media
  depends_on:
    - backend
    - frontend
```

## Service Management

### Start/Stop Services

```bash
# Start all services
docker-compose up -d

# Start specific service
docker-compose up -d postgres redis

# Stop all services
docker-compose down

# Stop and remove volumes (CAUTION: Deletes data!)
docker-compose down -v

# Restart specific service
docker-compose restart backend

# Restart all services
docker-compose restart
```

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend

# Last 100 lines
docker-compose logs --tail=100 backend

# Since specific time
docker-compose logs --since 2024-01-01T12:00:00 backend
```

### Execute Commands

```bash
# Django management commands
docker-compose exec backend python manage.py <command>

# Shell access
docker-compose exec backend bash
docker-compose exec frontend sh

# Database access
docker-compose exec postgres psql -U studio_user -d studio_db

# Redis CLI
docker-compose exec redis redis-cli
```

### Update Services

```bash
# Pull latest images
docker-compose pull

# Rebuild and restart
docker-compose up -d --build

# Update specific service
docker-compose up -d --build backend
```

### Database Backup and Restore

```bash
# Backup database
docker-compose exec -T postgres pg_dump -U studio_user studio_db > backup_$(date +%Y%m%d_%H%M%S).sql

# Restore database
docker-compose exec -T postgres psql -U studio_user studio_db < backup_20240101_120000.sql

# Backup with Docker volume
docker run --rm \
  --volumes-from studio_postgres \
  -v $(pwd):/backup \
  alpine tar czf /backup/postgres_backup.tar.gz /var/lib/postgresql/data
```

## Health Checks

### Check Service Health

```bash
# All services status
docker-compose ps

# Backend health
curl http://localhost:8000/api/health/

# Frontend health
curl http://localhost:3000/

# PostgreSQL health
docker-compose exec postgres pg_isready -U studio_user

# Redis health
docker-compose exec redis redis-cli ping
```

### Resource Usage

```bash
# View resource usage
docker stats

# View specific container
docker stats studio_backend studio_frontend
```

## Troubleshooting

### Common Issues

#### 1. Port Already in Use

```bash
# Find process using port
netstat -ano | findstr :8000

# Stop the process or change port in docker-compose.yml
```

#### 2. Database Connection Error

```bash
# Check PostgreSQL is running
docker-compose ps postgres

# Check PostgreSQL logs
docker-compose logs postgres

# Verify DATABASE_URL
docker-compose exec backend env | grep DATABASE_URL

# Test connection
docker-compose exec backend python manage.py dbshell
```

#### 3. Redis Connection Error

```bash
# Check Redis is running
docker-compose ps redis

# Test Redis connection
docker-compose exec redis redis-cli ping

# Check Redis logs
docker-compose logs redis
```

#### 4. Migration Errors

```bash
# Reset migrations (CAUTION: Development only!)
docker-compose exec backend python manage.py migrate --fake app_name zero
docker-compose exec backend python manage.py migrate app_name

# Force fake initial migration
docker-compose exec backend python manage.py migrate --fake-initial
```

#### 5. Static Files Not Loading

```bash
# Collect static files
docker-compose exec backend python manage.py collectstatic --noinput

# Check volume permissions
docker-compose exec backend ls -la /app/staticfiles
```

#### 6. Frontend Build Errors

```bash
# Clear Next.js cache
docker-compose exec frontend rm -rf .next

# Rebuild frontend
docker-compose build --no-cache frontend
docker-compose up -d frontend
```

#### 7. Container Keeps Restarting

```bash
# Check logs for errors
docker-compose logs backend

# Check container events
docker events --filter container=studio_backend

# Inspect container
docker inspect studio_backend
```

### Clean Slate Reset

If you need to start fresh (CAUTION: Deletes all data!):

```bash
# Stop and remove containers, volumes, and networks
docker-compose down -v

# Remove images
docker-compose down --rmi all

# Clean Docker system
docker system prune -a --volumes

# Start fresh
docker-compose up -d
```

### Performance Optimization

```bash
# Limit container resources in docker-compose.yml
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '2'
          memory: 1G
        reservations:
          cpus: '1'
          memory: 512M

# Optimize PostgreSQL
  postgres:
    command: postgres -c shared_buffers=256MB -c max_connections=200
```

## Monitoring

### Production Monitoring Setup

Add monitoring services to docker-compose.yml:

```yaml
# Prometheus
prometheus:
  image: prom/prometheus
  ports:
    - "9090:9090"
  volumes:
    - ./prometheus.yml:/etc/prometheus/prometheus.yml

# Grafana
grafana:
  image: grafana/grafana
  ports:
    - "3001:3000"
  environment:
    GF_SECURITY_ADMIN_PASSWORD: admin
```

## Best Practices

1. **Security**
   - Never commit `.env` file
   - Use strong passwords
   - Keep images updated
   - Run containers as non-root user

2. **Backups**
   - Regular database backups
   - Backup volumes before updates
   - Test restore procedures

3. **Updates**
   - Test updates in development first
   - Update one service at a time
   - Keep rollback plan ready

4. **Resources**
   - Monitor resource usage
   - Set appropriate limits
   - Scale services as needed

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Django Deployment Checklist](https://docs.djangoproject.com/en/stable/howto/deployment/checklist/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

## Support

For issues or questions, contact: your-email@example.com
