# API Integration Guide

## Overview

This guide covers the Node.js/Express API backend that connects the ABC Progressive School website to the Gibbon database.

## Architecture

```
Website (React)
    ↓ HTTP/HTTPS
API Server (Node.js/Express)
    ↓ MySQL
Gibbon Database
```

## Features

The API provides endpoints for:
- Contact form submissions
- Admissions enquiries
- Student data access (authenticated)
- Attendance tracking (authenticated)
- Grade viewing (authenticated)
- Fee status (authenticated)
- SMS sending (authenticated)
- Report generation (authenticated)

## Installation

### Prerequisites

- Node.js 18+ installed
- MySQL database (same as Gibbon)
- Gibbon already installed and configured

### Setup Steps

1. **Navigate to server directory:**
```bash
cd server
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment:**
```bash
cp .env.example .env
nano .env
```

Update with your values:
```env
NODE_ENV=production
PORT=3001
DB_HOST=localhost
DB_NAME=gibbon
DB_USER=gibbonuser
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_min_32_chars
SMTP_HOST=smtp.sendgrid.net
SMTP_USER=apikey
SMTP_PASSWORD=your_sendgrid_key
ADMIN_EMAIL=admin@abcprogressiveschool.com
AT_USERNAME=your_africastalking_username
AT_API_KEY=your_africastalking_key
AT_SENDER_ID=ABCSchool
CORS_ORIGIN=https://abcprogressiveschool.com
```

4. **Run database migration:**
```bash
npm run migrate
```

5. **Start server:**
```bash
npm start
```

For development:
```bash
npm run dev
```

## API Endpoints

### Public Endpoints (No Authentication)

#### POST /api/contact/submit
Submit contact form

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I have a question about..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for your message..."
}
```

#### POST /api/contact/enquiry
Submit admissions enquiry

**Request:**
```json
{
  "parentName": "Jane Doe",
  "childName": "John Doe Jr",
  "classLevel": "P3",
  "phone": "+211912345678"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for your enquiry..."
}
```

### Authenticated Endpoints

All authenticated endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

#### POST /api/auth/login
Login to get JWT token

**Request:**
```json
{
  "username": "admin",
  "password": "password"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "admin",
    "name": "John Doe",
    "email": "admin@school.com",
    "role": "Administrator"
  }
}
```

#### GET /api/students
Get all students (Admin, Teacher, Support)

**Query Parameters:**
- `yearGroup`: Filter by year group (e.g., "Primary 3")
- `formGroup`: Filter by form group (e.g., "P3A")
- `search`: Search by name

**Response:**
```json
{
  "success": true,
  "students": [
    {
      "gibbonPersonID": 123,
      "surname": "Doe",
      "firstName": "John",
      "yearGroup": "Primary 3",
      "formGroup": "P3A"
    }
  ]
}
```

#### GET /api/students/:id
Get student details

**Response:**
```json
{
  "success": true,
  "student": {
    "gibbonPersonID": 123,
    "surname": "Doe",
    "firstName": "John",
    "yearGroup": "Primary 3",
    "formGroup": "P3A"
  },
  "parents": [
    {
      "surname": "Doe",
      "firstName": "Jane",
      "email": "jane@example.com",
      "phone1": "+211912345678",
      "relationship": "Mother"
    }
  ]
}
```

#### GET /api/attendance/form-group/:formGroupId
Get attendance for a form group

**Query Parameters:**
- `date`: Date in YYYY-MM-DD format (defaults to today)

**Response:**
```json
{
  "success": true,
  "date": "2026-04-10",
  "attendance": [
    {
      "gibbonPersonID": 123,
      "surname": "Doe",
      "firstName": "John",
      "type": "Present",
      "reason": null,
      "comment": null
    }
  ]
}
```

#### POST /api/attendance/mark
Mark attendance for a student

**Request:**
```json
{
  "studentId": 123,
  "date": "2026-04-10",
  "type": "Present",
  "reason": "",
  "comment": ""
}
```

**Response:**
```json
{
  "success": true,
  "message": "Attendance marked successfully"
}
```

#### GET /api/grades/student/:studentId
Get grades for a student

**Response:**
```json
{
  "success": true,
  "grades": [
    {
      "courseName": "Mathematics",
      "columnName": "Term 1 Exam",
      "attainmentValue": 85,
      "attainmentDescriptor": "A",
      "comment": "Excellent work"
    }
  ]
}
```

#### GET /api/fees/student/:studentId
Get fee status for a student

**Response:**
```json
{
  "success": true,
  "fees": {
    "totalOwed": 16000,
    "totalPaid": 10000,
    "invoices": [
      {
        "gibbonFinanceInvoiceID": 1,
        "status": "Partial",
        "totalFee": 16000,
        "paidAmount": 10000,
        "balance": 6000
      }
    ]
  }
}
```

#### GET /api/fees/outstanding
Get all outstanding fees (Admin, Support)

**Response:**
```json
{
  "success": true,
  "outstanding": [
    {
      "gibbonPersonID": 123,
      "surname": "Doe",
      "firstName": "John",
      "formGroup": "P3A",
      "balance": 6000,
      "parentPhone": "+211912345678"
    }
  ]
}
```

#### POST /api/sms/send
Send SMS to individual (Admin, Teacher, Support)

**Request:**
```json
{
  "to": "+211912345678",
  "message": "Your child was absent today."
}
```

**Response:**
```json
{
  "success": true,
  "message": "SMS sent successfully"
}
```

#### POST /api/sms/send-bulk
Send bulk SMS (Admin, Support)

**Request:**
```json
{
  "recipients": ["+211912345678", "+211987654321"],
  "message": "School will be closed tomorrow."
}
```

**Response:**
```json
{
  "success": true,
  "message": "SMS sent to 2 recipients"
}
```

#### POST /api/sms/fee-reminder
Send fee reminder SMS (Admin, Support)

**Request:**
```json
{
  "studentIds": [123, 456, 789]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Fee reminders processed",
  "results": [
    {
      "studentId": 123,
      "status": "sent",
      "phone": "+211912345678"
    }
  ]
}
```

#### GET /api/reports/student/:studentId
Get report card data

**Query Parameters:**
- `academicYear`: Academic year ID
- `term`: Term name

**Response:**
```json
{
  "success": true,
  "report": {
    "student": {
      "gibbonPersonID": 123,
      "surname": "Doe",
      "firstName": "John",
      "yearGroup": "Primary 3",
      "formGroup": "P3A"
    },
    "grades": [...],
    "attendance": {
      "totalDays": 60,
      "present": 58,
      "absent": 2,
      "late": 0
    },
    "average": "82.50"
  }
}
```

## Deployment

### Option 1: Same Server as Gibbon

Run API on the same droplet as Gibbon:

1. **Install Node.js:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

2. **Copy server files:**
```bash
sudo mkdir -p /var/www/abc-api
sudo cp -r server/* /var/www/abc-api/
cd /var/www/abc-api
sudo npm install --production
```

3. **Create systemd service:**
```bash
sudo nano /etc/systemd/system/abc-api.service
```

Add:
```ini
[Unit]
Description=ABC Progressive School API
After=network.target mysql.service

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/abc-api
Environment=NODE_ENV=production
ExecStart=/usr/bin/node index.js
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
```

4. **Start service:**
```bash
sudo systemctl daemon-reload
sudo systemctl enable abc-api
sudo systemctl start abc-api
sudo systemctl status abc-api
```

5. **Configure Nginx reverse proxy:**
```bash
sudo nano /etc/nginx/sites-available/abc-school
```

Add location block:
```nginx
location /api {
    proxy_pass http://localhost:3001;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_cache_bypass $http_upgrade;
}
```

6. **Reload Nginx:**
```bash
sudo nginx -t
sudo systemctl reload nginx
```

### Option 2: Separate Server

Deploy API on a separate server (e.g., DigitalOcean App Platform):

1. Push code to GitHub
2. Connect to DigitalOcean App Platform
3. Set environment variables
4. Deploy

## Security

### JWT Tokens

- Tokens expire after 24 hours
- Store securely in frontend (httpOnly cookies recommended)
- Never expose JWT_SECRET

### Rate Limiting

- 100 requests per 15 minutes per IP
- Adjust in `.env` if needed

### CORS

- Only allow requests from your domain
- Set `CORS_ORIGIN` in `.env`

### API Keys

- For external integrations
- Set `API_KEY` in `.env`
- Pass in `X-API-Key` header

## Monitoring

### Check API Status

```bash
curl https://abcprogressiveschool.com/api/health
```

### View Logs

```bash
# Systemd service logs
sudo journalctl -u abc-api -f

# PM2 logs (if using PM2)
pm2 logs abc-api
```

### Monitor Performance

```bash
# Install PM2 for monitoring
sudo npm install -g pm2

# Start with PM2
pm2 start index.js --name abc-api

# Monitor
pm2 monit
```

## Troubleshooting

### API Not Responding

```bash
# Check if service is running
sudo systemctl status abc-api

# Check logs
sudo journalctl -u abc-api -n 50

# Restart service
sudo systemctl restart abc-api
```

### Database Connection Errors

```bash
# Test MySQL connection
mysql -u gibbonuser -p gibbon

# Check credentials in .env
cat /var/www/abc-api/.env
```

### CORS Errors

Update `CORS_ORIGIN` in `.env`:
```env
CORS_ORIGIN=https://abcprogressiveschool.com
```

Restart service:
```bash
sudo systemctl restart abc-api
```

## Testing

### Manual Testing

Use curl or Postman:

```bash
# Test contact form
curl -X POST https://abcprogressiveschool.com/api/contact/submit \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Test message"}'

# Test login
curl -X POST https://abcprogressiveschool.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password"}'
```

### Automated Testing

```bash
# Run tests (if implemented)
npm test
```

## Maintenance

### Update Dependencies

```bash
cd /var/www/abc-api
sudo npm update
sudo systemctl restart abc-api
```

### Backup

API doesn't store data (uses Gibbon database), but backup:
- `.env` file (contains secrets)
- Custom code changes

### Monitoring Checklist

Weekly:
- [ ] Check API uptime
- [ ] Review error logs
- [ ] Monitor response times
- [ ] Check disk space

Monthly:
- [ ] Update dependencies
- [ ] Review security advisories
- [ ] Check SSL certificate expiry
- [ ] Review API usage patterns

## Support

For issues:
1. Check logs: `sudo journalctl -u abc-api -n 100`
2. Verify database connection
3. Check Nginx configuration
4. Review environment variables
5. Contact technical support

## Next Steps

After API is deployed:
1. Update website to use API endpoints
2. Test all forms and submissions
3. Configure email delivery
4. Test SMS integration
5. Set up monitoring alerts
