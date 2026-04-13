# Offline Capability Guide

## Overview

This guide covers setting up offline/low-connectivity access for ABC Progressive School, addressing the Juba network conditions mentioned in the brief.

## The Challenge

- Unreliable internet connectivity in Juba
- Teachers need to mark attendance and enter grades daily
- School operations can't stop when internet is down
- 4G/3G may be intermittent

## Solution Architecture

The brief recommends a **simple, practical approach** rather than complex PWA architecture:

### Option 1: Local WiFi with 4G Backup (Recommended)

**Hardware Needed:**
- TP-Link 4G LTE Router (~$40-60 USD)
- South Sudan SIM card with data plan
- Basic WiFi router (if not included)

**How It Works:**
1. Install 4G router at school with local SIM
2. Create local WiFi network
3. Teachers connect to school WiFi
4. Gibbon runs on DigitalOcean server
5. Access via WiFi → 4G → Internet → Server

**Advantages:**
- Simple setup
- No complex offline sync
- All data centralized
- Works for multiple teachers simultaneously
- Reliable within school grounds

**Setup Steps:**

```bash
# 1. Purchase recommended router
# TP-Link TL-MR6400 or similar 4G LTE router

# 2. Insert South Sudan SIM card with data plan
# Recommended: 10-20GB per month

# 3. Configure router
# - Set WiFi name: "ABC_Progressive_Staff"
# - Set strong WiFi password
# - Enable 4G connection
# - Set DNS: 8.8.8.8, 8.8.4.4

# 4. Test connection
# - Connect device to WiFi
# - Access portal.abcprogressiveschool.com
# - Verify Gibbon loads
```

### Option 2: Local Server (For Very Poor Connectivity)

If internet is consistently unavailable, run Gibbon locally.

**Hardware Needed:**
- Raspberry Pi 4 (4GB RAM) ~$55 USD, OR
- Intel NUC or mini PC ~$150-300 USD
- MicroSD card (32GB+) for Raspberry Pi
- Power supply
- Ethernet cable

**How It Works:**
1. Install Gibbon on local device
2. Connect to school's local network
3. Teachers access via local IP (e.g., 192.168.1.100)
4. No internet required for daily operations
5. Nightly sync to cloud backup

**Setup Steps:**

#### Install Ubuntu Server on Raspberry Pi

```bash
# 1. Download Ubuntu Server 22.04 LTS for Raspberry Pi
# https://ubuntu.com/download/raspberry-pi

# 2. Flash to microSD using Raspberry Pi Imager
# https://www.raspberrypi.com/software/

# 3. Insert SD card and boot Raspberry Pi

# 4. Connect via SSH (default user: ubuntu, password: ubuntu)
ssh ubuntu@[raspberry-pi-ip]

# 5. Update system
sudo apt update && sudo apt upgrade -y

# 6. Set static IP
sudo nano /etc/netplan/50-cloud-init.yaml
```

Add:
```yaml
network:
  version: 2
  ethernets:
    eth0:
      dhcp4: no
      addresses:
        - 192.168.1.100/24
      gateway4: 192.168.1.1
      nameservers:
        addresses: [8.8.8.8, 8.8.4.4]
```

Apply:
```bash
sudo netplan apply
```

#### Install Gibbon on Local Server

Follow the same steps as in GIBBON_SETUP_GUIDE.md, but:
- Use local IP instead of domain
- Skip SSL certificate (use HTTP locally)
- Access via: `http://192.168.1.100`

#### Set Up Nightly Cloud Backup

```bash
# Create backup script
sudo nano /usr/local/bin/sync-to-cloud.sh
```

Add:
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/tmp/gibbon-backup"
REMOTE_SERVER="user@your-droplet-ip"
REMOTE_DIR="/var/backups/gibbon-local"

# Create backup directory
mkdir -p $BACKUP_DIR

# Backup database
mysqldump -u gibbonuser -p'PASSWORD' gibbon > $BACKUP_DIR/gibbon_$DATE.sql

# Backup uploads
tar -czf $BACKUP_DIR/uploads_$DATE.tar.gz /var/www/gibbon/uploads

# Sync to cloud (requires SSH key setup)
scp $BACKUP_DIR/* $REMOTE_SERVER:$REMOTE_DIR/

# Cleanup
rm -rf $BACKUP_DIR

# Log
echo "Backup completed at $(date)" >> /var/log/gibbon-sync.log
```

Make executable and schedule:
```bash
sudo chmod +x /usr/local/bin/sync-to-cloud.sh

# Schedule for 2 AM daily
sudo crontab -e
```

Add:
```
0 2 * * * /usr/local/bin/sync-to-cloud.sh
```

### Option 3: Hybrid Approach (Best of Both)

Combine both options:
- Primary: Cloud-hosted Gibbon (DigitalOcean)
- Backup: Local Raspberry Pi with Gibbon
- 4G router for connectivity

**When to use each:**
- **Normal days**: Use cloud Gibbon via 4G WiFi
- **Internet down**: Switch to local Gibbon
- **Nightly**: Sync local → cloud

## Mobile Optimization

Since teachers may access on phones, optimize Gibbon for mobile:

### 1. Enable Mobile Theme

In Gibbon:
1. Admin → System Settings → System Settings
2. Theme: Select mobile-friendly theme
3. Enable "Mobile Responsive" option

### 2. Create Mobile Shortcuts

For Android:
1. Open Chrome
2. Navigate to Gibbon portal
3. Menu → "Add to Home Screen"
4. Icon appears on home screen like an app

For iOS:
1. Open Safari
2. Navigate to Gibbon portal
3. Share → "Add to Home Screen"

### 3. Optimize for Slow Connections

In Gibbon settings:
- Disable unnecessary modules
- Reduce image sizes
- Enable caching
- Minimize external resources

## Attendance Marking Offline

### Quick Attendance Mode

For very slow connections:

1. **Print Class Lists**
   - Print weekly attendance sheets
   - Mark on paper during class
   - Enter into Gibbon when connection available

2. **Bulk Entry**
   - Gibbon supports bulk attendance entry
   - Enter full day's attendance at once
   - Faster than individual entries

3. **Mobile App Alternative**
   - Use Gibbon mobile app (if available)
   - Caches data locally
   - Syncs when connection restored

## Data Usage Optimization

### Reduce Bandwidth

**In Gibbon:**
```bash
# Enable compression in Nginx
sudo nano /etc/nginx/sites-available/gibbon
```

Add inside `server` block:
```nginx
# Enable gzip compression
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/javascript application/json;
```

**Disable Heavy Features:**
- Admin → System Settings → Disable "Google Analytics"
- Disable external font loading
- Reduce image quality in uploads

### Monitor Data Usage

```bash
# Install vnstat for monitoring
sudo apt install vnstat -y

# Enable monitoring
sudo vnstat -u -i eth0

# View daily usage
vnstat -d

# View monthly usage
vnstat -m
```

## Troubleshooting Connectivity Issues

### Test Connection Speed

```bash
# Install speedtest
sudo apt install speedtest-cli -y

# Run test
speedtest-cli
```

**Minimum requirements:**
- Download: 1 Mbps (basic usage)
- Upload: 512 Kbps (basic usage)
- Latency: < 500ms

### Check if Gibbon is Accessible

```bash
# From teacher's device
ping portal.abcprogressiveschool.com

# Check HTTP response
curl -I https://portal.abcprogressiveschool.com
```

### Common Issues

**Issue: "Page won't load"**
- Check WiFi connection
- Verify 4G router has signal
- Check data balance on SIM
- Try accessing from different device

**Issue: "Very slow loading"**
- Clear browser cache
- Disable images in browser
- Use "Quick Entry" modes in Gibbon
- Consider local server option

**Issue: "Connection drops frequently"**
- Check 4G signal strength
- Reposition router for better signal
- Consider external antenna for router
- Switch to local server option

## Network Setup Recommendations

### School Network Layout

```
Internet (4G)
    ↓
4G LTE Router (192.168.1.1)
    ↓
WiFi Network: "ABC_Progressive_Staff"
    ↓
├── Teacher Phone 1 (192.168.1.101)
├── Teacher Phone 2 (192.168.1.102)
├── Admin Computer (192.168.1.103)
├── Bursar Computer (192.168.1.104)
└── Local Server (192.168.1.100) [Optional]
```

### WiFi Configuration

**SSID:** ABC_Progressive_Staff
**Password:** [Strong password, 12+ characters]
**Security:** WPA2-PSK
**Channel:** Auto (or 1, 6, 11 for 2.4GHz)
**Frequency:** 2.4GHz (better range) or 5GHz (faster, shorter range)

### Access Control

Limit WiFi to staff devices only:

1. Enable MAC address filtering on router
2. Add only authorized devices
3. Change WiFi password monthly
4. Disable guest network

## Cost Analysis

### Option 1: 4G Router (Recommended)

**One-time costs:**
- 4G LTE Router: $40-60
- Installation: $0 (DIY)
- **Total: ~$50**

**Monthly costs:**
- Data plan (10-20GB): $10-20
- **Total: ~$15/month**

### Option 2: Local Server

**One-time costs:**
- Raspberry Pi 4 (4GB): $55
- MicroSD card (32GB): $10
- Power supply: $10
- Case: $10
- **Total: ~$85**

**Monthly costs:**
- Electricity: ~$2
- **Total: ~$2/month**

### Option 3: Hybrid

**One-time costs:**
- 4G Router: $50
- Raspberry Pi setup: $85
- **Total: ~$135**

**Monthly costs:**
- Data plan: $15
- Electricity: $2
- **Total: ~$17/month**

## Training Staff for Offline Scenarios

### What Teachers Need to Know

1. **When internet is working:**
   - Access Gibbon normally
   - Mark attendance immediately
   - Enter grades as usual

2. **When internet is down:**
   - Mark attendance on paper
   - Note grades in notebook
   - Enter into Gibbon when connection restored

3. **How to check connection:**
   - Look for WiFi icon on device
   - Try loading Gibbon portal
   - Ask IT support if unsure

### Emergency Procedures

**If Gibbon is inaccessible:**
1. Use paper attendance sheets (keep in classroom)
2. Record grades in teacher's notebook
3. Notify school admin
4. Enter data when system is back online

**Paper Backup Forms:**
- Print weekly attendance sheets
- Keep blank grade entry forms
- Store in each classroom
- Update Gibbon within 24 hours when possible

## Monitoring & Maintenance

### Weekly Checks

- [ ] Test internet connection speed
- [ ] Verify all teachers can access Gibbon
- [ ] Check 4G router signal strength
- [ ] Review data usage
- [ ] Ensure backups are running

### Monthly Maintenance

- [ ] Restart 4G router
- [ ] Update Gibbon if new version available
- [ ] Review and optimize slow pages
- [ ] Check local server (if used)
- [ ] Top up data plan

### Quarterly Review

- [ ] Assess connectivity reliability
- [ ] Consider upgrading data plan if needed
- [ ] Review offline procedures with staff
- [ ] Update emergency contact procedures

## Alternative Solutions

### If 4G is Unavailable

**Satellite Internet:**
- Starlink (if available in South Sudan)
- More expensive but very reliable
- ~$100/month

**Fixed Wireless:**
- Check local ISPs for wireless broadband
- May be more stable than 4G

**Fiber/DSL:**
- If available in Thongpiny area
- Most reliable but may not be available

## Success Metrics

Track these to measure offline capability:

1. **Uptime**: % of time Gibbon is accessible
2. **Data Entry Lag**: Time between event and Gibbon entry
3. **Teacher Satisfaction**: Survey on system accessibility
4. **Data Accuracy**: Errors from delayed entry
5. **Cost per Month**: Total connectivity costs

## Support Resources

**4G Router Setup:**
- TP-Link Support: https://www.tp-link.com/support/
- YouTube: Search "TP-Link 4G router setup"

**Raspberry Pi:**
- Official Documentation: https://www.raspberrypi.com/documentation/
- Ubuntu Server Guide: https://ubuntu.com/tutorials/how-to-install-ubuntu-on-your-raspberry-pi

**Gibbon Offline:**
- Community Forum: https://ask.gibbonedu.org
- Search: "offline access" or "slow connection"

## Conclusion

The recommended approach for ABC Progressive School:

1. **Start with Option 1** (4G Router + Cloud Gibbon)
   - Lowest cost
   - Easiest setup
   - Sufficient for most scenarios

2. **Add Option 2** (Local Server) only if:
   - Internet is consistently unavailable
   - Budget allows
   - Technical support available

3. **Train staff** on paper backup procedures
   - Always have a fallback
   - Don't let connectivity stop operations

Remember: The goal is **reliable access**, not perfect connectivity. Simple solutions that work are better than complex solutions that fail.
