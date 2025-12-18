# Email Setup Guide for Get a Quote Form

## Overview
The "Get a Quote" form uses SMTP to send email notifications to `hello@example.com` when users submit the form.

## Environment Variables Setup

### Step 1: Create `.env.local` file
Create a file named `.env.local` in the root directory of your project.

### Step 2: Configure SMTP Settings

Copy the following template and fill in your SMTP credentials:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your-email@gmail.com
SMTP_PASSWORD=your-app-password-here
```

### Step 3: Gmail Setup (Recommended)

1. **Enable 2-Factor Authentication** on your Google account
2. **Generate an App Password**:
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and your device
   - Copy the generated 16-character password
   - Use this password in `SMTP_PASSWORD`

3. **Configuration**:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_EMAIL=your-email@gmail.com
   SMTP_PASSWORD=xxxx xxxx xxxx xxxx
   ```

### Step 4: Outlook Setup

1. **Enable SMTP** in your Outlook account settings
2. **Generate App Password** (if using 2FA):
   - Go to https://account.microsoft.com/security
   - Create an app password for "Mail"

3. **Configuration**:
   ```
   SMTP_HOST=smtp-mail.outlook.com
   SMTP_PORT=587
   SMTP_EMAIL=your-email@outlook.com
   SMTP_PASSWORD=your-app-password
   ```

## Security Notes

- ⚠️ **Never commit `.env.local` to version control**
- The `.env.local` file is already in `.gitignore`
- SMTP credentials are stored server-side only
- App passwords are more secure than regular passwords

## Testing

1. Fill out the form on the website
2. Submit the form
3. Check `hello@example.com` for the email
4. Verify all form fields are included in the email

## Troubleshooting

### Email not sending?
- Verify all environment variables are set correctly
- Check that App Password is correct (not your regular password)
- Ensure 2FA is enabled if using Gmail/Outlook
- Check server logs for error messages

### SMTP connection errors?
- Verify SMTP_HOST and SMTP_PORT are correct
- Check firewall settings
- Ensure your IP isn't blocked by the email provider

## Support

If you encounter issues, check the Next.js server logs for detailed error messages.


