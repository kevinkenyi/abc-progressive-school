# Quick Start Guide

## Running the Website Locally

The website is ready to run without the backend API. It uses mock API responses in development mode.

### Prerequisites

- Node.js 18+ installed
- npm or pnpm

### Steps

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

3. **Open in browser:**
```
http://localhost:5173
```

The website will work with mock API responses. Forms will show success messages but won't actually submit data.

## What Works Without Backend

✅ All pages load and navigate correctly
✅ Homepage with all sections
✅ About, Academics, Admissions, Contact, Gallery, News pages
✅ Forms show mock success messages
✅ Portal redirects to Gibbon URL
✅ Mobile responsive design
✅ All styling and layouts

## What Needs Backend

❌ Actual form submissions (contact, admissions)
❌ Real data from Gibbon (students, grades, attendance)
❌ SMS sending
❌ Authentication
❌ Report card generation

## Building for Production

```bash
npm run build
```

Output will be in `dist/` folder.

## Environment Variables

Create `.env` file (optional):

```env
# API URL (defaults to production URL)
VITE_API_URL=https://abcprogressiveschool.com/api

# Use mock API in development (defaults to true)
VITE_USE_MOCK_API=true
```

## Deploying

See `SETUP_GUIDE.md` for complete deployment instructions including:
- Server setup
- Gibbon installation
- API backend deployment
- SMS integration

## Troubleshooting

### White screen / Module errors

If you see module errors:
1. Delete `node_modules` folder
2. Run `npm install` again
3. Restart dev server

### Port already in use

If port 5173 is busy:
```bash
npm run dev -- --port 3000
```

### Build errors

Check for TypeScript errors:
```bash
npx tsc --noEmit
```

## Next Steps

1. ✅ Website is working locally
2. 📝 Update content (images, text, contact info)
3. 🚀 Deploy to server (see SETUP_GUIDE.md)
4. 🔧 Set up Gibbon (see docs/GIBBON_SETUP_GUIDE.md)
5. 📱 Configure SMS (see docs/SMS_INTEGRATION_GUIDE.md)
6. 🔌 Deploy API backend (see docs/API_INTEGRATION_GUIDE.md)

## Demo Mode

The website runs in demo mode by default with:
- Mock API responses
- Sample news articles
- Placeholder images
- Test form submissions

This lets you see and test the website without setting up the full backend infrastructure.

## Support

For issues:
1. Check console for errors
2. Verify Node.js version: `node -v` (should be 18+)
3. Clear browser cache
4. Try incognito/private mode
