FROM php:8.3-fpm-alpine

# Для Alpine используем apk вместо apt-get
RUN apk update && apk add --no-cache \
    curl \
    libpng-dev \
    libjpeg-turbo-dev \
    freetype-dev \
    libzip-dev \
    oniguruma-dev \
    libxml2-dev \
    zip \
    unzip

# Компиляция расширений (для Alpine нужно конфигурировать gd)
RUN docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j$(nproc) \
    pdo pdo_mysql mbstring exif pcntl bcmath gd zip

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# В Alpine команда adduser немного отличается
RUN adduser -D -u 1000 -G www-data app && \
    chown -R app:www-data /var/www/html && \
    chmod -R 775 /var/www/html

USER app
WORKDIR /var/www/html

COPY --chown=app:www-data composer.json composer.lock ./
RUN composer install --optimize-autoloader --no-scripts --no-progress

COPY --chown=app:www-data . .

RUN mkdir -p storage/framework/{sessions,views,cache} storage/logs bootstrap/cache && \
    chmod -R 775 storage bootstrap/cache

EXPOSE 9000

CMD ["php-fpm"]