# Youth Parliament Registration - Setup Instructions

## 📋 Overview
This system automatically:
- ✅ Stores all registrations in Google Sheets
- ✅ Sends beautiful confirmation emails to students
- ✅ Sends notification emails to institution coordinators
- ✅ Auto-creates sheet headers with proper formatting

---

## 🚀 Step-by-Step Setup Guide

### Step 1: Create Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new blank spreadsheet
3. Name it "Youth Parliament Registrations" (or any name you prefer)

### Step 2: Add Apps Script
1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code in the editor
3. Copy the **entire contents** of `Code.gs` file
4. Paste it into the Apps Script editor
5. Click the **💾 Save** icon (or Ctrl+S / Cmd+S)
6. Name your project (e.g., "Youth Parliament Registration")

### Step 3: Setup the Sheet
1. In the Apps Script editor, click **Run** → Select `setupSheet` function
2. Click **Run** button
3. **First time only**: You'll see an authorization prompt:
   - Click "Review Permissions"
   - Choose your Google account
   - Click "Advanced" → "Go to [Project Name] (unsafe)"
   - Click "Allow"
4. The sheet will automatically create headers with emerald green formatting

### Step 4: Deploy as Web App
1. In Apps Script editor, click **Deploy** → **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **Web app**
4. Configure settings:
   - **Description**: "Youth Parliament Registration Form"
   - **Execute as**: **Me** (your email)
   - **Who has access**: **Anyone**
5. Click **Deploy**
6. **Copy the Web App URL** (it looks like: `https://script.google.com/macros/s/...../exec`)
7. Click **Done**

### Step 5: Update HTML Form
1. Open `youth-parliament-registration.html`
2. Find this line (near the bottom of the file):
   ```javascript
   const SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';
   ```
3. Replace `YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with your Web App URL
4. Save the file

### Step 6: Test the Form
1. Open `youth-parliament-registration.html` in a web browser
2. Fill out the form completely
3. Submit the registration
4. Check:
   - ✅ Data appears in Google Sheet
   - ✅ Student receives confirmation email
   - ✅ Coordinator receives notification email

---

## 📧 Email Features

### Student Email Includes:
- ✅ Beautiful emerald/ivory themed design
- ✅ Success badge
- ✅ Complete registration details
- ✅ Next steps information
- ✅ Professional formatting

### Coordinator Email Includes:
- ✅ Same beautiful theme
- ✅ Institution details
- ✅ Complete student information
- ✅ Important notes section
- ✅ Professional formatting

---

## 📊 Google Sheet Features

### Automatic Setup:
- ✅ Creates "Registrations" sheet automatically
- ✅ Adds all column headers
- ✅ Formats headers with emerald green background
- ✅ Freezes header row
- ✅ Auto-resizes columns
- ✅ Alternating row colors for readability

### Data Columns:
1. Timestamp
2. Institution Type
3. Institution Type (Other)
4. Affiliated To
5. Affiliated To (Other)
6. Institution Address
7. Official Email
8. Official Contact
9. Institution Website
10. Year Established
11. Total Students
12. Total Faculty/Staff
13. Institution Category
14. Institution Category (Other)
15. Coordinator Name
16. Coordinator Designation
17. Coordinator Mobile
18. Alternate Contact
19. Previously Participated
20. Student Full Name
21. Date of Birth
22. Gender
23. Student Email
24. Student Contact
25. Residential Address
26. Student Institution Name
27. Class

---

## 🔧 Troubleshooting

### Issue: "Authorization Required" Error
**Solution**: Run the `setupSheet` function first and complete the authorization process.

### Issue: No emails being sent
**Solution**: 
- Check that you deployed as "Execute as: Me"
- Verify email addresses are valid
- Check your Google account's email sending limits (100 emails/day for free accounts)

### Issue: Data not appearing in sheet
**Solution**:
- Verify the Web App URL is correctly pasted in the HTML
- Check that deployment is set to "Who has access: Anyone"
- Look at Apps Script logs: View → Logs

### Issue: Need to update the script
**Solution**:
1. Make changes in Apps Script editor
2. Click **Deploy** → **Manage deployments**
3. Click the pencil icon ✏️ to edit
4. Change version to "New version"
5. Click **Deploy**
6. Update the URL in HTML if it changed

---

## 🎨 Customization Options

### Change Email Content:
Edit the `createStudentEmailTemplate()` and `createCoordinatorEmailTemplate()` functions in `Code.gs`

### Change Sheet Name:
Modify `'Registrations'` in the code to your preferred name

### Add More Fields:
1. Add fields to HTML form
2. Add corresponding columns in the `headers` array
3. Add data mapping in the `rowData` array

### Change Colors:
Modify the hex color codes in the email templates:
- Emerald Green: `#50C878`
- Ivory: `#fffff0`
- Dark Gray: `#2d2d2d`

---

## 📱 Menu Options in Google Sheets

After setup, you'll see a "Youth Parliament" menu with:
- **Setup Sheet**: Initialize/reset the sheet headers
- **Get Web App URL**: Instructions to find your Web App URL

---

## 🔒 Security Notes

- The Web App is set to "Anyone" access but only accepts POST requests
- No sensitive data is exposed in the URL
- All data is stored securely in your Google Sheet
- Only you (the owner) can access the sheet and script

---

## 📞 Support

If you encounter issues:
1. Check the Apps Script logs: View → Logs
2. Verify all steps were completed in order
3. Test with a simple registration first
4. Check browser console for JavaScript errors (F12)

---

## ✅ Success Checklist

- [ ] Google Sheet created
- [ ] Apps Script code pasted and saved
- [ ] `setupSheet` function run successfully
- [ ] Authorization completed
- [ ] Web App deployed
- [ ] Web App URL copied
- [ ] HTML form updated with URL
- [ ] Test registration completed
- [ ] Data appears in sheet
- [ ] Emails received

---

**🎉 Once setup is complete, your Youth Parliament registration system is fully automated!**
