@echo off
rem Builds and starts the Kriup demo with Docker, then opens it in the browser.
cd /d "%~dp0"
if "%KRIUP_PORT%"=="" set KRIUP_PORT=3000
docker info >nul 2>&1
if errorlevel 1 (
  echo O Docker nao esta rodando. Abra o Docker Desktop e rode de novo.
  pause
  exit /b 1
)
docker compose -f docker-compose.demo.yml up --build -d
if errorlevel 1 (
  pause
  exit /b 1
)
echo Esperando o Kriup subir...
set /a tries=0
:wait
set /a tries+=1
if %tries% gtr 90 (
  echo Demorou demais. Veja o log: docker compose -f docker-compose.demo.yml logs app
  pause
  exit /b 1
)
curl -fsS http://localhost:%KRIUP_PORT%/login >nul 2>&1
if errorlevel 1 (
  timeout /t 2 /nobreak >nul
  goto wait
)
echo.
echo Kriup no ar: http://localhost:%KRIUP_PORT%/login
echo Senha de todas as contas: kriup1234
echo   produtor@kriup.test  aluno@kriup.test  coprodutor@kriup.test  suporte@kriup.test
echo Para desligar: docker compose -f docker-compose.demo.yml down
start "" http://localhost:%KRIUP_PORT%/login
pause
