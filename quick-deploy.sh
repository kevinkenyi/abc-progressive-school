#!/bin/bash

echo "🎓 ABC Progressive School - Safe Quick Deploy"
echo "=============================================="
echo ""
echo "This will set up Gibbon WITHOUT affecting your WiFi system"
echo "Press Ctrl+C to cancel, or Enter to continue..."
read

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Install Node.js
echo -e "${YELLOW}Step 1/6: Installing Node.js...${NC}"
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
echo -e "${GREEN}✓ Node.js installed${NC}"
node -v
npm -v
echo ""

# Step 2: Install PHP
echo -e "${YELLOW}Step 2/6: Installing PHP 8.1...${NC}"
sudo apt install -y php8.1 php8.1-fpm php8.1-mysql php8.1-curl \
  php8.1-gd php8.1-intl php8.1-mbstring php8.1-xml php8.1-zip
echo -e "${GREEN}✓ PHP installed${NC}"
php -v
echo ""

# Step 3: Create MySQL database
echo -e "${YELLOW}Step 3/6: Creating MySQL database...${NC}"
echo "Enter MySQL root password:"
read -s MYSQL_ROOT_PASS

sudo mysql -u root -p"$MYSQL_ROOT_PASS" << EOF
CREATE DATABASE IF NOT EXISTS gibbon CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'gibbonuser'@'localhost' IDENTIFIED BY 'Gibbon2026!';
GRANT ALL PRIVILEGES ON gibbon.* TO 'gibbonuser'@'localhost';
FLUSH PRIVILEGES;
EOF

echo -e "${GREEN}✓ Database created${NC}"
echo "Database: gibbon"
echo "Username: gibbonuser"
echo "Password: Gibbon2026!"
echo ""

# Step 4: Download Gibbon
echo -e "${YELLOW}Step 4/6: Downloading Gibbon...${NC}"
cd /var/www
sudo mkdir -p school-portal
cd school-portal
sudo git clone https://github.com/GibbonEdu/core.git gibbon
cd gibbon
sudo chown -R www-data:www-data /var/www/school-portal
sudo chmod -R 755 /var/www/school-portal
sudo mkdir -p uploads
sudo chmod 775 uploads
echo -e "${GREEN}✓ Gibbon downloaded${NC}"
echo ""

# Step 5: Configure Nginx
echo -e "${YELLOW}Step 5/6: Configuring Nginx...${NC}"
sudo tee /etc/nginx/sites-available/school-portal > /dev/null << 'EOF'
server {
    listen 8080;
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
EOF

sudo ln -s /etc/nginx/sites-available/school-portal /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
echo -e "${GREEN}✓ Nginx configured${NC}"
echo ""

# Step 6: Get server IP
echo -e "${YELLOW}Step 6/6: Getting server info...${NC}"
SERVER_IP=$(curl -s ifconfig.me)
echo -e "${GREEN}✓ Setup complete!${NC}"
echo ""
echo "=============================================="
echo "🎉 Gibbon is ready!"
echo "=============================================="
echo ""
echo "Access Gibbon installer at:"
echo "http://$SERVER_IP:8080"
echo ""
echo "Database credentials:"
echo "  Database: gibbon"
echo "  Username: gibbonuser"
echo "  Password: Gibbon2026!"
echo ""
echo "Next steps:"
echo "1. Open http://$SERVER_IP:8080 in your browser"
echo "2. Follow the installation wizard"
echo "3. Create admin account"
echo "4. Configure school settings"
echo ""
echo "Your WiFi system is still running on port 3000"
echo "=============================================="
