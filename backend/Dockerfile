FROM php:8.4-cli

# Install system dependencies
RUN apt-get update && apt-get install -y \
    git unzip libonig-dev libxml2-dev libsqlite3-dev \
    && docker-php-ext-install mbstring xml pdo_sqlite

# Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Copy Laravel app
COPY . .

# Install dependencies
RUN composer install --no-dev --optimize-autoloader --no-interaction

# Prepare Laravel directories
RUN mkdir -p storage/framework/cache storage/framework/sessions storage/framework/views bootstrap/cache \
    && chmod -R 775 storage bootstrap/cache

# Render provides $PORT, default 10000
ENV PORT=10000

# Start Laravel
CMD php artisan serve --host=0.0.0.0 --port=$PORT