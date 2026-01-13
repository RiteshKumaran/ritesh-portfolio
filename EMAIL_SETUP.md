# Email Integration Setup Guide

Your contact form is now integrated with Resend to send emails directly to your inbox!

## What Changed

1. ✅ Changed "Company/Project" field to "Subject" (required field)
2. ✅ Updated API route to use Resend email service
3. ✅ Beautiful HTML email template with your branding
4. ✅ Reply-to functionality so you can respond directly from your email

## Setup Steps

### 1. Get Your Resend API Key

1. Go to [resend.com](https://resend.com) and sign up
2. Navigate to **API Keys** in the dashboard
3. Click **Create API Key**
4. Copy your API key

### 2. Set Up Environment Variables

Create a `.env.local` file in your project root:

```bash
# In /Users/riteshkumaran/Documents/projects/ritesh-portfolio-modern/.env.local
RESEND_API_KEY=re_your_api_key_here
CONTACT_EMAIL=riteshkumaran.dev@gmail.com
```

**Important:** Add `.env.local` to your `.gitignore` if it's not already there!

### 3. Verify Your Domain (Optional but Recommended)

For production, you should verify your domain:

1. Go to Resend Dashboard → **Domains**
2. Click **Add Domain**
3. Add your domain (e.g., `riteshkumaran.dev`)
4. Follow DNS verification steps
5. Update the `from` field in `/src/app/api/contact/route.ts`:
   ```typescript
   from: "Contact Form <contact@riteshkumaran.dev>";
   ```

### 4. Test It Out

1. Start your dev server: `npm run dev`
2. Go to your contact form
3. Fill in all fields (name, email, subject, message)
4. Submit the form
5. Check your email inbox!

## How It Works

1. User fills out the contact form
2. Form data is sent to `/api/contact`
3. Resend API sends a formatted email to your inbox
4. Email includes:
   - Sender's name and email (with reply-to)
   - Subject line
   - Message content
   - Beautiful branded design

## Free Tier Limits

Resend free tier includes:

- 100 emails per day
- 3,000 emails per month
- Perfect for a portfolio contact form!

## Troubleshooting

### Emails not sending?

- Check your `RESEND_API_KEY` in `.env.local`
- Make sure the file is in the project root
- Restart your dev server after adding env variables

### Emails going to spam?

- Verify your domain in Resend (production only)
- Use a verified sender email address

### Still having issues?

- Check the browser console for errors
- Check terminal logs for API errors
- Make sure all form fields are filled

## Email Preview

When someone submits your form, you'll receive an email that looks like this:

```
Subject: [Their Subject] - from [Their Name]
From: Contact Form <onboarding@resend.dev>
Reply-To: [Their Email]

┌──────────────────────────────────────┐
│  New Contact Form Submission         │
└──────────────────────────────────────┘

From: John Doe (john@example.com)
Subject: Project Collaboration
Message:
  Hi! I'd love to discuss a potential project...
```

---

🎉 Your contact form is now fully functional!
