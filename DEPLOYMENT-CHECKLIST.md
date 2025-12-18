# Deployment Checklist

## Pre-Deployment

### Backend (Laravel)
- [ ] Run database migrations: `php artisan migrate`
- [ ] Seed test data if needed: `php artisan db:seed`
- [ ] Clear and cache config: `php artisan config:cache`
- [ ] Clear and cache routes: `php artisan route:cache`
- [ ] Optimize autoloader: `composer install --optimize-autoloader --no-dev`
- [ ] Set APP_ENV to 'production' in `.env`
- [ ] Set APP_DEBUG to 'false' in `.env`
- [ ] Generate new APP_KEY if needed: `php artisan key:generate`
- [ ] Configure production database credentials
- [ ] Set up proper file permissions
- [ ] Configure mail settings for production
- [ ] Set up queue worker if using queues

### Frontend (React)
- [ ] Update `.env` with production API URL
- [ ] Run production build: `npm run build`
- [ ] Test build locally: `npm run preview`
- [ ] Verify all assets load correctly
- [ ] Check bundle size: review `build/` folder
- [ ] Test on different browsers
- [ ] Test responsive design on mobile devices
- [ ] Verify camera permissions work on production domain

### Security
- [ ] Review CORS settings in `config/cors.php`
- [ ] Set secure session cookies (HTTPS only)
- [ ] Enable rate limiting on API routes
- [ ] Review and restrict API permissions
- [ ] Implement authentication for scanner users
- [ ] Set up HTTPS/SSL certificate
- [ ] Configure CSP headers
- [ ] Review file upload restrictions
- [ ] Set secure headers in web server config

## Deployment Options

### Option 1: Separate Deployments (Recommended for Development)

**Frontend (Vercel/Netlify)**
1. Push React app to Git repository
2. Connect to Vercel/Netlify
3. Set build command: `npm run build`
4. Set output directory: `build`
5. Configure environment variables
6. Deploy

**Backend (Laravel Server)**
1. Deploy Laravel to server (DigitalOcean, AWS, etc.)
2. Configure web server (Apache/Nginx)
3. Set up database
4. Configure environment variables
5. Run migrations
6. Set proper permissions

### Option 2: Unified Deployment (Laravel Serves React)

**Steps:**
1. Build React app:
   ```bash
   cd "110 figma"
   npm run build
   ```

2. Copy build files to Laravel public:
   ```bash
   # Create assets directory in public
   mkdir -p ../public/app
   
   # Copy build files
   cp -r build/* ../public/app/
   ```

3. Update Laravel routes to serve React:
   ```php
   // routes/web.php
   Route::get('/{any}', function () {
       return view('app');
   })->where('any', '.*');
   ```

4. Create view file:
   ```blade
   <!-- resources/views/app.blade.php -->
   <!DOCTYPE html>
   <html lang="en">
   <head>
       <meta charset="UTF-8">
       <meta name="viewport" content="width=device-width, initial-scale=1.0">
       <title>CSU Violation System</title>
       <link rel="stylesheet" href="{{ asset('app/assets/index.css') }}">
   </head>
   <body>
       <div id="root"></div>
       <script src="{{ asset('app/assets/index.js') }}"></script>
   </body>
   </html>
   ```

5. Deploy Laravel app with React build included

## Post-Deployment

### Testing
- [ ] Test API endpoints
- [ ] Test student lookup
- [ ] Test QR scanner functionality
- [ ] Test violation recording
- [ ] Test form validation
- [ ] Test error handling
- [ ] Test on different devices
- [ ] Test camera permissions
- [ ] Verify database connections
- [ ] Check email notifications work

### Monitoring
- [ ] Set up error logging
- [ ] Configure monitoring (Sentry, Rollbar, etc.)
- [ ] Set up uptime monitoring
- [ ] Configure backup system
- [ ] Set up database backups
- [ ] Monitor API response times
- [ ] Track error rates

### Documentation
- [ ] Update README with production URLs
- [ ] Document deployment process
- [ ] Create user manual
- [ ] Document API endpoints
- [ ] Create troubleshooting guide

## Production Environment Variables

### Frontend (.env)
```env
VITE_API_BASE_URL=https://your-domain.com/api
VITE_APP_URL=https://your-domain.com
```

### Backend (.env)
```env
APP_NAME="CSU Violation System"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://your-domain.com

DB_CONNECTION=mysql
DB_HOST=your-db-host
DB_PORT=3306
DB_DATABASE=production_db
DB_USERNAME=production_user
DB_PASSWORD=secure_password

MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@your-domain.com
```

## Web Server Configuration

### Nginx Configuration Example
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/IT110/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

### Apache Configuration Example
```apache
<VirtualHost *:80>
    ServerName your-domain.com
    DocumentRoot /path/to/IT110/public

    <Directory /path/to/IT110/public>
        AllowOverride All
        Require all granted
    </Directory>

    ErrorLog ${APACHE_LOG_DIR}/error.log
    CustomLog ${APACHE_LOG_DIR}/access.log combined
</VirtualHost>
```

## Rollback Plan

In case of issues:
1. Keep previous version backup
2. Document rollback steps
3. Test rollback procedure
4. Have database backup ready
5. Document known issues

## Performance Optimization

- [ ] Enable Laravel caching
- [ ] Configure Redis for sessions/cache
- [ ] Optimize database queries
- [ ] Enable gzip compression
- [ ] Configure CDN for static assets
- [ ] Implement lazy loading for images
- [ ] Minify and compress assets
- [ ] Enable browser caching

## Security Hardening

- [ ] Change default database port
- [ ] Disable directory listing
- [ ] Remove sensitive files (.env, .git)
- [ ] Implement rate limiting
- [ ] Set up firewall rules
- [ ] Configure fail2ban
- [ ] Regular security updates
- [ ] Implement CSRF protection
- [ ] Enable SQL injection protection

## Maintenance

- [ ] Schedule regular backups
- [ ] Plan for database maintenance
- [ ] Monitor disk space
- [ ] Review logs regularly
- [ ] Update dependencies periodically
- [ ] Test disaster recovery plan

---

**Note**: Always test deployment in staging environment before production!
