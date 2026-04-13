# SMS Integration Guide - Africa's Talking

## Overview

This guide covers integrating Africa's Talking SMS service with Gibbon to send messages to parents about:
- Fee reminders
- Report card availability
- School announcements
- Attendance alerts
- Emergency notifications

## Prerequisites

- Gibbon installed and configured
- Valid phone numbers for all parents (format: +211xxxxxxxxx)
- Credit/debit card for purchasing SMS credits

## Step 1: Create Africa's Talking Account

1. Go to https://africastalking.com
2. Click "Sign Up"
3. Fill in registration details:
   - Full Name
   - Email
   - Phone Number
   - Country: South Sudan
   - Password
4. Verify email address
5. Login to dashboard

## Step 2: Create Production App

1. In dashboard, click "Apps" → "Create App"
2. App Name: `ABCProgressive`
3. Select "Production" (not Sandbox)
4. Click "Create"

## Step 3: Get API Credentials

1. Go to your app dashboard
2. Click "Settings" → "API Key"
3. Click "Generate API Key"
4. **SAVE THESE SECURELY:**
   - Username: (your Africa's Talking username)
   - API Key: (long string starting with "atsk_")

## Step 4: Register Sender ID

A Sender ID is what appears as the sender name on SMS messages.

1. Go to "SMS" → "Sender IDs"
2. Click "Request Sender ID"
3. Fill in form:
   - Sender ID: `ABCSchool` (max 11 characters, no spaces)
   - Purpose: Educational institution notifications
   - Sample Message: "Dear parent, Term 2 results are ready for collection. Please visit ABC Progressive School office."
4. Submit request

**Note:** Sender ID approval takes 24-48 hours. You'll receive email notification.

## Step 5: Purchase SMS Credits

1. Go to "Billing" → "Buy Airtime"
2. Select amount (recommended: start with $20 USD = ~2000 SMS)
3. Enter payment details
4. Complete purchase

**SMS Pricing (approximate):**
- South Sudan: ~$0.01 per SMS
- 1 SMS = 160 characters
- Longer messages split into multiple SMS

## Step 6: Configure Gibbon

### Enable SMS in Gibbon

1. Login to Gibbon as Administrator
2. Go to **Admin → System Settings → Messenger**
3. Find "SMS Settings" section
4. Configure:

```
SMS Gateway: Africa's Talking
API Username: [your AT username]
API Key: [your AT API key]
Sender ID: ABCSchool
```

5. Click "Submit"

### Test SMS

1. Go to **Messenger → New Message**
2. Select "SMS" as delivery method
3. Recipients: Add your own phone number
4. Message: "Test message from ABC Progressive School"
5. Click "Send"
6. Check your phone for message

**If test fails:**
- Verify API credentials are correct
- Check Sender ID is approved
- Ensure phone number format is +211xxxxxxxxx
- Check SMS credits balance

## Step 7: Configure Parent Phone Numbers

### Ensure Correct Format

All parent phone numbers must be in international format:
- ✅ Correct: +211912345678
- ❌ Wrong: 0912345678
- ❌ Wrong: 912345678

### Update Existing Numbers

1. Go to **People → Manage Families**
2. For each family, click "Edit"
3. Update parent phone numbers to +211 format
4. Save

### Bulk Update (if needed)

```sql
-- Connect to MySQL
mysql -u gibbonuser -p gibbon

-- Update phone numbers (add +211 prefix if missing)
UPDATE gibbonPerson 
SET phone1 = CONCAT('+211', SUBSTRING(phone1, 2))
WHERE phone1 LIKE '0%' AND phone1 NOT LIKE '+%';

-- Verify updates
SELECT gibbonPersonID, surname, firstName, phone1 
FROM gibbonPerson 
WHERE phone1 IS NOT NULL;
```

## Step 8: Common SMS Use Cases

### 1. Fee Reminders

**Navigate to:** Finance → Invoices → Outstanding Fees

1. Select students with outstanding fees
2. Click "Actions" → "Send SMS Reminder"
3. Message template:
```
Dear parent, your child [STUDENT NAME] has an outstanding fee balance of [AMOUNT] SSP. Please visit the school office to settle. Thank you. - ABC Progressive School
```
4. Review recipients
5. Click "Send"

### 2. Report Card Notifications

**Navigate to:** Messenger → New Message

1. Recipients: Select form group (e.g., P3A)
2. Role: Parents
3. Message:
```
Dear parent, Term 2 report cards for [FORM GROUP] are ready for collection. Please visit ABC Progressive School office Mon-Fri 8AM-4PM with your ID. Thank you.
```
4. Send

### 3. Attendance Alerts

**Navigate to:** Attendance → Take Attendance

After marking attendance:
1. Messenger → New Message
2. Recipients: Parents of absent students
3. Message:
```
Dear parent, [STUDENT NAME] was absent from school today [DATE]. If this is unexpected, please contact the school office. - ABC Progressive School
```

### 4. School Announcements

**Navigate to:** Messenger → New Message

1. Recipients: All parents (or specific year groups)
2. Message examples:

**Sports Day:**
```
ABC Progressive School Sports Day is on April 28th, 9AM-3PM. All parents are invited to attend. See you there!
```

**School Closure:**
```
ABC Progressive School will be closed on [DATE] due to [REASON]. Classes resume on [DATE]. Thank you for your understanding.
```

**Fee Deadline:**
```
Reminder: Term 2 fees are due by [DATE]. Please visit the school office to make payment. Thank you. - ABC Progressive School
```

## Step 9: SMS Best Practices

### Message Length
- Keep under 160 characters to avoid splitting
- Use abbreviations where appropriate
- Be clear and concise

### Timing
- Send between 8AM - 6PM
- Avoid weekends for non-urgent messages
- Don't send multiple messages in short succession

### Tone
- Professional but friendly
- Always include school name
- Use "Dear parent" or "Dear guardian"
- End with "Thank you" or school name

### Frequency
- Don't spam parents
- Limit to important notifications only
- Recommended: 2-3 messages per week maximum

## Step 10: Monitor SMS Usage

### Check Balance

1. Login to Africa's Talking dashboard
2. Go to "Billing" → "Balance"
3. View remaining SMS credits

### View SMS History

1. Go to "SMS" → "Reports"
2. Filter by date range
3. Download reports for record-keeping

### Set Up Low Balance Alerts

1. Go to "Settings" → "Notifications"
2. Enable "Low Balance Alert"
3. Set threshold (e.g., alert when below 100 SMS)
4. Add email for notifications

## Step 11: Bulk SMS Campaigns

For large announcements (e.g., term start, school events):

1. **Messenger → New Message**
2. Recipients: "All Parents" or specific year groups
3. Compose message
4. **Important:** Preview recipient count
5. Calculate cost: (recipient count × message parts)
6. Verify sufficient credits
7. Send

**Example Cost Calculation:**
- 400 parents
- 1 SMS per parent (160 chars)
- Cost: 400 × $0.01 = $4.00

## Troubleshooting

### Message Not Delivered

**Check:**
1. Phone number format (+211xxxxxxxxx)
2. SMS credits balance
3. Sender ID approved
4. Network coverage in recipient area

**View Delivery Reports:**
1. Africa's Talking dashboard → SMS → Reports
2. Check delivery status:
   - Success: Message delivered
   - Failed: Check phone number
   - Pending: Network delay

### API Errors in Gibbon

**Check Gibbon logs:**
```bash
sudo tail -f /var/www/gibbon/uploads/logs/error.log
```

**Common errors:**
- "Invalid API Key": Re-enter credentials
- "Insufficient Balance": Top up credits
- "Invalid Phone Number": Check format

### Sender ID Not Working

If messages show random numbers instead of "ABCSchool":
1. Check Sender ID approval status
2. Wait 24-48 hours after registration
3. Contact Africa's Talking support if delayed

## Cost Management

### Monthly Budget Planning

**Estimate monthly SMS usage:**
- Fee reminders: 50 students × 3 reminders = 150 SMS
- Report cards: 400 parents × 3 terms = 1200 SMS/year = 100 SMS/month
- Announcements: 400 parents × 4 messages = 1600 SMS/month
- Attendance alerts: 20 absences × 20 days = 400 SMS/month

**Total estimated:** ~2250 SMS/month = ~$22.50/month

### Cost Reduction Tips

1. **Batch messages**: Send one message per family, not per student
2. **Use email when possible**: For non-urgent communications
3. **Target specific groups**: Don't send to all parents if not needed
4. **Optimize message length**: Keep under 160 characters
5. **Reduce frequency**: Combine multiple updates into one message

## Alternative: GeoPoll (Backup)

If Africa's Talking doesn't work in South Sudan:

1. Go to https://www.geopoll.com
2. Sign up for SMS API access
3. GeoPoll explicitly covers South Sudan
4. Integration process similar to Africa's Talking

**Note:** GeoPoll may have higher costs but better South Sudan coverage.

## Compliance & Privacy

### Data Protection

- Store phone numbers securely in Gibbon
- Don't share parent phone numbers with third parties
- Use SMS only for school-related communications
- Allow parents to opt-out if requested

### Message Content

- Don't include sensitive information (grades, medical info)
- Keep messages professional
- Don't use SMS for disciplinary issues
- Use for notifications only, not conversations

## Training Staff

### For Teachers

1. How to mark attendance
2. How to send absence alerts
3. When to notify parents via SMS

### For Bursar/Finance

1. How to send fee reminders
2. How to check payment status
3. How to generate fee reports

### For Admin

1. How to send school-wide announcements
2. How to monitor SMS usage
3. How to top up credits
4. How to troubleshoot issues

## Maintenance Checklist

**Weekly:**
- [ ] Check SMS credit balance
- [ ] Review delivery reports
- [ ] Address any failed messages

**Monthly:**
- [ ] Top up SMS credits if needed
- [ ] Review SMS usage patterns
- [ ] Download usage reports for records

**Termly:**
- [ ] Verify all parent phone numbers current
- [ ] Update phone numbers for new students
- [ ] Review SMS effectiveness with staff

## Support Contacts

**Africa's Talking Support:**
- Email: support@africastalking.com
- Help Center: https://help.africastalking.com
- Phone: Check website for regional numbers

**Gibbon SMS Issues:**
- Community Forum: https://ask.gibbonedu.org
- Documentation: https://docs.gibbonedu.org

## Success Metrics

Track these to measure SMS effectiveness:

1. **Delivery Rate**: % of messages successfully delivered
2. **Fee Collection**: Improvement after SMS reminders
3. **Parent Engagement**: Response to announcements
4. **Attendance**: Reduction in unexplained absences
5. **Cost per Message**: Monitor for budget planning

## Next Steps

After SMS integration:
1. Train all staff on SMS usage
2. Create message templates for common scenarios
3. Set up monthly credit top-up reminder
4. Establish SMS usage policy
5. Communicate SMS service to parents
