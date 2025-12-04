# Contact Form Setup Guide

Your contact form is now ready! Here's how to set up email delivery:

## Quick Setup Options

### Option 1: Resend (Recommended)

1. Sign up at [resend.com](https://resend.com)
2. Get your API key from the dashboard
3. Install Resend: `npm install resend`
4. Add to your `.env.local`:
   ```
   RESEND_API_KEY=your_api_key_here
   RESEND_FROM_EMAIL=contact@yourdomain.com
   RESEND_TO_EMAIL=your-email@gmail.com
   ```
5. Uncomment the Resend code in `src/app/api/contact/route.ts`

### Option 2: Gmail SMTP

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password for your Gmail account
3. Install nodemailer: `npm install nodemailer @types/nodemailer`
4. Add to your `.env.local`:
   ```
   GMAIL_USER=your-email@gmail.com
   GMAIL_APP_PASSWORD=your_app_password
   ```
5. Uncomment the Nodemailer code in `src/app/api/contact/route.ts`

### Option 3: EmailJS (Client-side)

1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Set up your email service and template
3. Install EmailJS: `npm install emailjs-com`
4. Add your keys to `.env.local` (with NEXT*PUBLIC* prefix)
5. Modify the form to use EmailJS directly

## Form Features

✅ **Responsive design** - Works on all devices
✅ **Form validation** - Required fields and email format
✅ **Loading states** - Shows spinner while sending
✅ **Success/Error feedback** - User-friendly messages
✅ **Accessible** - Proper labels and ARIA attributes
✅ **Modern animations** - Smooth transitions with Framer Motion

## Customization

You can easily customize:

- Colors in the Tailwind classes
- Form fields (add/remove as needed)
- Email templates
- Success/error messages
- Animation timings

## Security Notes

- Always validate on both client and server side
- Use environment variables for sensitive data
- Consider rate limiting for production use
- Add CORS headers if needed for external integrations

## Need Help?

Feel free to reach out if you need help setting up any of these email services!
