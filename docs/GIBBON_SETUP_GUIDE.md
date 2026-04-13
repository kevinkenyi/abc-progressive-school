# Gibbon School Management System - Setup Guide

## Overview

Gibbon is an open-source school management system that will handle:
- Student records and enrollment
- Attendance tracking
- Grade/mark entry
- Report card generation
- Fee management
- SMS messaging to parents
- Teacher and staff management

## Prerequisites

- Ubuntu 22.04 server (DigitalOcean droplet)
- Root or sudo access
- Domain: `portal.abcprogressiveschool.com` pointed to server IP

## Step 1: Install MySQL

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install MySQL
sudo apt install mysql-server -y

# Secure MySQL installation
sudo mysql_secure_installation
# Answer: Yes to all prompts
# Set a strong root password

# Create Gibbon database
sudo mysql -u root -p
```

In MySQL prompt:
```sql
CREATE DATABASE gibbon CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'gibbonuser'@'localhost' IDENTIFIED BY 'STRONG_PASSWORD_HERE';
GRANT ALL PRIVILEGES ON gibbon.* TO 'gibbonuser'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

**Save these credentials securely:**
- Database: `gibbon`
- Username: `gibbonuser`
- Password: `[your strong password]`

## Step 2: Install PHP 8.1 and Extensions

```bash
# Install PHP and required extensions
sudo apt install php8.1 php8.1-fpm php8.1-mysql php8.1-curl \
  php8.1-gd php8.1-intl php8.1-mbstring php8.1-xml \
  php8.1-zip php8.1-ldap -y

# Verify PHP installation
php -v
```

## Step 3: Download and Install Gibbon

```bash
# Navigate to web directory
cd /var/www

# Clone Gibbon repository
sudo git clone https://github.com/GibbonEdu/core.git gibbon

# Set ownership
sudo chown -R www-data:www-data /var/www/gibbon

# Set permissions
sudo chmod -R 755 /var/www/gibbon

# Create uploads directory
sudo mkdir -p /var/www/gibbon/uploads
sudo chmod 775 /var/www/gibbon/uploads
```

## Step 4: Configure Nginx

Create Nginx configuration file:

```bash
sudo nano /etc/nginx/sites-available/gibbon
```

Add this configuration:

```nginx
server {
    listen 80;
    server_name portal.abcprogressiveschool.com;
    
    root /var/www/gibbon;
    index index.php index.html;
    
    # Logging
    access_log /var/log/nginx/gibbon-access.log;
    error_log /var/log/nginx/gibbon-error.log;
    
    # Main location
    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }
    
    # PHP processing
    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
        fastcgi_index index.php;
        include fastcgi_params;
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        fastcgi_param PATH_INFO $fastcgi_path_info;
    }
    
    # Protect uploads directory
    location /uploads {
        internal;
    }
    
    # Deny access to sensitive files
    location ~ /\. {
        deny all;
    }
}
```

Enable the site:

```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/gibbon /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

## Step 5: Install SSL Certificate

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificate
sudo certbot --nginx -d portal.abcprogressiveschool.com

# Follow prompts:
# - Enter email address
# - Agree to terms
# - Choose to redirect HTTP to HTTPS (option 2)

# Verify auto-renewal
sudo certbot renew --dry-run
```

## Step 6: Run Gibbon Web Installer

1. Open browser and navigate to: `https://portal.abcprogressiveschool.com`

2. You'll see the Gibbon installer. Follow these steps:

### System Requirements Check
- Verify all requirements are met (should be green checkmarks)
- Click "Next"

### Database Settings
- **Type**: MySQL
- **Host**: localhost
- **Name**: gibbon
- **Username**: gibbonuser
- **Password**: [password from Step 1]
- Click "Next"

### System Settings
- **System Name**: ABC Progressive School
- **Install Type**: New Installation
- **Timezone**: Africa/Juba
- Click "Next"

### Administrator Account
- **Title**: Mr/Mrs/Dr
- **Surname**: [Admin surname]
- **First Name**: [Admin first name]
- **Email**: [admin email]
- **Username**: admin
- **Password**: [strong password]
- Click "Next"

3. Installation will complete - **SAVE THE ADMIN CREDENTIALS SECURELY**

## Step 7: Initial Gibbon Configuration

### Login
1. Go to `https://portal.abcprogressiveschool.com`
2. Login with admin credentials

### School Setup (Admin → School Admin → Settings)

**School Details:**
- School Name: ABC Progressive School
- School Name Short: ABC Progressive
- Address: Thongpiny, Juba, South Sudan
- Country: South Sudan
- Timezone: Africa/Juba

**Academic Year Setup (Admin → School Admin → Manage Academic Years):**
1. Click "Add"
2. Name: 2025-2026
3. Status: Current
4. First Day: 2025-01-06 (adjust as needed)
5. Last Day: 2025-12-15 (adjust as needed)

**Term Setup (Admin → School Admin → Manage Terms):**

Term 1:
- Name: Term 1
- First Day: 2025-01-06
- Last Day: 2025-04-30

Term 2:
- Name: Term 2
- First Day: 2025-05-05
- Last Day: 2025-08-31

Term 3:
- Name: Term 3
- First Day: 2025-09-01
- Last Day: 2025-12-15

### Year Groups (Admin → School Admin → Manage Year Groups)

Create 8 year groups:
1. Primary 1 (P1) - Ages 6-7
2. Primary 2 (P2) - Ages 7-8
3. Primary 3 (P3) - Ages 8-9
4. Primary 4 (P4) - Ages 9-10
5. Primary 5 (P5) - Ages 10-11
6. Primary 6 (P6) - Ages 11-12
7. Primary 7 (P7) - Ages 12-13
8. Primary 8 (P8) - Ages 13-14

### Form Groups (Admin → School Admin → Manage Form Groups)

Create one form group per year group:
- P1A (Primary 1)
- P2A (Primary 2)
- P3A (Primary 3)
- P4A (Primary 4)
- P5A (Primary 5)
- P6A (Primary 6)
- P7A (Primary 7)
- P8A (Primary 8)

### Subjects (Admin → Learn → Manage Subjects)

Create subjects:
1. English Language
2. Mathematics
3. Science
4. Social Studies
5. Geography
6. History
7. Religious Education
8. Physical Education
9. Creative Arts
10. Music
11. Agriculture
12. Computer Studies

### Grading Scale (Admin → Assess → Manage Scales)

Create "ABC Standard" scale:
- A: 80-100 (Excellent)
- B: 65-79 (Good)
- C: 50-64 (Satisfactory)
- D: 40-49 (Pass)
- F: 0-39 (Fail)

## Step 8: User Account Creation

### Create Principal Account
1. Go to Admin → User Admin → Manage Users
2. Click "Add"
3. Fill in details:
   - Role: Administrator
   - Title: Dr/Mr/Mrs
   - Surname, First Name
   - Email
   - Username
   - Password
4. Save

### Create Teacher Accounts
For each teacher:
1. Admin → User Admin → Manage Users → Add
2. Role: Teacher
3. Fill in personal details
4. Assign to form groups and subjects via Timetable module

### Create Bursar/Clerk Account
1. Admin → User Admin → Manage Users → Add
2. Role: Support
3. This account can access Finance module but not marks

## Step 9: Assign Teachers to Classes

1. Go to Timetable → Manage Courses
2. Create courses for each subject
3. Go to Timetable → Manage Classes
4. Assign teachers to classes
5. Link classes to form groups

## Step 10: Theme Customization

### Upload School Logo
1. Admin → System Settings → System Settings
2. Scroll to "Branding"
3. Upload logo (PNG, max 400x100px recommended)

### Custom Theme
```bash
# Create custom theme directory
sudo mkdir -p /var/www/gibbon/themes/ABCProgressive

# Copy default theme as base
sudo cp -r /var/www/gibbon/themes/Default/* /var/www/gibbon/themes/ABCProgressive/

# Edit CSS
sudo nano /var/www/gibbon/themes/ABCProgressive/css/main.css
```

Update colors in CSS:
```css
/* Replace default blue with ABC Progressive colors */
:root {
    --primary: #0E2D5B;    /* Navy */
    --secondary: #1A5CB8;   /* Blue */
    --accent: #C8A84B;      /* Gold */
}
```

Activate theme:
1. Admin → System Settings → System Settings
2. Theme: ABCProgressive
3. Save

## Step 11: Student Enrollment

### Add Students
1. Go to Students → Student Enrolment → Add Student
2. Fill in required fields:
   - Surname, First Name
   - Date of Birth
   - Gender
   - Year Group
   - Form Group
3. Add parent/guardian information:
   - Name
   - Phone (format: +211xxxxxxxxx)
   - Email (optional)
4. Save

### Bulk Import (Optional)
1. Prepare CSV file with student data
2. Students → Student Enrolment → Import Students
3. Upload CSV and map fields
4. Review and confirm

## Step 12: Report Card Template

1. Go to Reports → Template Builder
2. Click "Add Template"
3. Name: "ABC Term Report Card"
4. Include sections:
   - School logo and name
   - Student information
   - Academic year and term
   - Subject marks table
   - Total marks and average
   - Position in class
   - Teacher comments
   - Principal signature line
5. Save template

## Troubleshooting

### PHP Errors
```bash
# Check PHP error log
sudo tail -f /var/log/php8.1-fpm.log
```

### Nginx Errors
```bash
# Check Nginx error log
sudo tail -f /var/log/nginx/gibbon-error.log
```

### Permission Issues
```bash
# Reset permissions
sudo chown -R www-data:www-data /var/www/gibbon
sudo chmod -R 755 /var/www/gibbon
sudo chmod 775 /var/www/gibbon/uploads
```

### Database Connection Issues
```bash
# Test MySQL connection
mysql -u gibbonuser -p gibbon
```

## Backup Strategy

### Daily Database Backup
Create backup script:

```bash
sudo nano /usr/local/bin/backup-gibbon.sh
```

Add:
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/gibbon"
mkdir -p $BACKUP_DIR

# Backup database
mysqldump -u gibbonuser -p'PASSWORD' gibbon > $BACKUP_DIR/gibbon_$DATE.sql

# Backup uploads
tar -czf $BACKUP_DIR/uploads_$DATE.tar.gz /var/www/gibbon/uploads

# Keep only last 7 days
find $BACKUP_DIR -name "*.sql" -mtime +7 -delete
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete
```

Make executable and schedule:
```bash
sudo chmod +x /usr/local/bin/backup-gibbon.sh
sudo crontab -e
```

Add line:
```
0 2 * * * /usr/local/bin/backup-gibbon.sh
```

## Security Checklist

- [ ] Strong passwords for all accounts
- [ ] SSL certificate installed and auto-renewing
- [ ] MySQL root password set
- [ ] Firewall configured (UFW)
- [ ] Regular backups scheduled
- [ ] PHP display_errors = Off in production
- [ ] Gibbon updated to latest version
- [ ] Server security updates enabled

## Next Steps

After Gibbon is set up:
1. Configure SMS integration (see SMS_INTEGRATION_GUIDE.md)
2. Train staff on system usage
3. Enroll all students
4. Begin daily attendance tracking
5. Set up fee structure in Finance module

## Support Resources

- Gibbon Documentation: https://docs.gibbonedu.org
- Gibbon Community: https://ask.gibbonedu.org
- GitHub Issues: https://github.com/GibbonEdu/core/issues
