@echo off
cls
echo ========================================
echo    XEM LOGS
echo ========================================
echo.

cd /d "%~dp0"

echo Nhan Ctrl+C de thoat
echo.

docker-compose -f docker-compose-simple.yml logs -f
