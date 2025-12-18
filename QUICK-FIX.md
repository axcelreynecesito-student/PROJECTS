# Quick Fix for Blank Scanner Page

## Immediate Solution

**You need TWO terminal windows running:**

### Terminal 1:
```bash
php artisan serve
```
Wait until you see: `Laravel development server started`

### Terminal 2:
```bash
npm run dev
```
Wait until you see: `➜  Local:   http://localhost:5173/`

**Then refresh your browser at `http://localhost:8000/scanner`**

---

## Alternative: Use Production Build (No Vite Needed)

If the above doesn't work, use production build:

```bash
# Build the frontend
npm run build

# Start Laravel only
php artisan serve
```

Then visit: `http://localhost:8000/scanner`

---

## Check Browser Console

1. Open `http://localhost:8000/scanner`
2. Press **F12**
3. Go to **Console** tab
4. Look for red errors

**Tell me what errors you see!**

