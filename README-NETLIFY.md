# Netlify Deployment Configuration

## Environment Variables for Netlify

In your Netlify dashboard (https://app.netlify.com/projects/lawsyde/overview), go to:
**Site settings → Environment variables**

Add these variables:

```
REACT_APP_SUPABASE_URL=https://bdgndykyphrkkvswdsql.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJkZ25keWt5cGhya2t2c3dkc3FsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU2MTEzMjYsImV4cCI6MjA3MTE4NzMyNn0._tgh8b9OU5FqBWDPpiHUj7gc7P8XTKYmADLurOyZlOg
```

## Build Settings

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** 18 or higher

## Domain Configuration

If you want to use lawsyde.com:
1. Go to Domain settings in Netlify
2. Add custom domain: `lawsyde.com`
3. Follow Netlify's DNS instructions
4. Update your domain registrar's DNS to point to Netlify

## Deployment

Your netlify.toml file is already configured for React Router with proper redirects.

The app will automatically deploy when you push changes to your connected repository.