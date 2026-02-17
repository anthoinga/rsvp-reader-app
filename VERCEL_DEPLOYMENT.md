# Vercel Deployment Guide - RSVP Reader

## 🚀 Quick Deployment Steps

Your app is ready to deploy! Follow these steps:

---

## Method 1: Automated Script (Recommended)

### Step 1: Run Deployment Script
```bash
./deploy-vercel.sh
```

This will:
1. ✅ Verify your build works
2. ✅ Deploy to Vercel preview
3. ✅ Provide next steps

### Step 2: Add Environment Variable
After deployment, add your API key:
```bash
vercel env add ANTHROPIC_API_KEY
```

When prompted:
1. **Environment Variable Value**: Paste your API key (from `.env.local`)
2. **Which Environments?**: Select "Production, Preview, Development" (press space to select all)

### Step 3: Deploy to Production
```bash
vercel --prod
```

**Done!** Your app is live! 🎉

---

## Method 2: Manual Step-by-Step

### Step 1: Verify Build
```bash
npm run build
```

Expected output: `✓ Compiled successfully`

### Step 2: Deploy Preview
```bash
vercel
```

Answer the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Select your team (elsaqramusho-2860s-projects)
- **Link to existing project?** → No
- **What's your project's name?** → `rsvp-reader` (or press Enter for default)
- **In which directory is your code located?** → `./ ` (press Enter)
- **Want to modify settings?** → No

Wait for deployment... ⏳

You'll get a preview URL like: `https://rsvp-reader-xxxx.vercel.app`

### Step 3: Test Preview Deployment
Open the preview URL in your browser.

**You'll see an error** because the API key isn't configured yet. That's expected!

### Step 4: Add Environment Variable

#### Option A: Using CLI
```bash
vercel env add ANTHROPIC_API_KEY
```

Paste your API key when prompted, then select all environments.

#### Option B: Using Dashboard
1. Go to https://vercel.com/dashboard
2. Find your project: **rsvp-reader**
3. Click **Settings** → **Environment Variables**
4. Add new variable:
   - **Key**: `ANTHROPIC_API_KEY`
   - **Value**: Your API key (from `.env.local`)
   - **Environments**: Check all (Production, Preview, Development)
5. Click **Save**

### Step 5: Redeploy with Environment Variable
```bash
vercel --prod
```

This deploys to production with your API key configured.

### Step 6: Get Your Production URL
After deployment completes, you'll see:
```
✅ Production: https://rsvp-reader.vercel.app
```

**Your app is live!** 🎉

---

## Verification Checklist

After deployment, verify everything works:

### 1. Check Health Endpoint
```bash
curl https://your-app.vercel.app/api/health
```

Expected response:
```json
{
  "status": "ok",
  "apiKeyConfigured": true,
  "environment": "production"
}
```

### 2. Test in Browser
1. Open your production URL
2. Type a message and press Enter
3. Verify the RSVP reader displays the response

### 3. Check Vercel Dashboard
1. Go to https://vercel.com/dashboard
2. Click on your project
3. Check **Deployments** tab
4. Should show "Ready" status

---

## Getting Your API Key (Reminder)

Your API key is in `.env.local`:
```bash
cat .env.local | grep ANTHROPIC_API_KEY
```

Copy the value (everything after `=`):
```
ANTHROPIC_API_KEY=sk-ant-api03-xxxxxxxxxx
                  ^^^ Copy from here to the end
```

---

## Troubleshooting

### Issue: "API Key Not Configured" Error

**Solution:**
```bash
# Add environment variable
vercel env add ANTHROPIC_API_KEY

# Redeploy
vercel --prod
```

### Issue: Build Fails on Vercel

**Check logs:**
```bash
vercel logs
```

**Common fixes:**
- Ensure `npm run build` works locally first
- Check for TypeScript errors: `npx tsc --noEmit`
- Verify all dependencies are in `package.json`

### Issue: Can't Find Project on Vercel Dashboard

1. Go to https://vercel.com/dashboard
2. Check you're in the right team/account
3. Look for project name: **rsvp-reader**

### Issue: Preview Works But Production Doesn't

**Likely cause:** Environment variable not set for production

**Solution:**
```bash
# Add env var to production
vercel env add ANTHROPIC_API_KEY production

# Redeploy
vercel --prod
```

---

## Vercel CLI Cheat Sheet

### Deployment Commands
```bash
# Preview deployment
vercel

# Production deployment
vercel --prod

# Deploy specific branch
vercel --prod --branch main
```

### Environment Variables
```bash
# Add new environment variable
vercel env add ANTHROPIC_API_KEY

# List all environment variables
vercel env ls

# Remove environment variable
vercel env rm ANTHROPIC_API_KEY
```

### Project Management
```bash
# List all projects
vercel projects ls

# Remove current project
vercel remove rsvp-reader

# Pull environment variables locally
vercel env pull
```

### Logs & Debugging
```bash
# View recent logs
vercel logs

# View logs for specific deployment
vercel logs [deployment-url]

# Follow logs in real-time
vercel logs -f
```

---

## Custom Domain (Optional)

### Add Your Own Domain

1. Go to Vercel Dashboard → Your Project → **Settings** → **Domains**
2. Click **Add Domain**
3. Enter your domain (e.g., `rsvp-reader.com`)
4. Follow DNS configuration instructions
5. Wait for DNS propagation (5-30 minutes)

### Using Vercel Subdomain

Your app automatically gets: `https://rsvp-reader.vercel.app`

You can customize the project name during deployment or in:
**Settings** → **General** → **Project Name**

---

## Deployment Configuration

Your `vercel.json` is already configured:
```json
{
  "buildCommand": "npm run build",
  "framework": "nextjs",
  "regions": ["iad1"]
}
```

**Regions:**
- `iad1` = Washington, D.C., USA (East Coast)
- Change if your users are primarily elsewhere

**Other regions:**
- `sfo1` = San Francisco, USA (West Coast)
- `lhr1` = London, UK (Europe)
- `hnd1` = Tokyo, Japan (Asia)

---

## Continuous Deployment (Optional)

### Connect to GitHub

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/rsvp-reader.git
git push -u origin main
```

2. In Vercel Dashboard:
   - Go to your project
   - **Settings** → **Git** → **Connect Git Repository**
   - Select your GitHub repo

3. Now every push to `main` auto-deploys! 🚀

---

## Environment Variables Reference

### Required
- `ANTHROPIC_API_KEY` - Your Anthropic Claude API key

### Optional
- `NEXT_PUBLIC_APP_URL` - Your app's URL (auto-detected by Vercel)
- `NODE_ENV` - Set to `production` by Vercel automatically

---

## Cost Estimation

### Vercel Hosting
- **Hobby Plan (Free):**
  - 100GB bandwidth/month
  - Unlimited deployments
  - Perfect for personal projects

- **Pro Plan ($20/month):**
  - 1TB bandwidth/month
  - Team collaboration
  - Priority support

### Anthropic API
- **Claude Haiku:** ~$0.00025 per 1K tokens
- **Estimated:** $2-5/month for moderate usage

**Total Cost:** Free - $25/month depending on usage

---

## Production Best Practices

### 1. Set Up Error Monitoring
```bash
npm install @vercel/analytics
```

Add to `src/app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 2. Add Rate Limiting (Already Configured)
Your app already has rate limiting (5 req/min per IP).

For production, consider:
- Increasing limits for authenticated users
- Using Redis for distributed rate limiting
- Implementing user-based quotas

### 3. Monitor Usage
- Check Vercel Analytics dashboard
- Monitor Anthropic API usage: https://console.anthropic.com/usage
- Set up budget alerts in Anthropic console

### 4. Set Up Alerts
```bash
vercel notifications add
```

Get notified about:
- Deployment failures
- Build errors
- High traffic

---

## Quick Command Reference

```bash
# 🚀 DEPLOY
vercel                    # Preview deployment
vercel --prod            # Production deployment

# 🔑 ENVIRONMENT VARIABLES
vercel env add           # Add env variable
vercel env ls            # List env variables
vercel env pull          # Pull env to local

# 📊 MONITORING
vercel logs              # View logs
vercel domains ls        # List domains
vercel projects ls       # List projects

# 🔧 MANAGEMENT
vercel alias             # Set up alias
vercel remove            # Remove project
vercel link              # Link local to Vercel project
```

---

## Success! 🎉

After following these steps, your RSVP Reader will be:
- ✅ Live on the internet
- ✅ Accessible from anywhere
- ✅ Auto-scaled by Vercel
- ✅ Monitored and maintained

**Share your app:** Send the URL to friends and colleagues!

**Next Steps:**
1. See ROADMAP.md for future features
2. Set up custom domain (optional)
3. Connect to GitHub for auto-deployment
4. Monitor usage and costs

---

**Need Help?**
- Vercel Docs: https://vercel.com/docs
- Vercel Support: support@vercel.com
- Check deployment logs: `vercel logs`

**Last Updated:** February 17, 2026
