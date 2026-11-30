#!/bin/sh
# Builds and starts the Kriup demo with Docker, then opens it in the browser.
set -e
cd "$(dirname "$0")"
PORT="${KRIUP_PORT:-3000}"
if ! docker info >/dev/null 2>&1; then
	echo "O Docker não está rodando. Abra o Docker (Docker Desktop ou colima) e rode de novo."
	exit 1
fi
docker compose -f docker-compose.demo.yml up --build -d
echo "Esperando o Kriup subir..."
i=0
until curl -fsS "http://localhost:$PORT/login" >/dev/null 2>&1; do
	i=$((i + 1))
	if [ "$i" -gt 90 ]; then
		echo "Demorou demais. Veja o log: docker compose -f docker-compose.demo.yml logs app"
		exit 1
	fi
	sleep 2
done
URL="http://localhost:$PORT/login"
echo
echo "Kriup no ar: $URL"
echo "Senha de todas as contas: kriup1234"
echo "  produtor@kriup.test  aluno@kriup.test  coprodutor@kriup.test  suporte@kriup.test"
echo "Para desligar: docker compose -f docker-compose.demo.yml down"
(open "$URL" || xdg-open "$URL") >/dev/null 2>&1 || true
