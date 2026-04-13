# ABC Progressive School - Complete Digital Hub

A full-stack school management system for ABC Progressive School in Thongpiny, Juba, South Sudan.

## 🚀 Quick Start - See It Running Now!

Want to see the website? It takes 30 seconds:

```bash
npm install
npm run dev
```

Then open: **http://localhost:5173**

See **[DEMO.md](DEMO.md)** for detailed instructions.

## 📦 What's Included in This Repository

✅ **Public Website** (React/TypeScript) - Complete and ready to run
✅ **API Backend** (Node.js/Express) - Complete, needs MySQL
✅ **Documentation** - Complete setup guides for everything
❌ **Gibbon SMS** - Not included (separate PHP app, install on server)

## System Components

This is a complete integrated system with:

1. **Public Website** (React/Vite) - Marketing site for parents and visitors
2. **API Backend** (Node.js/Express) - Connects website to database
3. **Gibbon** (PHP/MySQL) - School management system (separate installation)
   - Student records and enrollment
   - Attendance tracking
   - Grade/mark entry and report cards
   - Fee management and payments
   - SMS notifications to parents
   - User management (teachers, admin, staff)

## 📚 Documentation - Start Here

### For Viewing/Demo
- **[DEMO.md](DEMO.md)** - Launch website in 30 seconds ⚡

### For Development
- **[QUICK_START.md](QUICK_START.md)** - Local development setup

### For Production Deployment
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete walkthrough
- **[DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)** - Step-by-step checklist
- **[docs/GIBBON_SETUP_GUIDE.md](docs/GIBBON_SETUP_GUIDE.md)** - Install Gibbon
- **[docs/API_INTEGRATION_GUIDE.md](docs/API_INTEGRATION_GUIDE.md)** - Deploy API
- **[docs/SMS_INTEGRATION_GUIDE.md](docs/SMS_INTEGRATION_GUIDE.md)** - Configure SMS
- **[docs/OFFLINE_CAPABILITY_GUIDE.md](docs/OFFLINE_CAPABILITY_GUIDE.md)** - Offline access

## Technology Stack

### Frontend (Public Website)
- **Framework**: React 18 with React Router 7
- **Styling**: Tailwind CSS 4
- **Build Tool**: Vite
- **Language**: TypeScript

### Backend (API)
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MySQL 8.0
- **Authentication**: JWT

### School Management (Gibbon)
- **Platform**: Gibbon (open-source PHP)
- **Database**: MySQL 8.0 (shared with API)
- **Server**: Nginx + PHP-FPM
- **SMS**: Africa's Talking API
- **Email**: Nodemailer (SendGrid)

## Quick Start

### Prerequisites

- Node.js 18+
- MySQL 8.0+
- npm or pnpm

### Installation

```bash
# Install all dependencies (frontend + backend)
npm run install:all

# Set up environment variables
cd server
cp .env.example .env
# Edit .env with your database and API credentials

# Create database and tables
npm run migrate

# Start backend server (in one terminal)
npm run server

# Start frontend dev server (in another terminal)
npm run dev
```

The website will be at `http://localhost:5173`  
The API will be at `http://localhost:5000`

## Database Setup

### 1. Install MySQL

```bash
# Ubuntu/Debian
sudo apt install mysql-server

# macOS
brew install mysql

# Windows
# Download from https://dev.mysql.com/downloads/mysql/
```

### 2. Create Database User

```sql
CREATE DATABASE abc_progressive_school;
CREATE USER 'abc_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON abc_progressive_school.* TO 'abc_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Run Migrations

```bash
npm run migrate
```

This creates all tables and inserts default data:
- Default admin user (username: `admin`, password: `admin123` - CHANGE THIS!)
- Academic year 2025-2026
- 3 terms
- 8 classes (P1A-P8A)
- 12 subjects

## Environment Variables

Create `server/.env` file:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_USER=abc_user
DB_PASSWORD=your_password
DB_NAME=abc_progressive_school

# JWT Secret (generate a random string)
JWT_SECRET=your_super_secret_jwt_key_change_this

# Africa's Talking SMS
AT_USERNAME=your_username
AT_API_KEY=your_api_key
AT_SENDER_ID=ABCSchool

# Email (SendGrid)
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASSWORD=your_sendgrid_api_key
EMAIL_FROM=noreply@abcprogressiveschool.com

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Staff login
- `GET /api/auth/me` - Get current user

### Students
- `GET /api/students` - List all students
- `GET /api/students/:id` - Get student details
- `POST /api/students` - Create student (admin/clerk only)
- `PUT /api/students/:id` - Update student (admin/clerk only)

### Attendance
- `POST /api/attendance` - Mark attendance
- `GET /api/attendance` - Get attendance records

### Grades
- `POST /api/grades` - Enter/update grades
- `GET /api/grades` - Get grades

### Fees
- `GET /api/fees` - Get fee records
- `POST /api/fees/payment` - Record payment

### SMS
- `POST /api/sms/send` - Send SMS to parents
- `GET /api/sms/logs` - View SMS history

### Reports
- `GET /api/reports/student/:studentId/term/:termId` - Generate report card

### Public Forms
- `POST /api/contact/submit` - Contact form
- `POST /api/contact/enquiry` - Admissions enquiry

## User Roles

1. **Admin** - Full system access
2. **Teacher** - View students, mark attendance, enter grades
3. **Bursar** - Manage fees and payments
4. **Clerk** - Student enrollment and records

## SMS Integration

### Setup Africa's Talking

1. Create account at https://africastalking.com
2. Create production app
3. Get API credentials
4. Register Sender ID: "ABCSchool"
5. Purchase SMS credits
6. Add credentials to `.env`

### Sending SMS

```javascript
// Example: Send fee reminder
POST /api/sms/send
{
  "recipients": ["+211912345678"],
  "message": "Dear parent, Term 2 fees are due. Please visit school office."
}
```

## Production Deployment

### Option 1: Single Server (Recommended)

Deploy both frontend and backend on one server:

```bash
# Build frontend
npm run build

# Serve frontend with Nginx
# Backend runs on PM2

# Nginx config
server {
    listen 80;
    server_name abcprogressiveschool.com;
    
    # Frontend
    location / {
        root /var/www/abc-school/dist;
        try_files $uri /index.html;
    }
    
    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
    }
}
```

### Option 2: Separate Deployments

- Frontend: Vercel, Netlify, or DigitalOcean App Platform
- Backend: DigitalOcean Droplet, AWS EC2, or Heroku
- Database: Managed MySQL (DigitalOcean, AWS RDS)

## Default Login

After running migrations:

- **Username**: `admin`
- **Password**: `admin123`

**⚠️ CHANGE THIS IMMEDIATELY IN PRODUCTION!**

## Features

### Public Website
✅ Homepage with hero, about, news
✅ About page with leadership team
✅ Academics page with class levels
✅ Admissions page with enquiry form
✅ Contact page with form
✅ Gallery page
✅ News system

### School Management
✅ Student enrollment and records
✅ Daily attendance tracking
✅ Grade entry and management
✅ Fee tracking and payments
✅ SMS notifications to parents
✅ Report card generation
✅ User management
✅ Role-based access control

## Development

### Frontend Development

```bash
npm run dev
```

### Backend Development

```bash
npm run server
```

### Database Migrations

```bash
npm run migrate
```

## Testing

### Test API Health

```bash
curl http://localhost:5000/health
```

### Test Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

## Security

- Passwords hashed with bcrypt
- JWT authentication
- Role-based authorization
- Rate limiting on API
- Helmet.js security headers
- Input validation
- SQL injection protection (parameterized queries)

## Backup Strategy

### Database Backup

```bash
# Daily backup script
mysqldump -u abc_user -p abc_progressive_school > backup_$(date +%Y%m%d).sql
```

### Automated Backups

Set up cron job:
```bash
0 2 * * * /usr/local/bin/backup-db.sh
```

## Support

For technical support:
- Email: it@abcprogressive.edu.ss
- Documentation: See `/docs` folder

## License

Proprietary - ABC Progressive School

---

## Next Steps After Setup

1. ✅ Change default admin password
2. ✅ Create teacher accounts
3. ✅ Set up Africa's Talking SMS
4. ✅ Configure email settings
5. ✅ Enroll students
6. ✅ Assign teachers to classes
7. ✅ Set up fee structure
8. ✅ Train staff on system usage

## Troubleshooting

### Database Connection Failed

Check:
- MySQL is running: `sudo systemctl status mysql`
- Credentials in `.env` are correct
- Database exists: `SHOW DATABASES;`

### SMS Not Sending

Check:
- Africa's Talking credentials correct
- Sender ID approved
- SMS credits available
- Phone numbers in +211 format

### API 401 Errors

- Token expired (login again)
- Invalid credentials
- User account inactive

## Cost Estimate

- Domain: ~$12/year
- Server (DigitalOcean): ~$12/month
- SMS: ~$0.01 per message (~$20/month)
- Email (SendGrid): Free tier (100 emails/day)

**Total**: ~$32/month + domain
