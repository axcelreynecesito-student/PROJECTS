# How to Fix the "can't detect preamble" Error

## The Issue
The error "@vitejs/plugin-react can't detect preamble" appears when the React plugin can't properly detect the React imports.

## Solution

**The production build works fine!** The error only happens in development mode.

### Option 1: Use Production Build (Easiest - No Dev Server Needed)

1. **Stop any running `npm run dev` processes** (Press Ctrl+C in the terminal running it)

2. **Build the frontend:**
   ```bash
   npm run build
   ```

3. **Start only Laravel:**
   ```bash
   php artisan serve
   ```

4. **Visit:** `http://localhost:8000/scanner`

This should work without any errors!

---

### Option 2: Fix Development Mode

If you need the dev server for hot reload:

1. **Stop the current dev server** (if running):
   - Find the terminal running `npm run dev`
   - Press `Ctrl+C` to stop it

2. **Clear node_modules and reinstall:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Clear Laravel caches:**
   ```bash
   php artisan view:clear
   php artisan cache:clear
   php artisan config:clear
   ```

4. **Restart dev server:**
   ```bash
   npm run dev
   ```

5. **In another terminal, start Laravel:**
   ```bash
   php artisan serve
   ```

---

## Recommended: Use Production Build

Since the production build works perfectly, I recommend using it:

```bash
# Build once
npm run build

# Start Laravel
php artisan serve
```

No dev server needed! The scanner will work at `http://localhost:8000/scanner`.

