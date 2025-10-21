@echo off
cls
echo ========================================
echo    KHOI DONG DU AN VOI DOCKER
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] Dung cac container cu (neu co)...
docker-compose -f docker-compose-simple.yml down 2>nul

echo.
echo [2/3] Build va start containers...
echo (Lan dau se mat 5-10 phut de download va build)
echo.
docker-compose -f docker-compose-simple.yml up -d --build

echo.
echo [3/3] Cho containers khoi dong...
timeout /t 10 /nobreak >nul

echo.
echo ========================================
echo    DANG CHAY!
echo ========================================
echo.
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:3000
echo.
echo Xem logs:
docker-compose -f docker-compose-simple.yml logs -f

pause
