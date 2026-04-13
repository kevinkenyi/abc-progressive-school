# ABC Progressive School - Deployment Checklist

## Phase 1: Domain & Infrastructure Setup

- [ ] Register domain: `abcprogressiveschool.com` (or alternative)
- [ ] Set up DNS records on DigitalOcean:
  - [ ] A record for `@` → droplet IP
  - [ ] A record for `www` → droplet IP  
  - [ ] A record for `portal` → droplet IP
- [ ] Verify DNS propagation (use `dig` or online DNS checker)

## Phase 2: Server Setup (Gibbon Portal)

### MySQL Installation
- [ ] Install MySQL 8.0: `sudo apt install mysql-server -y`
- [ ] Run secure installation: `sudo mysql_secure_installation`
- [ ] Create database: `gibbon`
- [ ] Create user: `gibbonuser` with strong password
- [ ] Grant privileges to user

### PHP Installation
- [ ] Install PHP 8.1 and extensions:
  ```bash
  sudo apt install php8.1 php8.1-fpm php8.1-mysql php8.1-curl \
  php8.1-gd php8.1-intl php8.1-mbstring php8.1-xml php8.1-zip php8.1-ldap -y
  ```

### Gibbon Installation
- [ ] Clone Gibbon: `git clone https://github.com/GibbonEdu/core.git /var/www/gibbon`
- [ ] Set permissions: `sudo chown -R www-data:www-data /var/www/gibbon`
- [ ] Create uploads directory: `sudo mkdir -p /var/www/gibbon/uploads`
- [ ] Set uploads permissions: `sudo chmod 775 /var/www/gibbon/uploads`

### Nginx Configuration
- [ ] Create Nginx config: `/etc/nginx/sites-available/gibbon`
- [ ] Enable site: `sudo ln -s /etc/nginx/sites-available/gibbon /etc/nginx/sites-enabled/`
- [ ] Test config: `sudo nginx -t`
- [ ] Reload Nginx: `sudo systemctl reload nginx`

### SSL Certificate
- [ ] Install Certbot: `sudo apt install certbot python3-certbot-nginx -y`
- [ ] Get certificate: `sudo certbot --nginx -d portal.abcprogressiveschool.com`
- [ ] Verify auto-renewal: `sudo certbot renew --dry-run`

### Gibbon Web Installer
- [ ] Visit `https://portal.abcprogressiveschool.com`
- [ ] Complete installation wizard
- [ ] Save admin credentials securely
- [ ] Verify installation successful

## Phase 3: Gibbon Configuration

### Academic Setup
- [ ] Set school name: "ABC Progressive School"
- [ ] Set address: Thongpiny, Juba, South Sudan
- [ ] Create academic year: 2025/2026
- [ ] Set term dates (Term 1, 2, 3)
- [ ] Create year groups: P1, P2, P3, P4, P5, P6, P7, P8
- [ ] Create form groups: P1A, P2A, etc.
- [ ] Create subjects: English, Mathematics, Science, Social Studies, etc.
- [ ] Create grading scale: A=80-100, B=65-79, C=50-64, D=40-49, F=0-39

### User Accounts
- [ ] Create Principal account (Administrator role)
- [ ] Create teacher accounts (Teacher role)
- [ ] Create Bursar/Clerk account (Support role)
- [ ] Assign teachers to classes and subjects

### SMS Integration (Africa's Talking)
- [ ] Create Africa's Talking account
- [ ] Create production app: "ABCProgressive"
- [ ] Copy API key
- [ ] Register sender ID: "ABCSchool"
- [ ] Purchase SMS credits
- [ ] Configure in Gibbon: Admin → System Settings → Messenger
- [ ] Test SMS delivery with one number

### Appearance Customization
- [ ] Create custom theme: `/var/www/gibbon/themes/ABCProgressive/`
- [ ] Update colors: Navy (#0E2D5B), Blue (#1A5CB8), Gold (#C8A84B)
- [ ] Upload school logo
- [ ] Test theme on desktop and mobile

### Report Card Setup
- [ ] Create report card template: "ABC Term Report Card"
- [ ] Include: logo, student info, marks table, comments, signature
- [ ] Generate test report card
- [ ] Verify PDF downloads correctly

## Phase 4: Public Website Deployment

### Build & Deploy
- [ ] Clone website repository
- [ ] Install dependencies: `npm install`
- [ ] Build production: `npm run build`
- [ ] Copy `dist/` to `/var/www/abc-school/`
- [ ] Set permissions: `sudo chown -R www-data:www-data /var/www/abc-school/`

### Nginx Configuration (Website)
- [ ] Create Nginx config: `/etc/nginx/sites-available/abc-school`
- [ ] Enable site: `sudo ln -s /etc/nginx/sites-available/abc-school /etc/nginx/sites-enabled/`
- [ ] Test config: `sudo nginx -t`
- [ ] Reload Nginx: `sudo systemctl reload nginx`

### SSL Certificate (Website)
- [ ] Get certificate: `sudo certbot --nginx -d abcprogressiveschool.com -d www.abcprogressiveschool.com`
- [ ] Verify HTTPS works

### Content Updates
- [ ] Replace placeholder images with actual school photos
- [ ] Update contact information (phone numbers, email)
- [ ] Add real news articles to `app/data/news.json`
- [ ] Update gallery images
- [ ] Verify all links work

## Phase 5: Testing

### Website Testing
- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Forms submit successfully (test with real email)
- [ ] Mobile responsive on 375px screen
- [ ] Images load properly
- [ ] News articles display correctly
- [ ] Gallery page works
- [ ] Portal redirect works

### Gibbon Testing
- [ ] Admin can log in
- [ ] Teacher can log in
- [ ] Enroll test student
- [ ] Mark attendance for test student
- [ ] Enter marks for test student
- [ ] Generate test report card PDF
- [ ] Send test SMS to one number
- [ ] Verify SMS received

### Cross-Browser Testing
- [ ] Chrome (desktop)
- [ ] Firefox (desktop)
- [ ] Safari (desktop)
- [ ] Chrome (Android)
- [ ] Safari (iOS)

### Performance Testing
- [ ] Website loads in < 3 seconds on 4G
- [ ] Gibbon portal loads on mobile
- [ ] Images optimized and compressed

## Phase 6: Handover Preparation

### Documentation
- [ ] Create admin guide for Kevin
- [ ] Document how to add news articles
- [ ] Document how to update gallery
- [ ] Document how to enroll students in Gibbon
- [ ] Document SMS sending process

### Credentials & Access
- [ ] Provide Kevin with:
  - [ ] Gibbon admin username/password
  - [ ] MySQL root password
  - [ ] Africa's Talking API credentials
  - [ ] Server SSH access
  - [ ] Domain registrar login
  - [ ] DigitalOcean account access

### Backup Setup
- [ ] Set up automated MySQL backups (daily)
- [ ] Set up automated file backups (weekly)
- [ ] Test backup restoration
- [ ] Document backup/restore process

## Phase 7: Go-Live

### Pre-Launch
- [ ] Final content review
- [ ] Final testing on all devices
- [ ] Verify all credentials work
- [ ] Verify email delivery works
- [ ] Verify SMS delivery works

### Launch
- [ ] Announce website to school community
- [ ] Train staff on Gibbon usage
- [ ] Monitor for issues in first 48 hours
- [ ] Be available for support

### Post-Launch
- [ ] Monitor server resources
- [ ] Check error logs
- [ ] Verify SMS credits sufficient
- [ ] Schedule follow-up with Kevin after 1 week

## Ongoing Costs Summary

| Item | Provider | Cost | Frequency |
|------|----------|------|-----------|
| Domain | Namecheap/GoDaddy | ~$12-15 USD | Annual |
| DigitalOcean Droplet | DigitalOcean | ~$6 USD (shared) | Monthly |
| SSL Certificate | Let's Encrypt | Free | Auto-renews |
| Gibbon Software | Open Source | Free | N/A |
| SMS Credits | Africa's Talking | ~$5-10 per term | Per use |

## Emergency Contacts

- **Kevin** (Technical Lead): [phone/email]
- **DigitalOcean Support**: support.digitalocean.com
- **Africa's Talking Support**: help.africastalking.com
- **Gibbon Community**: gibbonedu.org/support

## Notes

- Keep all passwords in a secure password manager
- Document any deviations from this checklist
- Take screenshots of successful configurations
- Keep a log of all changes made to the server
