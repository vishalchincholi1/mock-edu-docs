# API Documentation

Complete API reference for the Student Certificate Generator.

## 📋 Table of Contents

- [StudentDataGenerator Class](#studentdatagenerator-class)
- [CertificateGenerator Class](#certificategenerator-class)
- [Data Formats](#data-formats)
- [Template System](#template-system)
- [Error Handling](#error-handling)

## 🎯 StudentDataGenerator Class

Main class for accessing and manipulating student test data.

### Constructor

```javascript
const StudentDataGenerator = require('./test-data/data-generator');
const generator = new StudentDataGenerator();
```

### Methods

#### `getAllStudents()`
Returns all students from the dataset.

```javascript
const allStudents = generator.getAllStudents();
// Returns: Array of student objects (8 students)
```

#### `getStudentsByGender(gender)`
Filter students by gender.

**Parameters:**
- `gender` (string): "male" or "female"

```javascript
const maleStudents = generator.getStudentsByGender('male');
const femaleStudents = generator.getStudentsByGender('female');
```

#### `getMaleStudents()`
Convenience method to get all male students.

```javascript
const maleStudents = generator.getMaleStudents();
// Returns: Array of 4 male student objects
```

#### `getFemaleStudents()`
Convenience method to get all female students.

```javascript
const femaleStudents = generator.getFemaleStudents();
// Returns: Array of 4 female student objects
```

#### `getStudentById(id)`
Get a specific student by ID.

**Parameters:**
- `id` (number): Student ID (1-8)

```javascript
const student = generator.getStudentById(1);
// Returns: Student object or undefined
```

#### `getStudentByName(name)`
Get a student by their full name.

**Parameters:**
- `name` (string): Full name (case-insensitive)

```javascript
const student = generator.getStudentByName('RAHUL KUMAR SINGH');
// Returns: Student object or undefined
```

### Certificate Data Formatters

#### `formatNITPatnaData(studentId)`
Get formatted NIT Patna certificate data.

```javascript
const nitData = generator.formatNITPatnaData(1);
// Returns: {
//   rollNo: "2106110",
//   enrollmentNo: "210893",
//   examSession: "JAN-JUN_2025",
//   branch: "B.Tech-CSE",
//   name: "RAHUL KUMAR SINGH",
//   transactionStatus: "SUCCESS",
//   transactionId: "7103290885746",
//   transactionDate: "09/01/2025",
//   payMode: "UPI",
//   fees: { ... }
// }
```

#### `formatAnitaCollegeData(studentId)`
Get formatted Anita College certificate data.

```javascript
const collegeData = generator.formatAnitaCollegeData(1);
// Returns: {
//   refNo: "321/AC",
//   date: "27/02/25",
//   name: "RAHUL KUMAR SINGH",
//   fatherName: "RAJESH SINGH",
//   village: "RAMPUR",
//   district: "RANCHI",
//   rollNo: "111",
//   academicSession: "2024 to 2025",
//   stream: "SCIENCE",
//   class: "12th B",
//   fees: { ... },
//   bankDetails: { ... }
// }
```

#### `formatJharkhandBoardData(studentId)`
Get formatted Jharkhand Board mark sheet data.

```javascript
const boardData = generator.formatJharkhandBoardData(1);
// Returns: {
//   rollCode: "13120",
//   rollNo: "10221",
//   registrationNo: "11120-RE-0221-23",
//   faculty: "SCIENCE",
//   collegeName: "ANITA INTERMEDIATE COLLEGE KANKE RANCHI",
//   studentName: "RAHUL KUMAR SINGH",
//   fatherName: "RAJESH SINGH",
//   motherName: "SUNITA DEVI",
//   subjects: [
//     { name: "ENGLISH-A", fullMarks: 50, marksObtained: 38 },
//     // ... more subjects
//   ],
//   aggregate: 195,
//   result: "PROMOTED",
//   date: "17-05-2024",
//   place: "RANCHI"
// }
```

#### `formatBankAccountData(studentId)`
Get formatted bank account data.

```javascript
const bankData = generator.formatBankAccountData(1);
// Returns: {
//   bankName: "Indian Bank",
//   branchName: "KANKE",
//   accountNo: "502850141234",
//   ifscCode: "IDIB0000502",
//   micrCode: "834019003",
//   customerName: "RAHUL KUMAR SINGH",
//   fatherName: "RAJESH SINGH",
//   address: "AT LAL POKHAR UCHRI KALA...",
//   city: "Vaishali",
//   pincode: "844101",
//   mobileNo: "9876543210",
//   dateOfOpening: "15/06/2019",
//   nomineeName: "Rajesh Kumar"
// }
```

#### `formatAadhaarData(studentId)`
Get formatted Aadhaar profile data.

```javascript
const aadhaarData = generator.formatAadhaarData(1);
// Returns: {
//   name: "RAHUL KUMAR SINGH",
//   fatherName: "RAJESH SINGH",
//   motherName: "SUNITA DEVI",
//   dateOfBirth: "15-03-2003",
//   mobileNumber: "9876543210",
//   email: "rahul.singh@gmail.com",
//   aadhaarNumber: "1234-5678-9012",
//   otr: "240100113456789",
//   kycStatus: "Completed",
//   seedingStatus: "Seeded",
//   gender: "male"
// }
```

#### `generateSummaryReport()`
Print a summary report to console.

```javascript
generator.generateSummaryReport();
// Outputs formatted summary to console
```

## 🖼️ CertificateGenerator Class

Main class for generating certificate images.

### Constructor

```javascript
const CertificateGenerator = require('./certificate-generator/generate-certificates');
const certGen = new CertificateGenerator();
```

### Lifecycle Methods

#### `initialize()`
Initialize the certificate generator (launches Puppeteer browser).

```javascript
await certGen.initialize();
```

#### `cleanup()`
Clean up resources (closes browser).

```javascript
await certGen.cleanup();
```

### Certificate Generation Methods

#### `generateNITPatnaCertificate(studentId)`
Generate NIT Patna fee receipt for a student.

```javascript
const outputPath = await certGen.generateNITPatnaCertificate(1);
// Returns: Path to generated PNG file
```

#### `generateAnitaCollegeCertificate(studentId)`
Generate Anita College bonafide certificate.

```javascript
const outputPath = await certGen.generateAnitaCollegeCertificate(1);
```

#### `generateJharkhandBoardCertificate(studentId)`
Generate Jharkhand Board mark sheet.

```javascript
const outputPath = await certGen.generateJharkhandBoardCertificate(1);
```

#### `generateBankAccountCertificate(studentId)`
Generate bank account details document.

```javascript
const outputPath = await certGen.generateBankAccountCertificate(1);
```

#### `generateAadhaarCertificate(studentId)`
Generate Aadhaar profile document.

```javascript
const outputPath = await certGen.generateAadhaarCertificate(1);
```

#### `generateAllCertificatesForStudent(studentId)`
Generate all 5 certificates for a specific student.

```javascript
await certGen.generateAllCertificatesForStudent(1);
```

#### `generateAllCertificates()`
Generate all certificates for all 8 students.

```javascript
await certGen.generateAllCertificates();
```

### Template Methods

#### `replaceTemplate(template, data)`
Replace template placeholders with actual data.

```javascript
const html = certGen.replaceTemplate(templateString, dataObject);
```

#### `generateCertificate(templateName, data, outputFileName)`
Generate a certificate from template and data.

```javascript
const path = await certGen.generateCertificate(
    'nit-patna-template', 
    dataObject, 
    'output-filename'
);
```

## 📊 Data Formats

### Student Object Structure

```typescript
interface Student {
  id: number;
  gender: "male" | "female";
  personalInfo: {
    name: string;
    fatherName: string;
    motherName: string;
    dateOfBirth: string; // DD-MM-YYYY
    mobileNumber: string;
    email: string;
    address: {
      village: string;
      district: string;
      state: string;
    };
  };
  aadhaar: {
    number: string; // XXXX-XXXX-XXXX format
    otr: string;
    kycStatus: "Completed";
    seedingStatus: "Seeded";
  };
  nitPatna: {
    rollNo: string;
    enrollmentNo: string;
    examSession: string;
    branch: string;
    transactionStatus: string;
    transactionId: string;
    transactionDate: string;
    payMode: string;
    fees: FeeStructure;
  };
  anitaCollege: {
    refNo: string;
    date: string;
    rollNo: string;
    academicSession: string;
    stream: string;
    class: string;
    fees: CollegeFeeStructure;
    bankDetails: BankDetails;
  };
  jharkhandBoard: {
    rollCode: string;
    rollNo: string;
    registrationNo: string;
    faculty: string;
    collegeName: string;
    studentName: string;
    fatherName: string;
    motherName: string;
    subjects: Subject[];
    aggregate: number;
    result: string;
    date: string;
    place: string;
  };
  bankAccount: BankAccountDetails;
}
```

### Fee Structure

```typescript
interface FeeStructure {
  tuitionFee: number;
  registrationFee: number;
  examinationFee: number;
  studentActivityFee: number;
  studentWelfareFund: number;
  libraryFee: number;
  itInfrastructureFee: number;
  medicalInsuranceFee: number;
  hostelFee: number;
  hostelManagementFee: number;
  messAdvance: number;
  hostelSecurityMoney: number;
  lateFine: number;
  finalFee: number;
}
```

### Subject Structure

```typescript
interface Subject {
  name: string;
  fullMarks: number;
  marksObtained: number;
}
```

## 🎨 Template System

### Template Syntax

Templates use `{{placeholder}}` syntax for variable substitution:

```html
<div>Name: {{name}}</div>
<div>Roll No: {{rollNo}}</div>
<div>Fee: Rs. {{fees.tuitionFee}}</div>
```

### Nested Object Access

Access nested properties using dot notation:

```html
<div>Village: {{personalInfo.address.village}}</div>
<div>Tuition Fee: {{nitPatna.fees.tuitionFee}}</div>
```

### Array Iteration

For arrays (like subjects), use special handling:

```html
<!-- This is handled programmatically in the generator -->
{{#each subjects}}
<tr>
  <td>{{name}}</td>
  <td>{{marksObtained}}</td>
</tr>
{{/each}}
```

### Available Templates

1. **nit-patna-template.html** - NIT Patna fee receipt
2. **anita-college-template.html** - College bonafide certificate
3. **jharkhand-board-template.html** - Board mark sheet
4. **bank-account-template.html** - Bank account details
5. **aadhaar-template.html** - Aadhaar profile

## ⚠️ Error Handling

### Common Errors

#### Student Not Found
```javascript
const student = generator.getStudentById(999);
if (!student) {
    console.error('Student not found');
}
```

#### Certificate Generation Failure
```javascript
try {
    await certGen.generateNITPatnaCertificate(1);
} catch (error) {
    console.error('Certificate generation failed:', error);
}
```

#### Template Errors
```javascript
// Invalid template data will result in empty placeholders
const result = certGen.replaceTemplate(template, invalidData);
// Missing fields will show as empty strings
```

### Error Types

- **FileNotFoundError**: Template or data file missing
- **ValidationError**: Invalid student ID or data format
- **PuppeteerError**: Browser or rendering issues
- **TemplateError**: Template parsing or rendering issues

### Best Practices

1. **Always check return values** for null/undefined
2. **Use try-catch blocks** for async operations
3. **Validate student IDs** before processing
4. **Handle browser cleanup** properly
5. **Check file permissions** for output directories

## 🔧 Configuration Options

### Puppeteer Options

```javascript
const browser = await puppeteer.launch({
    headless: 'new',           // Run in headless mode
    args: [
        '--no-sandbox',
        '--disable-setuid-sandbox'
    ],
    defaultViewport: {
        width: 1200,
        height: 800
    }
});
```

### Output Options

```javascript
await page.screenshot({
    path: outputPath,
    fullPage: true,           // Capture full page
    type: 'png',             // Output format
    quality: 100             // Image quality (for JPEG)
});
```

---

**Next**: Check [EXAMPLES.md](EXAMPLES.md) for real-world integration examples.