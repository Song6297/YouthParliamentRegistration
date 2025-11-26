# Youth Parliament Registration - Two Submission Types

## 📋 Overview

The form now supports **two separate registration types**:

1. **Institutional Registration Only** - Register your institution without student details
2. **Individual Registration** - Register both institution and student together

---

## 🏫 Institutional Registration Only

### When to Use:
- Institution wants to register first before adding students
- Bulk registration of institution details
- Institution exploring participation options

### What Happens:
1. Fill out Section 1 (Institutional details)
2. Click **"Submit Institutional Registration"** button
3. ✅ Institution data saved to Google Sheets
4. ✅ Confirmation email sent to coordinator only
5. Form resets - ready for next registration

### Email Sent:
- **To**: Institution coordinator email
- **Subject**: "Youth Parliament - Institutional Registration Confirmed"
- **Contains**: Complete institution and coordinator details

---

## 👤 Individual Registration (Student + Institution)

### When to Use:
- Register a student along with institution details
- Complete registration in one go
- Student ready to participate

### What Happens:
1. Fill out Section 1 (Institutional details)
2. Click **"Continue to Student Registration"** button
3. Fill out Section 2 (Student details)
4. Click **"Submit Individual Registration"** button
5. ✅ Complete data saved to Google Sheets
6. ✅ Confirmation email sent to student
7. ✅ Notification email sent to coordinator
8. Form resets - ready for next registration

### Emails Sent:
- **To Student**: Confirmation with their registration details
- **To Coordinator**: Notification about the student registration

---

## 📊 Google Sheets Structure

### New Column Added:
- **Registration Type**: Shows "Institutional" or "Individual"

### Data Storage:
- **Institutional Only**: Student columns remain empty
- **Individual**: All columns filled with data

---

## 🎨 UI Changes

### Section 1 (Institutional):
```
┌─────────────────────────────────────┐
│  [Submit Institutional Registration] │
├─────────────────────────────────────┤
│  Or continue to register a student   │
│  [Continue to Student Registration →]│
└─────────────────────────────────────┘
```

### Section 2 (Individual):
```
┌─────────────────────────────────────┐
│  [← Back] [Submit Individual Reg]   │
└─────────────────────────────────────┘
```

---

## 🔄 User Flow

### Flow 1: Institutional Only
```
Start → Fill Section 1 → Submit Institutional → Done ✓
```

### Flow 2: Individual (Complete)
```
Start → Fill Section 1 → Continue → Fill Section 2 → Submit Individual → Done ✓
```

---

## 📧 Email Templates

### 1. Institutional Registration Email
- **Theme**: Emerald/Ivory/Gray
- **Badge**: "Successfully Registered"
- **Sections**:
  - Institution Details
  - Coordinator Information
  - What's Next (can register students)

### 2. Student Confirmation Email
- **Theme**: Emerald/Ivory/Gray
- **Badge**: "Successfully Registered"
- **Sections**:
  - Student Registration Details
  - What's Next (event preparation)

### 3. Coordinator Notification Email
- **Theme**: Emerald/Ivory/Gray
- **Badge**: "Registration Received"
- **Sections**:
  - Institution Details
  - Student Details
  - Important Notes

---

## 🔧 Technical Implementation

### JavaScript Functions:
- `submitInstitutional()` - Handles institutional-only submission
- `submitIndividual()` - Handles complete registration
- `validateAndContinue()` - Validates Section 1 before moving to Section 2

### Google Apps Script:
- `sendInstitutionalEmail()` - Sends institutional confirmation
- `sendStudentEmail()` - Sends student confirmation
- `sendCoordinatorEmail()` - Sends coordinator notification
- Registration type tracked in data object

---

## ✅ Benefits

### For Institutions:
- Can register first, add students later
- Flexibility in registration process
- Clear confirmation of institutional participation

### For Students:
- Complete registration in one session
- Immediate confirmation
- All details captured together

### For Organizers:
- Clear tracking of registration types
- Separate institutional and individual counts
- Better data organization

---

## 🚀 Quick Start

1. **Update Google Apps Script**:
   - Copy the updated `Code.gs` content
   - Paste in your Apps Script editor
   - Save and deploy new version

2. **Test Both Flows**:
   - Test institutional-only registration
   - Test complete individual registration
   - Verify emails are sent correctly

3. **Check Google Sheet**:
   - New "Registration Type" column should appear
   - Data should populate correctly for both types

---

## 📝 Notes

- Both registration types use the same Google Sheet
- Institutional registrations have empty student columns
- Individual registrations have all columns filled
- Email logic automatically detects registration type
- Form validation ensures required fields are filled

---

**🎉 Your registration system now supports flexible submission options!**
