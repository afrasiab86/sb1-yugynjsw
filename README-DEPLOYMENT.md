# Netlify Deployment Guide

## Environment Variables Setup

After deploying to Netlify, you need to configure these environment variables in your Netlify dashboard:

### Required Variables:
1. Go to your Netlify site dashboard
2. Navigate to Site Settings → Environment Variables
3. Add these variables:

```
VITE_SUPABASE_URL=your-actual-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-actual-supabase-anon-key
```

### Getting Your Supabase Credentials:
1. Go to your Supabase project dashboard
2. Click on Settings → API
3. Copy your Project URL and anon/public key
4. Add them to Netlify's environment variables

### Custom Domain Setup (lawsyde.com):
1. In Netlify dashboard, go to Domain Settings
2. Click "Add custom domain"
3. Enter `lawsyde.com`
4. Follow Netlify's DNS instructions
5. Update your GoDaddy DNS settings to point to Netlify

## Build Settings:
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 18 or higher

Your netlify.toml file is already configured correctly for React Router.