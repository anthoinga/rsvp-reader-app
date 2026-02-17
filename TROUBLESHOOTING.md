# Troubleshooting Guide - RSVP Reader App

## ✅ API is Working!

Your API is correctly configured and responding. Here's how to verify and troubleshoot issues:

---

## Quick Health Check

### 1. Check API Health Endpoint
```bash
curl http://localhost:3000/api/health
```

**Expected Response:**
```json
{
  "status": "ok",
  "apiKeyConfigured": true,
  "apiKeyPrefix": "sk-ant-api...",
  "environment": "development",
  "timestamp": "2026-02-17T19:00:00.000Z"
}
```

### 2. Test Chat Endpoint
```bash
curl -X POST 'http://localhost:3000/api/chat' \
  -H 'Content-Type: application/json' \
  -d '{"query":"Hello!","language":"en"}'
```

**Expected Response:**
```json
{
  "response": "Hello! How can I help you today?",
  "tokensUsed": 25
}
```

---

## Common Issues & Solutions

### Issue 1: "Failed to get response" Error

**Possible Causes:**
1. Development server not running
2. Browser console errors
3. Network issues
4. CORS problems

**Solution:**
```bash
# Restart the development server
npm run dev

# Open browser to http://localhost:3000
# Open browser console (F12) and check for errors
# Try sending a message
```

### Issue 2: Rate Limit Exceeded

**Error Message:** "Rate limit exceeded"

**Solution:**
The app limits 5 requests per minute per IP by default. Wait 60 seconds or adjust the rate limit:

Edit `src/app/api/chat/route.ts` line 45:
```typescript
// Increase from 5 to 10 requests per minute
if (!rateLimit(ip, 10, 60000)) {
```

### Issue 3: API Key Not Loading

**Symptoms:**
- Health check shows `apiKeyConfigured: false`
- 401/403 authentication errors

**Solution:**
```bash
# Verify .env.local exists
cat .env.local

# Should show:
# ANTHROPIC_API_KEY=sk-ant-api03-...

# Restart dev server to load new env vars
npm run dev
```

### Issue 4: TypeScript Errors

**Solution:**
```bash
# Check for type errors
npx tsc --noEmit

# Fix any errors shown
# Restart dev server
npm run dev
```

### Issue 5: Module Not Found Errors

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Restart dev server
npm run dev
```

### Issue 6: Build Fails

**Solution:**
```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build

# If successful, restart dev
npm run dev
```

---

## Debugging in Browser

### 1. Open Developer Tools
- **Chrome/Edge**: Press `F12` or `Cmd+Option+I` (Mac)
- **Firefox**: Press `F12` or `Cmd+Option+I` (Mac)
- **Safari**: Enable Dev Menu first, then `Cmd+Option+I`

### 2. Check Console Tab
Look for error messages like:
- ❌ `Failed to fetch` - Server not running
- ❌ `429` - Rate limit exceeded
- ❌ `401/403` - API key issues
- ❌ `500` - Server error (check terminal logs)

### 3. Check Network Tab
1. Send a message in the app
2. Look for `/api/chat` request
3. Check Status Code:
   - ✅ `200` - Success
   - ❌ `400` - Bad request (query missing)
   - ❌ `429` - Rate limited
   - ❌ `500` - Server error

4. Click on the request → Preview/Response tab to see the actual response

---

## Verifying .env.local Configuration

### Correct Format
```bash
# AI Service - NO QUOTES, NO SPACES AROUND =
ANTHROPIC_API_KEY=sk-ant-api03-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Application (optional)
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### Common Mistakes
❌ **Wrong:** `ANTHROPIC_API_KEY = "sk-ant..."`
✅ **Right:** `ANTHROPIC_API_KEY=sk-ant...`

❌ **Wrong:** `ANTHROPIC_API_KEY='sk-ant...'`
✅ **Right:** `ANTHROPIC_API_KEY=sk-ant...`

❌ **Wrong:** File named `.env` instead of `.env.local`
✅ **Right:** File must be named `.env.local`

### Verify API Key Format
Anthropic API keys should:
- Start with `sk-ant-api03-`
- Be approximately 100-108 characters long
- Contain only alphanumeric characters and hyphens

---

## Testing from Command Line

### Test Health Endpoint
```bash
curl http://localhost:3000/api/health
```

### Test Chat Endpoint with Custom Query
```bash
curl -X POST 'http://localhost:3000/api/chat' \
  -H 'Content-Type: application/json' \
  -d '{"query":"What is RSVP reading?","language":"en"}'
```

### Test with Error (Missing Query)
```bash
curl -X POST 'http://localhost:3000/api/chat' \
  -H 'Content-Type: application/json' \
  -d '{"language":"en"}'

# Expected: {"error":"Query required"}
```

---

## Advanced Debugging

### Enable Verbose Logging

Edit `src/app/api/chat/route.ts`, add logging:
```typescript
export async function POST(request: NextRequest) {
  console.log('=== API Request Start ===');
  console.log('Headers:', Object.fromEntries(request.headers));

  try {
    const body = await request.json();
    console.log('Body:', body);

    // ... rest of the code

    console.log('=== API Request Success ===');
    return NextResponse.json({ response: responseText, tokensUsed });
  } catch (error: any) {
    console.error('=== API Request Error ===');
    console.error('Error:', error);
    console.error('Stack:', error.stack);
    return NextResponse.json({ error: 'Unable to process request' }, { status: 500 });
  }
}
```

### Check Server Logs
```bash
# View live server logs
tail -f /tmp/nextjs-dev.log

# Or check terminal where you ran `npm run dev`
```

---

## Environment Variables Not Loading?

### Restart Required
Environment variables are loaded when the Next.js server starts. After editing `.env.local`:

```bash
# Stop the server (Ctrl+C in terminal)
# Restart
npm run dev
```

### Verify Variables Are Loaded
Create a test API route to check:

`src/app/api/test-env/route.ts`:
```typescript
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    hasApiKey: !!process.env.ANTHROPIC_API_KEY,
    keyPrefix: process.env.ANTHROPIC_API_KEY?.slice(0, 10) || 'NOT_SET',
  });
}
```

Then test:
```bash
curl http://localhost:3000/api/test-env
```

---

## API Key Validation

### Test Your API Key Directly with Anthropic
```bash
# Replace YOUR_KEY with your actual API key
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: YOUR_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "content-type: application/json" \
  -d '{
    "model": "claude-3-haiku-20240307",
    "max_tokens": 50,
    "messages": [{"role": "user", "content": "Hi"}]
  }'
```

**Expected:** JSON response with Claude's message
**If Error:** Your API key is invalid, get a new one from https://console.anthropic.com/

---

## Browser-Specific Issues

### Safari
- Enable "Disable Cross-Origin Restrictions" in Develop menu
- Clear cache: `Cmd+Option+E`

### Chrome/Edge
- Check if extensions are blocking requests
- Try incognito mode
- Clear cache: `Cmd+Shift+Delete` (Mac) or `Ctrl+Shift+Delete` (Windows)

### Firefox
- Check Enhanced Tracking Protection settings
- Try private window
- Clear cache: `Cmd+Shift+Delete` (Mac) or `Ctrl+Shift+Delete` (Windows)

---

## Still Having Issues?

### 1. Collect Debug Information
```bash
# System info
node --version
npm --version

# Check if server is running
curl -I http://localhost:3000

# Check API health
curl http://localhost:3000/api/health

# Check .env.local (without exposing key)
cat .env.local | head -1
```

### 2. Check These Files
- ✅ `.env.local` exists in project root
- ✅ `src/app/api/chat/route.ts` exists
- ✅ `src/app/api/health/route.ts` exists
- ✅ `node_modules/@anthropic-ai/sdk` installed

### 3. Fresh Install
```bash
# Complete clean reinstall
rm -rf node_modules package-lock.json .next
npm install
npm run build
npm run dev
```

---

## Quick Checklist ✅

Before asking for help, verify:
- [ ] Development server is running (`npm run dev`)
- [ ] `.env.local` file exists in project root
- [ ] API key is in correct format (starts with `sk-ant-api03-`)
- [ ] No quotes around API key in `.env.local`
- [ ] Server restarted after editing `.env.local`
- [ ] Health endpoint returns `apiKeyConfigured: true`
- [ ] Browser console shows no errors (F12)
- [ ] Tested in incognito/private window
- [ ] Node version is 18+ (`node --version`)

---

## Success! 🎉

If you see this in the health check:
```json
{
  "status": "ok",
  "apiKeyConfigured": true
}
```

And the chat endpoint responds with a message, **your API is working perfectly!**

The issue is likely:
1. Browser cache (clear it)
2. Frontend error (check console)
3. Network issue (check browser Network tab)

---

## Getting Help

### Browser Console Errors
1. Open DevTools (F12)
2. Go to Console tab
3. Copy any red error messages
4. Include them when asking for help

### Network Errors
1. Open DevTools (F12)
2. Go to Network tab
3. Try sending a message
4. Click on the `/api/chat` request
5. Check Status, Headers, and Response tabs
6. Include details when asking for help

---

**Last Updated:** February 17, 2026
**Status:** API Verified Working ✅
