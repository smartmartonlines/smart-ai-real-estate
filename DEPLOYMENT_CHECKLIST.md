# 🚀 Smart AI Deployment Checklist

## Pre-Deployment (Development)

### Code Quality
- [ ] All imports are correct
- [ ] No console.log() statements left in code
- [ ] TypeScript errors resolved (npm run build with no errors)
- [ ] No unused variables or dependencies
- [ ] Code formatted consistently

### Testing
- [ ] Image verification works with sample photos
- [ ] Property tools calculator functions correctly
- [ ] All pages load without errors
- [ ] Mobile responsive design works
- [ ] Links navigate correctly
- [ ] Forms submit properly
- [ ] Authentication flows work (signup, login, logout)

### Security
- [ ] `.env` file added to `.gitignore`
- [ ] No API keys in code
- [ ] No passwords in repository
- [ ] HTTPS enforced in production config
- [ ] CORS properly configured
- [ ] Sensitive data not logged

### Performance
- [ ] Bundle size acceptable (check: npm run build)
- [ ] Images optimized
- [ ] No large dependencies loaded on homepage
- [ ] Lazy loading implemented for heavy components

---

## Environment Variables Setup

### For Development (.env)
```bash
# Mandatory
VITE_OPENROUTER_API_KEY=sk-or-v1-xxxx
VITE_COMPANY_PHONE=+1 (440) 941-8002
VITE_COMPANY_EMAIL=Luxedge.dev@gmail.com

# Optional
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
VITE_GOOGLE_MAPS_API_KEY=your_key
```

### For Production (Vercel)
- [ ] Add all environment variables in Vercel dashboard
- [ ] Use production API keys (not development)
- [ ] Enable "Automatically expose System Environment Variables"
- [ ] Set `NODE_ENV=production`

---

## GitHub Repository Setup

- [ ] Repository created: `your-org/repo-name`
- [ ] Code pushed to main branch
- [ ] `.gitignore` includes: `.env`, `node_modules`, `.output`, `dist`
- [ ] README.md contains setup instructions
- [ ] Branches: main (production), dev (development)
- [ ] Branch protection rules enabled for main

### Repository Files Needed
- [ ] .gitignore
- [ ] README.md
- [ ] package.json
- [ ] tsconfig.json
- [ ] vite.config.ts
- [ ] INTEGRATIONS.md (documentation)

---

## Vercel Deployment

### 1. Project Setup
- [ ] Visit https://vercel.com
- [ ] Sign in with GitHub
- [ ] Import this repository
- [ ] Select your GitHub organization/account

### 2. Build Settings
```
Framework: Vite
Build Command: npm run build
Output Directory: .output
Install Command: npm install
```

### 3. Environment Variables
- [ ] Add all variables from `.env.example`
- [ ] Use production API keys
- [ ] Test that deployment succeeds

### 4. Domains & DNS
- [ ] Add your domain (yourcompany.com)
- [ ] Configure DNS records at domain registrar
- [ ] SSL certificate auto-enabled
- [ ] Test HTTPS access

### 5. Post-Deployment Testing
- [ ] Homepage loads
- [ ] All pages accessible
- [ ] Images load from CDN
- [ ] API calls work (verify with network tab)
- [ ] No 404 errors
- [ ] Mobile works on different devices

---

## Database Setup (Supabase)

- [ ] Create Supabase project
- [ ] Create tables (users, properties, images, submissions)
- [ ] Add RLS (Row Level Security) policies
- [ ] Enable real-time (if needed)
- [ ] Create storage buckets for images
- [ ] Set up authentication providers
- [ ] Add environment variables to Vercel

### Database Tables
```sql
-- Verify these tables exist
SELECT * FROM users;
SELECT * FROM properties;
SELECT * FROM images;
SELECT * FROM submissions;
```

---

## API & Services

### OpenRouter AI
- [ ] Account created and funded
- [ ] API key generated
- [ ] Test verification with sample image
- [ ] Add to Vercel environment variables
- [ ] Monitor usage and costs

### Google Maps (Optional)
- [ ] API key created
- [ ] Maps JavaScript API enabled
- [ ] Key restricted to your domain
- [ ] Add to Vercel environment variables

### SendGrid (Optional)
- [ ] Account created
- [ ] Sender email verified
- [ ] API key generated
- [ ] Test email sending
- [ ] Add to Vercel environment variables

---

## SSL/TLS Certificate

- [ ] HTTPS enabled
- [ ] Certificate auto-renewable
- [ ] Test SSL: https://www.sslshopper.com/ssl-checker.html
- [ ] No mixed content warnings (all resources HTTPS)

---

## DNS Configuration

### For yourcompany.com:
```
Type: A
Name: @
Value: 76.76.19.0
TTL: 3600

Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

- [ ] DNS records added at registrar
- [ ] DNS propagation complete (wait 24-48 hours)
- [ ] Verify with: `nslookup yourcompany.com`

---

## Monitoring & Analytics

- [ ] Google Analytics set up
- [ ] Vercel Analytics enabled (https://vercel.com/analytics)
- [ ] Error tracking configured
- [ ] Performance monitoring active
- [ ] Alert notifications configured

### Key Metrics to Monitor
- [ ] Page load time
- [ ] Error rate
- [ ] API response time
- [ ] Image verification success rate
- [ ] User conversion funnel

---

## Security Audit

- [ ] Run security scan: `npm audit`
- [ ] Check for vulnerabilities
- [ ] Review API key permissions
- [ ] Test CORS security
- [ ] Verify no sensitive data exposed
- [ ] Check HTTP headers (X-Frame-Options, CSP)

---

## Performance Optimization

- [ ] Image optimization complete
- [ ] CSS minified
- [ ] JavaScript minified
- [ ] Fonts optimized (Google Fonts)
- [ ] Cache headers configured
- [ ] CDN caching working

### Check Performance
```bash
npm run build
# Check .output folder size
du -sh .output
```

---

## Content & Branding

- [ ] Logo updated: Logo appears correctly
- [ ] Company name: "Smart AI" (verified)
- [ ] Contact info: Phone & email correct
- [ ] Terms of Service added (if needed)
- [ ] Privacy Policy added (if needed)
- [ ] Footer information updated

---

## Final Verification (48 Hours Before Launch)

### Functionality Tests
- [ ] Sign up → Verify email → Login
- [ ] Upload property photos
- [ ] Photos get verified within 30 seconds
- [ ] Get AI valuation
- [ ] View dashboard
- [ ] Admin can access admin panel
- [ ] All tools work correctly

### Browser Compatibility
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile browsers (iOS Safari, Chrome)

### Performance Metrics
- [ ] Lighthouse score > 80
- [ ] First Contentful Paint < 2s
- [ ] Largest Contentful Paint < 3s
- [ ] Cumulative Layout Shift < 0.1

### API Limits
- [ ] OpenRouter rate limiting configured
- [ ] Database connection pooling working
- [ ] Error handling for API failures

---

## Launch Day Checklist

### Morning Of
- [ ] Final backup of database
- [ ] All team members notified
- [ ] Support team briefed on new features
- [ ] Monitoring active (Vercel dashboard open)

### Go Live
- [ ] DNS records verified
- [ ] SSL working
- [ ] All services accessible
- [ ] Smoke tests passed

### Post-Launch (First 24 Hours)
- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Respond to user feedback
- [ ] Have rollback plan ready
- [ ] Monitor API usage and costs

---

## Post-Launch Maintenance

### Daily
- [ ] Check error logs
- [ ] Monitor API response times
- [ ] Verify backup completion

### Weekly
- [ ] Review analytics
- [ ] Check user feedback
- [ ] Update documentation
- [ ] Security patches applied

### Monthly
- [ ] Full database backup
- [ ] Performance review
- [ ] Cost analysis
- [ ] Plan next features

---

## Rollback Plan

If issues occur:

1. **Option A - Revert to Previous Commit**
   ```bash
   git revert <commit-hash>
   git push origin main
   # Vercel will auto-redeploy
   ```

2. **Option B - Change Vercel Environment**
   - Go to Vercel Dashboard
   - Click "Deployments"
   - Select previous working deployment
   - Click "Promote to Production"

---

## Support & Escalation

| Issue | Action | Contact |
|-------|--------|---------|
| API Key error | Check Vercel env vars | OpenRouter support |
| Database down | Use Supabase backup | Supabase support |
| High error rate | Check Vercel logs | Vercel support |
| Performance slow | Check CDN cache | Vercel support |
| Domain issues | Check DNS records | Domain registrar |

---

## Sign-Off

- [ ] **Developer**: _________________ Date: _____
- [ ] **QA**: _________________ Date: _____
- [ ] **Manager**: _________________ Date: _____

---

## Useful Links

- 🔗 Vercel Dashboard: https://vercel.com/dashboard
- 🔗 Supabase Console: https://app.supabase.io
- 🔗 GitHub Repository: https://github.com/your-org/repo
- 🔗 Domain Registrar: [your-registrar]
- 🔗 Google Analytics: https://analytics.google.com
- 🔗 OpenRouter Dashboard: https://openrouter.ai/account/api-keys

---

**Created**: May 17, 2026  
**For**: Smart AI Real Estate Platform  
**Version**: 1.0
