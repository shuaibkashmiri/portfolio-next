# Resend Email Integration Setup

## Overview
Your portfolio now sends automated emails using Resend when someone submits the contact form.

## Features
- ✅ **Admin Notification**: You receive inquiries at 3 email addresses
  - bhatshoaibmushtaq@gmail.com
  - contact@shoaibcodes.info
  - ping@shoaibcodes.info
  
- ✅ **User Confirmation**: Users receive a professional confirmation email from `noreply@shoaibcodes.info`

## Setup Steps

### 1. Create Resend Account
1. Go to [resend.com](https://resend.com)
2. Sign up for a free account (100 emails/day free)

### 2. Verify Your Domain
1. In Resend dashboard, go to **Domains**
2. Click **Add Domain**
3. Enter: `shoaibcodes.info`
4. Add the DNS records Resend provides to your domain provider:
   - SPF Record
   - DKIM Records
   - DMARC Record (optional but recommended)

**Example DNS Records:**
```
Type: TXT
Name: @ or shoaibcodes.info
Value: v=spf1 include:_spf.resend.com ~all

Type: TXT
Name: resend._domainkey
Value: (provided by Resend)

Type: MX
Name: @
Value: feedback-smtp.resend.com
Priority: 10
```

### 3. Get Your API Key
1. In Resend dashboard, go to **API Keys**
2. Click **Create API Key**
3. Name it: `Portfolio Contact Form`
4. Copy the API key (starts with `re_`)

### 4. Add API Key to Environment
Open your `.env.local` file and replace:
```
RESEND_API_KEY=your_resend_api_key_here
```

With your actual key:
```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 5. Restart Your Server
```bash
# Stop the server (Ctrl+C)
npm run dev
```

## Testing

### Test the Contact Form
1. Open your portfolio: http://localhost:3000
2. Click the Contact button
3. Fill out the form with a test email
4. Submit

### Expected Results
- ✅ Form submission succeeds
- ✅ You receive 3 emails (at your 3 email addresses) with the inquiry details
- ✅ The user receives a confirmation email

## Email Templates

### Admin Email (What You Receive)
- Subject: "New Contact Form Submission from [Name]"
- Contains: Name, Email, Phone, Message
- Beautifully formatted with purple branding

### User Confirmation Email
- Subject: "Thank you for reaching out!"
- Professional acknowledgment
- Lists all your contact methods
- Purple branded template

## Email Addresses Used

### Sending Address (From)
- `noreply@shoaibcodes.info` - Automated emails to users
- `Portfolio Contact <noreply@shoaibcodes.info>` - Inquiry notifications

### Receiving Addresses (To)
- `bhatshoaibmushtaq@gmail.com` - Primary email
- `contact@shoaibcodes.info` - Business email
- `ping@shoaibcodes.info` - General inquiries

## Troubleshooting

### Emails Not Sending
1. Check your API key is correct in `.env.local`
2. Verify your domain in Resend dashboard (should show green checkmark)
3. Check Resend dashboard logs for errors
4. Ensure you haven't exceeded free tier limit (100/day)

### Domain Not Verified
1. Wait 24-48 hours for DNS propagation
2. Use `dig` or online DNS checker to verify records
3. Contact your domain provider if issues persist

### User Not Receiving Confirmation
1. Check spam folder
2. Verify the email address entered was correct
3. Check Resend logs for delivery status

## API Endpoints

### POST /api/send-email
Handles sending both admin and user emails

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "message": "Hello, I'd like to work with you"
}
```

**Response (Success):**
```json
{
  "message": "Emails sent successfully"
}
```

**Response (Error):**
```json
{
  "error": "Failed to send emails",
  "details": "Error message"
}
```

## Free Tier Limits
- **100 emails/day**
- **1 verified domain**
- All features included

## Production Deployment
When deploying to production (Vercel, etc.):
1. Add `RESEND_API_KEY` to your environment variables
2. Ensure domain is verified
3. Update `NEXTAUTH_URL` to your production domain

## Contact
If you have questions about Resend setup:
- Resend Docs: https://resend.com/docs
- Resend Support: support@resend.com
