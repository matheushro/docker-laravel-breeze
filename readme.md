# Estudo Docker — Laravel + Nginx + MySQL

Este projeto é **de estudo** de Docker no ambiente de desenvolvimento, o objetivo é configurar uma aplicação Laravel com Nginx, Image Magick, Next.JS e MySQL usando Docker Compose.

## Como rodar localmente

1. **Clonar repositório:**

```bash
git clone <url-do-repositorio>
cd <pasta-do-projeto>
```

2. **Criar .env do Laravel:**

```bash
cp backend/.env.example backend/.env
```

Edite o `.env` e defina:

```env
DB_CONNECTION=mysql
DB_HOST=mysql_db
DB_PORT=3306
DB_DATABASE=docker_laravel_breeze_app
DB_USERNAME=root
DB_PASSWORD=secret
```

3. **Criar .env.local do Next.JS:**

```bash
cp frontend/.env.example frontend/.env.local
```

Edite o `.env.local` e defina:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8080
```


4. **Subir containers:**

```bash
docker compose up -d --build
```

5. **Instalar dependências e configurar Laravel:**

```bash
docker compose exec app bash
composer install
php artisan key:generate
php artisan migrate
php artisan storage:link
exit
```

65. **Acessar aplicação:**

- Abra no navegador: [**http://localhost:3000**](http://localhost:3000)

## Comandos úteis

```bash
# Parar containers
docker compose stop

# Subir containers
docker compose up -d

# Reconstruir containers
docker compose build --no-cache

# Derrubar containers
docker compose down

# Derrubar containers e volumes (apaga banco)
docker compose down -v
```

