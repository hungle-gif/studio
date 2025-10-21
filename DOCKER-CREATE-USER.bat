@echo off
cls
echo ========================================
echo    TAO ADMIN USER (DOCKER)
echo ========================================
echo.

cd /d "%~dp0"

echo Nhap thong tin:
echo - Username: admin
echo - Email: (Enter de bo qua)
echo - Password: admin123
echo.

docker exec -it studio_backend python manage.py createsuperuser

echo.
echo Da tao xong!
pause
