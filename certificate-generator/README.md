# Certificate Generator

This tool generates realistic certificate images for testing your PWA application using the student test data.

## 🎯 What's Generated

For each of the 8 students (4 male, 4 female), the following certificates are created:

1. **NIT Patna Fee Receipt** - College fee payment receipt
2. **Anita College Bonafide Certificate** - College bonafide certificate
3. **Jharkhand Board Mark Sheet** - Academic marks certificate
4. **Bank Account Details** - Bank account information
5. **Aadhaar Profile** - Government ID profile

## 📁 Output Structure

```
generated-certificates/
├── Student_1_RAHUL_KUMAR_SINGH/
│   ├── 1_RAHUL_KUMAR_SINGH_NIT_Patna_Receipt.png
│   ├── 1_RAHUL_KUMAR_SINGH_Anita_College_Bonafide.png
│   ├── 1_RAHUL_KUMAR_SINGH_Jharkhand_Board_Marksheet.png
│   ├── 1_RAHUL_KUMAR_SINGH_Bank_Account_Details.png
│   └── 1_RAHUL_KUMAR_SINGH_Aadhaar_Profile.png
├── Student_2_PRIYA_KUMARI/
│   └── ... (same 5 certificates)
└── ... (8 students total)
```

## 🚀 Usage

### Generate All Certificates
```bash
npm install
node generate-certificates.js
```

### View Generated Certificates Summary
```bash
node view-certificates.js
```

## 🛠️ Technical Details

- **Technology**: Node.js + Puppeteer
- **Output Format**: PNG images
- **Templates**: HTML/CSS templates matching original certificate designs
- **Data Source**: JSON test data from `../test-data/`

## 📊 Student Data Overview

### Male Students (4)
1. **RAHUL KUMAR SINGH** - 78.0% marks
2. **AMIT KUMAR SHARMA** - 78.0% marks  
3. **RAVI KUMAR PANDEY** - 77.2% marks
4. **DEEPAK KUMAR** - 73.6% marks

### Female Students (4)
5. **PRIYA KUMARI** - 84.0% marks
6. **SNEHA SINGH** - 87.6% marks
7. **ANITA KUMARI** - 86.8% marks
8. **ISHA KUMARI** - 62.4% marks

## 🎨 Certificate Templates

Each certificate template is designed to match the original format:

- **NIT Patna**: Official fee receipt with detailed fee breakdown
- **Anita College**: Bonafide certificate with academic details
- **Jharkhand Board**: Mark sheet with subject-wise scores
- **Bank Account**: Account details with bank branding
- **Aadhaar**: Government profile with personal information

## 🔄 Regeneration

To regenerate certificates (e.g., after data changes):
```bash
node generate-certificates.js
```

The script will overwrite existing certificates with updated versions.

## 📱 PWA Integration

Use these certificates in your PWA for:
- Testing eligibility algorithms
- Validating benefit calculations
- UI/UX testing with realistic data
- Responsive design testing
- Certificate display functionality

## 🗂️ File Naming Convention

Format: `{StudentID}_{STUDENT_NAME}_{CERTIFICATE_TYPE}.png`

Example: `1_RAHUL_KUMAR_SINGH_NIT_Patna_Receipt.png`

## 📋 Dependencies

- `puppeteer`: For generating images from HTML
- `fs-extra`: For file system operations
- Student data from `../test-data/`

## 🎯 Perfect for Testing

This setup provides everything needed to test your PWA's certificate handling:
- Consistent naming across all documents
- Realistic data variations
- Multiple certificate types
- Gender-based testing scenarios
- Different academic performance levels