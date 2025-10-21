@echo off
cls
echo ========================================
echo    DUNG DOCKER CONTAINERS
echo ========================================
echo.

cd /d "%~dp0"

docker-compose -f docker-compose-simple.yml down

echo.
echo Da dung tat ca containers!
pause
