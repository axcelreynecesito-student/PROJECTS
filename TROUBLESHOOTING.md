# Troubleshooting: Blank Scanner Page

If you're seeing a blank page at `http://localhost:8000/scanner`, follow these steps:

## Step 1: Check if Servers are Running

Open **TWO separate terminal windows**:

### Terminal 1 - Laravel Server
```bash
php artisan serve
```
Should show: `Laravel development server started: http://127.0.0.1:8000`

### Terminal 2 - Vite Dev Server
```bash
npm run dev
```
Should show: `VITE v7.x.x  ready in xxx ms` and `➜  Local:   http://localhost:5173/`

**Both must be running at the same time!**

## Step 2: Clear All Caches

```bash
php artisan view:clear
php artisan cache:clear
php artisan config:clear
php artisan route:clear
```

## Step 3: Check Browser Console

1. Open `http://localhost:8000/scanner`
2. Press **F12** to open Developer Tools
3. Go to the **Console** tab
4. Look for any **red error messages**

Common errors:
- `Failed to fetch` - Vite dev server not running
- `Cannot find module` - Missing dependencies
- `React is not defined` - React not loading

## Step 4: Check Network Tab

1. Open Developer Tools (F12)
2. Go to **Network** tab
3. Refresh the page
4. Look for:
   - `main.jsx` or `main-[hash].js` - Should load with status 200
   - Any files with status 404 (not found)

## Step 5: Verify Vite Connection

Check if Vite is accessible:
- Open: `http://localhost:5173/`
- Should show Vite's default page or connection error

## Step 6: Rebuild Everything

```bash
# Stop all servers (Ctrl+C)

# Rebuild frontend
npm run build

# Clear caches
php artisan view:clear
php artisan cache:clear

# Start Laravel
php artisan serve

# In another terminal, start Vite
npm run dev
```

## Step 7: Test with Simple Page

Visit: `http://localhost:8000/scanner-test`

This test page will show you if:
- HTML is loading ✅
- React is mounting ❌ (if you see error message)

## Quick Fix: Use Production Build

If dev mode isn't working, use production build:

```bash
# Build for production
npm run build

# Start Laravel only (no Vite needed)
php artisan serve
```

Then visit: `http://localhost:8000/scanner`

## Still Not Working?

1. **Check `.env` file:**
   ```
   APP_ENV=local
   APP_DEBUG=true
   ```

2. **Verify file permissions:**
   - All files should be readable
   - `storage/` and `bootstrap/cache/` should be writable

3. **Check PHP/Node versions:**
   ```bash
   php -v  # Should be 8.2+
   node -v # Should be 18+
   ```

4. **View page source:**
   - Right-click on blank page → "View Page Source"
   - Check if `@vite()` directive generated script tags

## Common Issues

### Issue: "Vite manifest not found"
**Solution:** Run `npm run build` or `npm run dev`

### Issue: "Cannot GET /scanner"
**Solution:** Check routes with `php artisan route:list --path=scanner`

### Issue: Page loads but is white
**Solution:** React isn't mounting - check browser console for errors

