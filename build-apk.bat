@echo off
title GarageMeet - Build APK
color 0A

echo.
echo ========================================
echo    GARAGEMEET - GENERADOR DE APK
echo ========================================
echo.
echo Iniciando proceso de build...
echo.

REM Cambiar al directorio correcto
cd /d "%~dp0"

REM Verificar que estamos en el directorio correcto
echo Directorio actual: %CD%
echo.

REM Verificar que existe el archivo package.json
if not exist "package.json" (
    echo ERROR: No se encontro package.json
    echo Asegurate de que el archivo .bat este en la carpeta de la app
    pause
    exit /b 1
)

REM Verificar que EAS CLI esta instalado
echo Verificando EAS CLI...
call eas --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo EAS CLI no esta instalado. Instalando...
    call npm install -g @expo/cli eas-cli
    if errorlevel 1 (
        echo ERROR: No se pudo instalar EAS CLI
        pause
        exit /b 1
    )
)

echo.
echo ========================================
echo     INICIANDO BUILD DE APK
echo ========================================
echo.
echo Esto puede tomar 5-15 minutos...
echo Al finalizar recibiras un enlace de descarga
echo.

REM Ejecutar el build
call eas build --platform android --profile preview

REM Verificar resultado
if errorlevel 1 (
    echo.
    echo ========================================
    echo           BUILD FALLIDO
    echo ========================================
    echo.
    echo Revisa los errores mostrados arriba
    pause
    exit /b 1
) else (
    echo.
    echo ========================================
    echo         BUILD COMPLETADO
    echo ========================================
    echo.
    echo Tu APK esta lista para descargar!
    echo Revisa el enlace mostrado arriba
    echo.
)

echo.
echo Presiona cualquier tecla para cerrar...
pause >nul
