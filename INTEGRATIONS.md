# Smart AI - Integration Setup Guide

## Overview
This guide helps you integrate your Smart AI real estate platform with external services to enable advanced features like AI verification, database management, and deployment.

## 1. OpenRouter AI Integration (Image Verification)

### Why?
- Enables AI-powered image verification for property photos
- Detects AI-generated images and ensures photo authenticity
- Provides confidence scoring for image matching

### Setup Steps:
1. Visit [openrouter.ai](https://openrouter.ai)
2. Create a free account
3. Go to API Keys section
4. Copy your API key
5. Add to `.env`:
   ```
   VITE_OPENROUTER_API_KEY=sk-or-v1-xxxxx
   ```

### Features:
- Free tier available for testing
- Supports multiple vision models
- Real-time image analysis
- AI generation detection

---

## 2. Supabase Integration (Database & Auth)

### Why?
- Manage client data, properties, and submissions
- User authentication and profiles
- Real-time database synchronization

### Setup Steps:
1. Visit [supabase.io](https://supabase.io)
2. Create a new project
3. In Project Settings → API:
   - Copy `Project URL` → `VITE_SUPABASE_URL`
   - Copy `anon public` key → `VITE_SUPABASE_ANON_KEY`
4. Create database tables for:
   - Users
   - Properties
   - Submissions
   - Images

### Database Schema:
```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE,
  phone TEXT,
  created_at TIMESTAMP
);

-- Properties
CREATE TABLE properties (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  address TEXT,
  city TEXT,
  state TEXT,
  zip TEXT,
  beds INTEGER,
  baths FLOAT,
  sqft INTEGER,
  condition TEXT,
  created_at TIMESTAMP
);

-- Images
CREATE TABLE images (
  id UUID PRIMARY KEY,
  property_id UUID REFERENCES properties(id),
  url TEXT,
  category TEXT,
  verification_status TEXT,
  confidence FLOAT,
  created_at TIMESTAMP
);
```

---

## 3. Google Maps Integration

### Why?
- Location visualization
- Address verification
- Property location display

### Setup Steps:
1. Visit [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable Maps JavaScript API
4. Create API key (Restrict to browser)
5. Add to `.env`:
   ```
   VITE_GOOGLE_MAPS_API_KEY=AIzaSy...
   ```

---

## 4. GitHub Integration

### Why?
- Version control
- CI/CD pipeline management
- Automated deployments

### Setup Steps:
1. Create GitHub repository
2. Push code to repository
3. Generate Personal Access Token:
   - Settings → Developer settings → Personal access tokens
   - Scopes: `repo`, `workflow`
4. Add to `.env`:
   ```
   VITE_GITHUB_REPO=your-org/repo-name
   VITE_GITHUB_TOKEN=ghp_...
   ```

---

## 5. Vercel Deployment

### Why?
- Fast, global CDN
- Automatic deployments from GitHub
- Environment variables management

### Setup Steps:
1. Visit [vercel.com](https://vercel.com)
2. Import project from GitHub
3. Connect GitHub repository
4. Add environment variables from `.env.example`
5. Deploy

### Deployment Flow:
```
Push to GitHub → Vercel detects → Builds → Tests → Deploys
```

### Configuration (vercel.json):
```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": ".output",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## 6. SendGrid Email Integration (Optional)

### Why?
- Send verification emails
- User notifications
- Admin alerts

### Setup Steps:
1. Create SendGrid account
2. Verify sender email
3. Create API key
4. Add to `.env`:
   ```
   VITE_EMAIL_SERVICE_KEY=SG.xxx
   ```

---

## 7. Google Analytics (Optional)

### Why?
- Track user behavior
- Monitor conversion funnel
- Understand traffic sources

### Setup Steps:
1. Create Google Analytics 4 property
2. Copy Measurement ID
3. Add to `.env`:
   ```
   VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
   ```

---

## Environment Variables Summary

Create `.env` file in root:

```bash
# Required
VITE_OPENROUTER_API_KEY=your_key_here
VITE_SUPABASE_URL=your_url_here
VITE_SUPABASE_ANON_KEY=your_key_here

# Recommended
VITE_GOOGLE_MAPS_API_KEY=your_key_here
VITE_VERCEL_URL=https://your-domain.vercel.app

# Optional
VITE_EMAIL_SERVICE_KEY=your_key_here
VITE_GOOGLE_ANALYTICS_ID=your_id_here

# Company Info
VITE_COMPANY_PHONE=+1 (440) 941-8002
VITE_COMPANY_EMAIL=Luxedge.dev@gmail.com
VITE_COMPANY_NAME=Smart AI
```

---

## Security Best Practices

1. **Never commit `.env` file** - Add to `.gitignore`
2. **Use environment-specific keys** - Different keys for dev/prod
3. **Rotate keys regularly** - Change API keys quarterly
4. **Restrict API key scope** - Only allow needed permissions
5. **Monitor usage** - Set up billing alerts
6. **Use secrets manager** - For production, use Vercel/AWS secrets

---

## Testing Integrations

### OpenRouter
```javascript
// Test in browser console
const result = await verifyImage(imageBase64, 'exterior_front');
console.log(result);
```

### Supabase
```javascript
// Test authentication
const { data, error } = await supabase.auth.signUp({
  email: 'test@example.com',
  password: 'password'
});
```

### Google Maps
```javascript
// Test map initialization
const map = new google.maps.Map(element, options);
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| API key not working | Check .env file is loaded, restart dev server |
| CORS errors | Verify API key restrictions in provider console |
| Database connection failed | Check Supabase URL and key are correct |
| Images not verifying | Confirm OpenRouter API key has credits |
| Deployment fails | Check environment variables in Vercel dashboard |

---

## Support

For issues with specific integrations:
- **OpenRouter**: https://openrouter.ai/docs
- **Supabase**: https://supabase.io/docs
- **Google Maps**: https://developers.google.com/maps/documentation
- **Vercel**: https://vercel.com/docs
- **GitHub Actions**: https://docs.github.com/en/actions

---

## Next Steps

1. ✅ Set up OpenRouter for AI image verification
2. ✅ Configure Supabase for data management
3. ✅ Deploy to Vercel
4. ✅ Set up GitHub Actions for CI/CD
5. ✅ Monitor analytics and usage
6. ✅ Scale infrastructure as needed
