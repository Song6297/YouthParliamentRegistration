// Youth Parliament Registration - Google Apps Script
// Instructions:
// 1. Create a new Google Sheet
// 2. Go to Extensions > Apps Script
// 3. Delete any existing code and paste this entire script
// 4. Click the disk icon to save
// 5. Click "Deploy" > "New deployment"
// 6. Select type: "Web app"
// 7. Execute as: "Me"
// 8. Who has access: "Anyone"
// 9. Click "Deploy" and copy the Web App URL
// 10. Paste that URL in the HTML form where indicated

// Initialize the spreadsheet with headers
function setupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName('Registrations');
  
  // Create sheet if it doesn't exist
  if (!sheet) {
    sheet = ss.insertSheet('Registrations');
  }
  
  // Check if headers already exist
  if (sheet.getLastRow() === 0) {
    const headers = [
      'Timestamp',
      'Registration Type',
      'Institution Type',
      'Institution Type (Other)',
      'Affiliated To',
      'Affiliated To (Other)',
      'Institution Address',
      'Official Email',
      'Official Contact',
      'Institution Website',
      'Year Established',
      'Total Students',
      'Total Faculty/Staff',
      'Institution Category',
      'Institution Category (Other)',
      'Coordinator Name',
      'Coordinator Designation',
      'Coordinator Mobile',
      'Alternate Contact',
      'Previously Participated',
      'Student Full Name',
      'Date of Birth',
      'Gender',
      'Student Email',
      'Student Contact',
      'Residential Address',
      'Student Institution Name',
      'Class'
    ];
    
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    
    // Format header row
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground('#50C878');
    headerRange.setFontColor('#FFFFF0');
    headerRange.setFontWeight('bold');
    headerRange.setHorizontalAlignment('center');
    
    // Auto-resize columns
    for (let i = 1; i <= headers.length; i++) {
      sheet.autoResizeColumn(i);
    }
    
    // Freeze header row
    sheet.setFrozenRows(1);
    
    Logger.log('Sheet setup complete!');
    SpreadsheetApp.getUi().alert('Success!', 'Sheet has been set up with headers.', SpreadsheetApp.getUi().ButtonSet.OK);
  } else {
    SpreadsheetApp.getUi().alert('Info', 'Headers already exist. Sheet is ready to use.', SpreadsheetApp.getUi().ButtonSet.OK);
  }
}

// Handle POST requests from the form
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    // Save to Google Sheets
    saveToSheet(data);
    
    // Send confirmation emails
    sendConfirmationEmails(data);
    
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'success',
      'message': 'Registration submitted successfully!'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('Error: ' + error.toString());
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Save data to Google Sheets
function saveToSheet(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName('Registrations');
  
  // Create sheet if it doesn't exist
  if (!sheet) {
    setupSheet();
    sheet = ss.getSheetByName('Registrations');
  }
  
  const timestamp = new Date();
  const registrationType = data.registrationType || 'Individual';
  
  const rowData = [
    timestamp,
    registrationType,
    data.institutionType || '',
    data.institutionTypeOther || '',
    data.affiliatedTo || '',
    data.affiliatedToOther || '',
    data.institutionAddress || '',
    data.officialEmail || '',
    data.officialContact || '',
    data.institutionWebsite || '',
    data.yearEstablished || '',
    data.totalStudents || '',
    data.totalFaculty || '',
    data.institutionCategory || '',
    data.institutionCategoryOther || '',
    data.coordinatorName || '',
    data.coordinatorDesignation || '',
    data.coordinatorMobile || '',
    data.alternateContact || '',
    data.participated || '',
    data.fullName || '',
    data.dob || '',
    data.gender || '',
    data.email || '',
    data.contactNo || '',
    data.residentialAddress || '',
    data.institutionName || '',
    data.class || ''
  ];
  
  sheet.appendRow(rowData);
  
  // Format the new row
  const lastRow = sheet.getLastRow();
  const range = sheet.getRange(lastRow, 1, 1, rowData.length);
  
  // Alternate row colors
  if (lastRow % 2 === 0) {
    range.setBackground('#FFFFFB');
  } else {
    range.setBackground('#FFFFFF');
  }
  
  // Format timestamp
  sheet.getRange(lastRow, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');
}

// Send confirmation emails
function sendConfirmationEmails(data) {
  const registrationType = data.registrationType || 'Individual';
  
  if (registrationType === 'Institutional') {
    // Only send to coordinator for institutional registration
    if (data.officialEmail) {
      sendInstitutionalEmail(data);
    }
  } else if (registrationType === 'Individual') {
    // Send to student only for individual registration
    if (data.email) {
      sendStudentEmail(data);
    }
    // Only send to coordinator if institutional data was provided
    if (data.officialEmail) {
      sendCoordinatorEmail(data);
    }
  }
}

// Send email to student
function sendStudentEmail(data) {
  const subject = '✓ Youth Parliament Registration Confirmed';
  const htmlBody = createStudentEmailTemplate(data);
  
  MailApp.sendEmail({
    to: data.email,
    subject: subject,
    htmlBody: htmlBody
  });
}

// Send email to coordinator (when student registers)
function sendCoordinatorEmail(data) {
  const subject = '✓ Youth Parliament Registration - Student Registered';
  const htmlBody = createCoordinatorEmailTemplate(data);
  
  MailApp.sendEmail({
    to: data.officialEmail,
    subject: subject,
    htmlBody: htmlBody
  });
}

// Send email for institutional registration only
function sendInstitutionalEmail(data) {
  const subject = '✓ Youth Parliament - Institutional Registration Confirmed';
  const htmlBody = createInstitutionalEmailTemplate(data);
  
  MailApp.sendEmail({
    to: data.officialEmail,
    subject: subject,
    htmlBody: htmlBody
  });
}

// Create beautiful email template for student
function createStudentEmailTemplate(data) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background-color: #f5f5f5;
    }
    .email-container {
      max-width: 600px;
      margin: 20px auto;
      background: linear-gradient(135deg, #2d5f4f 0%, #1a3d30 100%);
      padding: 30px;
      border-radius: 12px;
    }
    .card {
      background: #fffff0;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }
    .header {
      background: linear-gradient(135deg, #50C878 0%, #2d5f4f 100%);
      color: #fffff0;
      padding: 30px;
      text-align: center;
    }
    .header h1 {
      margin: 0 0 10px 0;
      font-size: 28px;
    }
    .header p {
      margin: 0;
      font-size: 14px;
      opacity: 0.95;
    }
    .content {
      padding: 30px;
    }
    .success-badge {
      background: #50C878;
      color: #fffff0;
      padding: 12px 24px;
      border-radius: 25px;
      display: inline-block;
      font-weight: 600;
      margin-bottom: 20px;
      font-size: 16px;
    }
    .info-section {
      background: #fffffb;
      border-left: 4px solid #50C878;
      padding: 20px;
      margin: 20px 0;
      border-radius: 5px;
    }
    .info-section h3 {
      color: #2d2d2d;
      margin: 0 0 15px 0;
      font-size: 18px;
    }
    .info-row {
      display: flex;
      padding: 8px 0;
      border-bottom: 1px solid #e8e8e0;
    }
    .info-row:last-child {
      border-bottom: none;
    }
    .info-label {
      font-weight: 600;
      color: #2d5f4f;
      min-width: 140px;
      font-size: 14px;
    }
    .info-value {
      color: #2d2d2d;
      font-size: 14px;
    }
    .footer {
      background: #e8e8e0;
      padding: 20px 30px;
      text-align: center;
      color: #5a5a5a;
      font-size: 13px;
      line-height: 1.6;
    }
    .footer strong {
      color: #2d2d2d;
    }
    .divider {
      height: 2px;
      background: linear-gradient(90deg, transparent, #50C878, transparent);
      margin: 25px 0;
    }
    @media only screen and (max-width: 600px) {
      .email-container {
        margin: 0;
        padding: 15px;
        border-radius: 0;
      }
      .content {
        padding: 20px;
      }
      .info-row {
        flex-direction: column;
      }
      .info-label {
        margin-bottom: 5px;
      }
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="card">
      <div class="header">
        <h1>🎉 Registration Confirmed!</h1>
        <p>Youth Parliament 2025</p>
      </div>
      
      <div class="content">
        <div style="text-align: center;">
          <span class="success-badge">✓ Successfully Registered</span>
        </div>
        
        <p style="color: #2d2d2d; font-size: 15px; line-height: 1.6; margin: 20px 0;">
          Dear <strong>${data.fullName}</strong>,
        </p>
        
        <p style="color: #2d2d2d; font-size: 15px; line-height: 1.6;">
          Congratulations! Your registration for the Youth Parliament has been successfully confirmed. 
          We're excited to have you join us in this journey to empower youth voices and shape policy discussions.
        </p>
        
        <div class="divider"></div>
        
        <div class="info-section">
          <h3>📋 Your Registration Details</h3>
          <div class="info-row">
            <span class="info-label">Full Name:</span>
            <span class="info-value">${data.fullName}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Date of Birth:</span>
            <span class="info-value">${data.dob}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Gender:</span>
            <span class="info-value">${data.gender}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Email:</span>
            <span class="info-value">${data.email}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Contact:</span>
            <span class="info-value">${data.contactNo}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Institution:</span>
            <span class="info-value">${data.institutionName}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Class:</span>
            <span class="info-value">${data.class}</span>
          </div>
        </div>
        
        <div class="divider"></div>
        
        <div style="background: #fffffb; padding: 20px; border-radius: 8px; border: 2px solid #50C878;">
          <h3 style="color: #2d5f4f; margin: 0 0 10px 0; font-size: 16px;">📅 What's Next?</h3>
          <ul style="color: #2d2d2d; font-size: 14px; line-height: 1.8; margin: 10px 0; padding-left: 20px;">
            <li>You will receive further details about the event schedule via email</li>
            <li>Keep this email for your records</li>
            <li>Prepare to engage in meaningful discussions and debates</li>
            <li>Contact us if you have any questions</li>
          </ul>
        </div>
        
        <p style="color: #2d2d2d; font-size: 15px; line-height: 1.6; margin-top: 25px;">
          We look forward to seeing you at the Youth Parliament!
        </p>
        
        <p style="color: #2d2d2d; font-size: 15px; line-height: 1.6; margin: 10px 0 0 0;">
          Best regards,<br>
          <strong style="color: #50C878;">Youth Parliament Organizing Committee</strong>
        </p>
      </div>
      
      <div class="footer">
        <strong>Youth Parliament 2025</strong><br>
        Empowering youth to voice their ideas and shape policy discussions<br>
        <br>
        This is an automated confirmation email. Please do not reply to this message.<br>
        For inquiries, please contact the organizing committee.
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

// Create beautiful email template for coordinator
function createCoordinatorEmailTemplate(data) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background-color: #f5f5f5;
    }
    .email-container {
      max-width: 600px;
      margin: 20px auto;
      background: linear-gradient(135deg, #2d5f4f 0%, #1a3d30 100%);
      padding: 30px;
      border-radius: 12px;
    }
    .card {
      background: #fffff0;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }
    .header {
      background: linear-gradient(135deg, #50C878 0%, #2d5f4f 100%);
      color: #fffff0;
      padding: 30px;
      text-align: center;
    }
    .header h1 {
      margin: 0 0 10px 0;
      font-size: 28px;
    }
    .header p {
      margin: 0;
      font-size: 14px;
      opacity: 0.95;
    }
    .content {
      padding: 30px;
    }
    .success-badge {
      background: #50C878;
      color: #fffff0;
      padding: 12px 24px;
      border-radius: 25px;
      display: inline-block;
      font-weight: 600;
      margin-bottom: 20px;
      font-size: 16px;
    }
    .info-section {
      background: #fffffb;
      border-left: 4px solid #50C878;
      padding: 20px;
      margin: 20px 0;
      border-radius: 5px;
    }
    .info-section h3 {
      color: #2d2d2d;
      margin: 0 0 15px 0;
      font-size: 18px;
    }
    .info-row {
      display: flex;
      padding: 8px 0;
      border-bottom: 1px solid #e8e8e0;
    }
    .info-row:last-child {
      border-bottom: none;
    }
    .info-label {
      font-weight: 600;
      color: #2d5f4f;
      min-width: 180px;
      font-size: 14px;
    }
    .info-value {
      color: #2d2d2d;
      font-size: 14px;
    }
    .footer {
      background: #e8e8e0;
      padding: 20px 30px;
      text-align: center;
      color: #5a5a5a;
      font-size: 13px;
      line-height: 1.6;
    }
    .footer strong {
      color: #2d2d2d;
    }
    .divider {
      height: 2px;
      background: linear-gradient(90deg, transparent, #50C878, transparent);
      margin: 25px 0;
    }
    @media only screen and (max-width: 600px) {
      .email-container {
        margin: 0;
        padding: 15px;
        border-radius: 0;
      }
      .content {
        padding: 20px;
      }
      .info-row {
        flex-direction: column;
      }
      .info-label {
        margin-bottom: 5px;
      }
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="card">
      <div class="header">
        <h1>🎓 New Student Registration</h1>
        <p>Youth Parliament 2025</p>
      </div>
      
      <div class="content">
        <div style="text-align: center;">
          <span class="success-badge">✓ Registration Received</span>
        </div>
        
        <p style="color: #2d2d2d; font-size: 15px; line-height: 1.6; margin: 20px 0;">
          Dear <strong>${data.coordinatorName}</strong>,
        </p>
        
        <p style="color: #2d2d2d; font-size: 15px; line-height: 1.6;">
          A student from your institution has successfully registered for the Youth Parliament. 
          Below are the complete registration details for your records.
        </p>
        
        <div class="divider"></div>
        
        <div class="info-section">
          <h3>🏫 Institution Details</h3>
          <div class="info-row">
            <span class="info-label">Institution Type:</span>
            <span class="info-value">${data.institutionType}${data.institutionTypeOther ? ' - ' + data.institutionTypeOther : ''}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Affiliated To:</span>
            <span class="info-value">${data.affiliatedTo}${data.affiliatedToOther ? ' - ' + data.affiliatedToOther : ''}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Institution Category:</span>
            <span class="info-value">${data.institutionCategory}${data.institutionCategoryOther ? ' - ' + data.institutionCategoryOther : ''}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Website:</span>
            <span class="info-value">${data.institutionWebsite}</span>
          </div>
        </div>
        
        <div class="info-section">
          <h3>👤 Student Details</h3>
          <div class="info-row">
            <span class="info-label">Full Name:</span>
            <span class="info-value">${data.fullName}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Date of Birth:</span>
            <span class="info-value">${data.dob}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Gender:</span>
            <span class="info-value">${data.gender}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Email:</span>
            <span class="info-value">${data.email}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Contact Number:</span>
            <span class="info-value">${data.contactNo}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Class:</span>
            <span class="info-value">${data.class}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Residential Address:</span>
            <span class="info-value">${data.residentialAddress}</span>
          </div>
        </div>
        
        <div class="divider"></div>
        
        <div style="background: #fffffb; padding: 20px; border-radius: 8px; border: 2px solid #50C878;">
          <h3 style="color: #2d5f4f; margin: 0 0 10px 0; font-size: 16px;">📌 Important Notes</h3>
          <ul style="color: #2d2d2d; font-size: 14px; line-height: 1.8; margin: 10px 0; padding-left: 20px;">
            <li>The student has received a confirmation email</li>
            <li>Further event details will be shared closer to the date</li>
            <li>Please ensure the student is prepared for the event</li>
            <li>Contact us for any clarifications or support needed</li>
          </ul>
        </div>
        
        <p style="color: #2d2d2d; font-size: 15px; line-height: 1.6; margin-top: 25px;">
          Thank you for encouraging student participation in the Youth Parliament!
        </p>
        
        <p style="color: #2d2d2d; font-size: 15px; line-height: 1.6; margin: 10px 0 0 0;">
          Best regards,<br>
          <strong style="color: #50C878;">Youth Parliament Organizing Committee</strong>
        </p>
      </div>
      
      <div class="footer">
        <strong>Youth Parliament 2025</strong><br>
        Empowering youth to voice their ideas and shape policy discussions<br>
        <br>
        This is an automated notification email. Please do not reply to this message.<br>
        For inquiries, please contact the organizing committee.
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

// Create a menu in Google Sheets for easy setup
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Youth Parliament')
    .addItem('Setup Sheet', 'setupSheet')
    .addItem('Get Web App URL', 'showWebAppUrl')
    .addToUi();
}

// Show the Web App URL
function showWebAppUrl() {
  const ui = SpreadsheetApp.getUi();
  ui.alert(
    'Web App URL',
    'To get your Web App URL:\n\n' +
    '1. Click "Deploy" > "Manage deployments"\n' +
    '2. Copy the Web App URL\n' +
    '3. Paste it in your HTML form where indicated\n\n' +
    'If you haven\'t deployed yet:\n' +
    '1. Click "Deploy" > "New deployment"\n' +
    '2. Select type: "Web app"\n' +
    '3. Execute as: "Me"\n' +
    '4. Who has access: "Anyone"\n' +
    '5. Click "Deploy"',
    ui.ButtonSet.OK
  );
}

// Create email template for institutional registration only
function createInstitutionalEmailTemplate(data) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background-color: #f5f5f5;
    }
    .email-container {
      max-width: 600px;
      margin: 20px auto;
      background: linear-gradient(135deg, #2d5f4f 0%, #1a3d30 100%);
      padding: 30px;
      border-radius: 12px;
    }
    .card {
      background: #fffff0;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }
    .header {
      background: linear-gradient(135deg, #50C878 0%, #2d5f4f 100%);
      color: #fffff0;
      padding: 30px;
      text-align: center;
    }
    .header h1 {
      margin: 0 0 10px 0;
      font-size: 28px;
    }
    .header p {
      margin: 0;
      font-size: 14px;
      opacity: 0.95;
    }
    .content {
      padding: 30px;
    }
    .success-badge {
      background: #50C878;
      color: #fffff0;
      padding: 12px 24px;
      border-radius: 25px;
      display: inline-block;
      font-weight: 600;
      margin-bottom: 20px;
      font-size: 16px;
    }
    .info-section {
      background: #fffffb;
      border-left: 4px solid #50C878;
      padding: 20px;
      margin: 20px 0;
      border-radius: 5px;
    }
    .info-section h3 {
      color: #2d2d2d;
      margin: 0 0 15px 0;
      font-size: 18px;
    }
    .info-row {
      display: flex;
      padding: 8px 0;
      border-bottom: 1px solid #e8e8e0;
    }
    .info-row:last-child {
      border-bottom: none;
    }
    .info-label {
      font-weight: 600;
      color: #2d5f4f;
      min-width: 180px;
      font-size: 14px;
    }
    .info-value {
      color: #2d2d2d;
      font-size: 14px;
    }
    .footer {
      background: #e8e8e0;
      padding: 20px 30px;
      text-align: center;
      color: #5a5a5a;
      font-size: 13px;
      line-height: 1.6;
    }
    .footer strong {
      color: #2d2d2d;
    }
    .divider {
      height: 2px;
      background: linear-gradient(90deg, transparent, #50C878, transparent);
      margin: 25px 0;
    }
    @media only screen and (max-width: 600px) {
      .email-container {
        margin: 0;
        padding: 15px;
        border-radius: 0;
      }
      .content {
        padding: 20px;
      }
      .info-row {
        flex-direction: column;
      }
      .info-label {
        margin-bottom: 5px;
      }
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="card">
      <div class="header">
        <h1>🏫 Registration Confirmed!</h1>
        <p>Youth Parliament 2025 - Institutional Registration</p>
      </div>
      
      <div class="content">
        <div style="text-align: center;">
          <span class="success-badge">✓ Successfully Registered</span>
        </div>
        
        <p style="color: #2d2d2d; font-size: 15px; line-height: 1.6; margin: 20px 0;">
          Dear <strong>${data.coordinatorName}</strong>,
        </p>
        
        <p style="color: #2d2d2d; font-size: 15px; line-height: 1.6;">
          Congratulations! Your institution has been successfully registered for the Youth Parliament 2025. 
          We appreciate your commitment to empowering youth voices and fostering civic engagement.
        </p>
        
        <div class="divider"></div>
        
        <div class="info-section">
          <h3>🏫 Institution Details</h3>
          <div class="info-row">
            <span class="info-label">Institution Type:</span>
            <span class="info-value">${data.institutionType}${data.institutionTypeOther ? ' - ' + data.institutionTypeOther : ''}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Affiliated To:</span>
            <span class="info-value">${data.affiliatedTo}${data.affiliatedToOther ? ' - ' + data.affiliatedToOther : ''}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Category:</span>
            <span class="info-value">${data.institutionCategory}${data.institutionCategoryOther ? ' - ' + data.institutionCategoryOther : ''}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Address:</span>
            <span class="info-value">${data.institutionAddress}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Website:</span>
            <span class="info-value">${data.institutionWebsite}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Year Established:</span>
            <span class="info-value">${data.yearEstablished}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Total Students:</span>
            <span class="info-value">${data.totalStudents}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Total Faculty/Staff:</span>
            <span class="info-value">${data.totalFaculty}</span>
          </div>
        </div>
        
        <div class="info-section">
          <h3>👤 Coordinator Information</h3>
          <div class="info-row">
            <span class="info-label">Name:</span>
            <span class="info-value">${data.coordinatorName}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Designation:</span>
            <span class="info-value">${data.coordinatorDesignation}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Mobile:</span>
            <span class="info-value">${data.coordinatorMobile}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Email:</span>
            <span class="info-value">${data.officialEmail}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Contact:</span>
            <span class="info-value">${data.officialContact}</span>
          </div>
        </div>
        
        <div class="divider"></div>
        
        <div style="background: #fffffb; padding: 20px; border-radius: 8px; border: 2px solid #50C878;">
          <h3 style="color: #2d5f4f; margin: 0 0 10px 0; font-size: 16px;">📅 What's Next?</h3>
          <ul style="color: #2d2d2d; font-size: 14px; line-height: 1.8; margin: 10px 0; padding-left: 20px;">
            <li>You can now register students from your institution</li>
            <li>Event details and schedule will be shared via email</li>
            <li>Prepare your students for meaningful civic engagement</li>
            <li>Contact us for any questions or support needed</li>
          </ul>
        </div>
        
        <p style="color: #2d2d2d; font-size: 15px; line-height: 1.6; margin-top: 25px;">
          Thank you for your participation in shaping future leaders!
        </p>
        
        <p style="color: #2d2d2d; font-size: 15px; line-height: 1.6; margin: 10px 0 0 0;">
          Best regards,<br>
          <strong style="color: #50C878;">Youth Parliament Organizing Committee</strong>
        </p>
      </div>
      
      <div class="footer">
        <strong>Youth Parliament 2025</strong><br>
        Empowering youth to voice their ideas and shape policy discussions<br>
        <br>
        This is an automated confirmation email. Please do not reply to this message.<br>
        For inquiries, please contact the organizing committee.
      </div>
    </div>
  </div>
</body>
</html>
  `;
}
