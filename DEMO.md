# ABC Progressive School - Demo Guide

## What You're Seeing

This is a fully functional school website with mock data. Everything works except actual backend operations.

## Pages to Explore

### 1. Homepage (/)
- Hero section with school introduction
- Announcement ticker (auto-scrolling)
- About intro section
- 3 pillars of the school
- Photo grid
- Latest news section
- Admissions call-to-action

### 2. About (/about)
- School story and history
- Leadership team (4 members)
- Core values

### 3. Academics (/academics)
- Class levels P1-P8
- Subject list
- Assessment approach
- Report card information

### 4. Admissions (/admissions)
- Enquiry form (4 fields - works with mock API)
- Requirements list
- Fee structure table
- Downloadable form CTA

### 5. Contact (/contact)
- Contact information
- Location map placeholder
- Contact form (works with mock API)

### 6. Gallery (/gallery)
- Photo grid with hover effects
- Placeholder images (replace with real photos)

### 7. News (/news)
- News listing page
- 3 sample articles
- Click any article to see detail page

### 8. Portal (/portal)
- Redirects to Gibbon staff portal
- (Will redirect to portal.abcprogressiveschool.com when deployed)

## Interactive Features

### Forms
Try submitting the forms:
- Contact form on Contact page
- Admissions enquiry on Admissions page

Both will show success messages (mock responses).

### Navigation
- Sticky navigation bar
- Mobile hamburger menu (resize browser)
- Footer with links

### Responsive Design
Resize your browser to see:
- Desktop layout (1440px+)
- Tablet layout (768px-1439px)
- Mobile layout (<768px)

## Design System

### Colors
- **Navy** (#0E2D5B) - Primary brand color
- **Blue** (#1A5CB8) - Links and buttons
- **Gold** (#C8A84B) - Accents and CTAs
- **Sky** (#E8F1FB) - Light backgrounds

### Typography
- **Font**: Inter
- **Headings**: Light (300) with bold emphasis (600)
- **Body**: 14-15px, regular (400)
- **Labels**: 11px uppercase, gold

## What's Mock vs Real

### Mock (Demo Mode)
- ✅ Form submissions (show success but don't save)
- ✅ News articles (from JSON file)
- ✅ Gallery images (placeholder URLs)
- ✅ All page content

### Real (When Backend Deployed)
- 📧 Forms actually send emails
- 💾 Data saved to database
- 📱 SMS notifications sent
- 🔐 Staff can log in to portal
- 📊 Real student/grade/attendance data

## Customization Needed

Before going live, update:

1. **Images**
   - Replace Unsplash placeholders with real school photos
   - Update hero image
   - Add real gallery photos

2. **Contact Info**
   - Phone numbers (currently +211 xxx xxx xxx)
   - Email addresses
   - Physical address details

3. **News**
   - Add real school news to `app/data/news.json`
   - Update dates and content

4. **Content**
   - Leadership team photos and bios
   - School history details
   - Fee amounts (currently placeholder)

## Technical Details

### Built With
- React 18
- TypeScript
- Tailwind CSS 4
- Vite
- React Router 7

### Performance
- Fast page loads
- Optimized images
- Code splitting
- Minimal JavaScript

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Next Steps

1. **Content**: Update all placeholder content
2. **Images**: Replace with real school photos
3. **Deploy**: Follow SETUP_GUIDE.md
4. **Backend**: Set up Gibbon and API
5. **SMS**: Configure Africa's Talking
6. **Go Live**: Launch to school community

## Questions?

See these guides:
- `QUICK_START.md` - Running locally
- `SETUP_GUIDE.md` - Complete deployment
- `README.md` - Project documentation
- `docs/` folder - Detailed guides

## Demo Credentials

When backend is deployed, test with:
- Username: admin
- Password: (set during Gibbon installation)

## Feedback

This is a complete, production-ready school website. The only thing missing is the backend infrastructure, which can be set up following the provided guides.

Enjoy exploring! 🎓
