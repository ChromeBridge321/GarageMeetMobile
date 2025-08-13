@echo off
echo Iniciando GarageMeet Mobile App...
echo.

cd /d "c:\Users\Ismae\OneDrive\Escritorio\Nueva carpeta (2)\GarageMeet-Mobile-App\GarageMeetMobile"

echo Directorio actual: %cd%
echo.

echo Instalando dependencias...
call npm install

echo.
echo Iniciando servidor de desarrollo...
call npm start

pause
