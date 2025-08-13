@echo off
title GarageMeet - Build APK Production
color 0C

echo.
echo ========================================
echo   GARAGEMEET - BUILD DE PRODUCCION
echo ========================================
echo.
echo ATENCION: Este build es para Google Play Store
echo No es instalable directamente en dispositivos
echo.
echo Para APK instalable, usa: build-apk.bat
echo.

set /p confirm="¿Continuar con build de produccion? (S/N): "
if /i not "%confirm%"=="S" (
    echo Build cancelado
    pause
    exit /b 0
)

echo.
echo Iniciando build de produccion...
echo.

REM Cambiar al directorio correcto
cd /d "%~dp0"

REM Verificar que estamos en el directorio correcto
if not exist "package.json" (
    echo ERROR: No se encontro package.json
    pause
    exit /b 1
)

echo.
echo ========================================
echo     INICIANDO BUILD DE PRODUCCION
echo ========================================
echo.
echo Esto puede tomar 10-20 minutos...
echo.

REM Ejecutar el build de produccion
call eas build --platform android --profile production

if errorlevel 1 (
    echo.
    echo ========================================
    echo           BUILD FALLIDO
    echo ========================================
    echo.
    pause
    exit /b 1
) else (
    echo.
    echo ========================================
    echo    BUILD DE PRODUCCION COMPLETADO
    echo ========================================
    echo.
    echo Archivo AAB listo para Google Play Store
    echo.
)

pause
