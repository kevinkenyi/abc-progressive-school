# Safe Gibbon Setup on Your WiFi Server

## Goal
Set up ABC Progressive School system WITHOUT affecting your WiFi billing system.

## Safety Strategy

### Isolation Plan
```
Port 3000: WiFi Billing System (existing - DON'T TOUCH)
Port 8080: Gibbon School Portal (new - isolated)
Port 3001: School API (new - isolated)

Different databases:
- wifi_hotspot (existing)
- gibbon (new)

Different directories:
- /var/www/wifi-system (existing)
- /var/www/school-portal (new)
```

---

## Step-by-Step Safe Setup

### Step 1: Install Node.js (Won't Affect WiFi System)

```bash
# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify
node -v
npm -v
```

### Step 2: Install PHP for Gibbon (Won't Affect WiFi System)

```bash
# Install PHP 8.1 and extensions
sudo apt install -y php8.1 php8.1-fpm php8.1-mysql php8.1-curl \
  php8.1-gd php8.1-intl php8.1-mbstring php8.1-xml php8.1-zip
```

### Step 3: Create Separate MySQL Database

```bash
# Login to MySQL
sudo mysql -u root -p

# Create NEW database (won't touch wifi_hotspot database)
CREATE DATABASE gibbon CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'gibbonuser'@'localhost' IDENTIFIED BY 'StrongPassword123!';
GRANT ALL PRIVILEGES ON gibbon.* TO 'gibbonuser'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Step 4: Download Gibbon (Separate Directory)

```bash
# Create NEW directory (won't touch wifi-system)
cd /var/www
sudo mkdir -p school-portal
cd school-portal

# Clone Gibbon
sudo git clone https://github.com/GibbonEdu/core.git gibbon
cd gibbon

# Set permissions
sudo chown -R www-data:www-data /var/www/school-portal
sudo chmod -R 755 /var/www/school-portal
sudo mkdir -p uploads
sudo chmod 775 uploads
```

### Step 5: Create Separate Nginx Config

```bash
# Create NEW config file (won't touch existing wifi config)
sudo nano /etc/nginx/sites-available/school-portal
```

Add this config:
```nginx
server {
    listen 8080;  # Different port from WiFi system
    server_name _;
    
    root /var/www/school-portal/gibbon;
    index index.php index.html;
    
    access_log /var/log/nginx/school-access.log;
    error_log /var/log/nginx/school-error.log;
    
    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }
    
    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
        fastcgi_index index.php;
        include fastcgi_params;
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
    }
    
    location /uploads {
        internal;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/school-portal /etc/nginx/sites-enabled/
sudo nginx -t  # Test config (won't break existing)
sudo systemctl reload nginx
```

### Step 6: Access Gibbon Installer

```bash
# Get your server IP
curl ifconfig.me

# Open in browser:
http://YOUR_SERVER_IP:8080
```

Follow the web installer:
1. Database: gibbon
2. Username: gibbonuser
3. Password: StrongPassword123!
4. Admin username: admin
5. Admin password: (choose strong password)

---

## Safety Checklist

Before running anything, verify:

- [ ] WiFi system still running on port 3000
- [ ] New Gibbon on different port (8080)
- [ ] Separate MySQL database (gibbon vs wifi_hotspot)
- [ ] Separate directories (/var/www/school-portal vs /var/www/wifi-system)
- [ ] Separate Nginx configs
- [ ] Test WiFi system still works after each step

---

## Quick Test Commands

```bash
# Check WiFi system still running
curl http://localhost:3000

# Check Gibbon running
curl http://localhost:8080

# Check MySQL databases (both should exist)
sudo mysql -u root -p -e "SHOW DATABASES;"

# Check Nginx configs
sudo nginx -t

# Check what's listening on ports
sudo netstat -tulpn | grep LISTEN
```

---

## Rollback Plan (If Something Goes Wrong)

```bash
# Stop Gibbon
sudo systemctl stop php8.1-fpm

# Disable Gibbon Nginx config
sudo rm /etc/nginx/sites-enabled/school-portal
sudo systemctl reload nginx

# Drop Gibbon database
sudo mysql -u root -p -e "DROP DATABASE gibbon; DROP USER 'gibbonuser'@'localhost';"

# Remove Gibbon files
sudo rm -rf /var/www/school-portal

# WiFi system should be completely unaffected
```

---

## Time Estimate

- Step 1-2: 10 minutes (install Node.js, PHP)
- Step 3: 5 minutes (create database)
- Step 4: 10 minutes (download Gibbon)
- Step 5: 10 minutes (configure Nginx)
- Step 6: 15 minutes (run installer, configure)

**Total: ~50 minutes**

---

## Demo to School Leadership

Once setup:

1. **Show Website**: Deploy to Vercel (10 min)
   - Share link: https://abc-progressive.vercel.app

2. **Show Portal**: Point to your server
   - Share link: http://YOUR_IP:8080
   - Login with admin credentials
   - Show: Students, Attendance, Grades, Reports

3. **Show Integration**: Explain how they connect
   - Website for parents/public
   - Portal for staff
   - SMS for notifications

---

## Production Recommendations

After demo, if approved:

**Option A** (Recommended):
- Move to dedicated $6/month DigitalOcean droplet
- Keep WiFi system separate
- Use proper domain (portal.abcprogressiveschool.com)

**Option B** (Keep on current server):
- Add proper domain
- Add SSL certificate
- Keep on port 8080 or use subdomain
- Monitor resources (RAM, CPU)

---

## Resource Usage

Gibbon is lightweight:
- RAM: ~200MB
- CPU: Minimal
- Disk: ~500MB

Your server has 7.1GB free, so plenty of space.

---

## Questions?

- **Will this affect WiFi system?** No, completely isolated
- **Can I remove it easily?** Yes, follow rollback plan
- **Is it safe?** Yes, different ports, databases, directories
- **How long to set up?** ~50 minutes
- **Can I demo today?** Yes, if you start now

Ready to proceed? Let me know and I'll guide you through each step!
