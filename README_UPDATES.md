# Smart AI - Real Estate Investment Platform

## 🚀 Latest Updates

### AI Image Verification Enhancements
- ✅ **Confidence Threshold**: Images below 85% confidence are automatically marked as "not verified"
- ✅ **AI Generation Detection**: Strict detection of AI-generated and fake images
- ✅ **Category Matching**: Ensures uploaded images match the expected room category
- ✅ **Re-verification Prompts**: Users are asked to re-upload failed images with clear guidance
- ✅ **100% Real Photos Verification**: Rejects stock photos, renders, and screenshots

### New Property Tools Component
- 📍 **Location Tools**: Easy address entry, GPS coordinates, Google Maps integration
- 📐 **Area Calculator**: Quick property area calculations in sq ft or sq m
- 💰 **Valuation Tool**: Instant property estimates based on market data
- 🎯 **Interactive Interface**: Sliders, toggles, and click-based inputs - no typing required!

### Enhanced Company Branding
- 🏢 **Company Name**: Updated to "Smart AI"
- 📞 **Contact Info**: Direct phone (+1 (440) 941-8002) and email (Luxedge.dev@gmail.com)
- 🎨 **Consistent Branding**: Updated throughout all pages and components

### Integration Ready
- 🔗 **Supabase**: Database & authentication setup
- 🤖 **OpenRouter AI**: Advanced image verification
- 🗺️ **Google Maps**: Location services
- ☁️ **Vercel**: Deployment & CDN
- 📊 **Google Analytics**: User tracking
- ✉️ **SendGrid**: Email notifications

---

## 📋 Project Structure

```
src/
├── components/
│   ├── Header.tsx              # Navigation header
│   ├── Footer.tsx              # Footer with company info
│   ├── PropertyTools.tsx        # NEW: Interactive property tools
│   ├── AIChat.tsx              # AI chat widget
│   ├── ChatWidget.tsx          # Chat interface
│   ├── ScrollToTop.tsx         # Scroll to top button
├── pages/
│   ├── HomePage.tsx            # Landing page
│   ├── AssessmentPage.tsx      # AI assessment upload
│   ├── ToolsPage.tsx           # Interactive tools hub
│   ├── LoginPage.tsx           # User login
│   ├── SignupPage.tsx          # User registration
│   ├── AdminDashboard.tsx      # Admin panel
│   ├── ClientDashboard.tsx     # Client portal
│   ├── ContactPage.tsx         # Contact form
│   ├── AboutPage.tsx           # About us
│   ├── FAQPage.tsx             # FAQ
│   ├── GetOfferPage.tsx        # Get cash offer
│   ├── HowItWorksPage.tsx      # How it works
├── utils/
│   ├── imageVerification.ts    # UPDATED: Strict AI verification
│   ├── cn.ts                   # Utility functions
├── context/
│   └── AuthContext.tsx         # Authentication context
├── App.tsx                     # Main app component
├── main.tsx                    # Entry point
├── index.css                   # Styles
```

---

## 🎯 Key Features

### 1. AI-Powered Image Verification
```typescript
// Strict verification at 85%+ confidence
- AI-generated image detection
- Category matching validation
- Real photo authentication
- Automatic re-verification prompts
```

### 2. Property Assessment
- Upload multiple property photos
- AI analyzes each image instantly
- Real-time confidence scoring
- Automatic cash offer calculation
- Detailed property valuation

### 3. Interactive Tools (No Typing!)
- **Area Calculator**: Drag sliders to enter property details
- **Location Tool**: Map integration with GPS
- **Valuation**: Instant estimates with market comparisons
- **Neighborhood**: Explore local market data
- **Repair Costs**: Estimate renovation expenses
- **Moving Cost**: Calculate relocation expenses
- **Timeline**: Plan your transaction

### 4. User Authentication
- Client registration & login
- Admin dashboard access
- Profile management
- Submission history

### 5. Admin Dashboard
- View all submissions
- Approve/reject valuations
- Manage client offers
- Track analytics

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16+
- npm or yarn
- Git

### 1. Clone Repository
```bash
git clone https://github.com/your-org/real-estate-investment-website.git
cd real-estate-investment-website
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
```bash
# Copy example file
cp .env.example .env

# Edit .env and add your API keys
```

See [INTEGRATIONS.md](./INTEGRATIONS.md) for detailed setup instructions.

### 4. Start Development Server
```bash
npm run dev
```

Visit http://localhost:5173

### 5. Build for Production
```bash
npm run build
npm run preview
```

---

## 🔑 Environment Variables

Create `.env` file with:

```bash
# Required
VITE_OPENROUTER_API_KEY=your_key_here

# Optional (for full features)
VITE_SUPABASE_URL=your_url_here
VITE_SUPABASE_ANON_KEY=your_key_here
VITE_GOOGLE_MAPS_API_KEY=your_key_here

# Company Info
VITE_COMPANY_PHONE=+1 (440) 941-8002
VITE_COMPANY_EMAIL=Luxedge.dev@gmail.com
VITE_COMPANY_NAME=Smart AI
```

Full list in `.env.example` and [INTEGRATIONS.md](./INTEGRATIONS.md)

---

## 📚 API Integration Guide

### Image Verification
```typescript
import { verifyImage } from './utils/imageVerification';

const result = await verifyImage(
  imageBase64,
  'exterior_front',
  apiKey
);

// Returns:
{
  isValid: false,           // Confidence < 85% OR fails checks
  confidence: 78,           // AI confidence score
  category: 'living_room',  // Detected category
  issues: [
    "Confidence score (78%) is below the required 85% threshold."
  ],
  suggestion: "Please upload a clearer photo for better verification."
}
```

### Batch Verification
```typescript
const results = await verifyAllImages(images, apiKey);
```

---

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel dashboard
3. Add environment variables
4. Deploy automatically

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

---

## 📊 Technologies Used

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **Router**: React Router v7
- **Icons**: Lucide React
- **AI**: OpenRouter Vision Models
- **Database**: Supabase (optional)
- **Deployment**: Vercel

---

## 🔒 Security

- ✅ API keys in environment variables
- ✅ HTTPS only in production
- ✅ CORS configured
- ✅ No credentials in code
- ✅ Image data encrypted in transit
- ✅ Rate limiting on API calls

---

## 📞 Contact & Support

**Company**: Smart AI  
**Phone**: +1 (440) 941-8002  
**Email**: Luxedge.dev@gmail.com  

---

## 📄 License

Private - All rights reserved

---

## 🤝 Contributing

For feature requests or bug reports, contact Luxedge.dev@gmail.com

---

## 📅 Version History

### v2.1.0 (Current)
- ✨ Enhanced AI image verification with 85% threshold
- ✨ New PropertyTools component with interactive calculator
- ✨ Improved company branding and contact info
- ✨ Integration setup documentation
- 🐛 Fixed re-verification workflow

### v2.0.0
- Initial AI assessment feature
- Client dashboard
- Admin panel

### v1.0.0
- Basic landing page
- User registration

---

## 📖 Additional Resources

- [INTEGRATIONS.md](./INTEGRATIONS.md) - Setup external services
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

---

**Last Updated**: May 17, 2026  
**Maintained By**: Smart AI Development Team
