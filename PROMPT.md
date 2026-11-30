# Prompt para o Claude rodar o Kriup

Abra o Claude Code nesta pasta e cole:

> Rode o Kriup neste computador para uma demonstração. Use só o Docker: confira se ele está instalado e rodando (se não estiver, me diga como instalar e pare). Depois rode `./start-demo.sh` (no Windows, `start-demo.cmd`), espere até http://localhost:3000/login responder e abra no navegador. Se a porta 3000 estiver ocupada, use `KRIUP_PORT` com outra porta livre. Se algo falhar, leia `docker compose -f docker-compose.demo.yml logs app`, corrija a causa e tente de novo. No fim, me passe o endereço e os logins do README (senha `kriup1234`). Não altere o código do projeto.
