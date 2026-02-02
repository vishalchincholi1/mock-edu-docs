# Student Test Data for PWA Certificate Application

This directory contains comprehensive test data for 8 students (4 male, 4 female) with all certificate information matching the provided formats.


## Files

- `students.json` - Complete student data in JSON format
- `data-generator.js` - Utility class to access and format the data
- `README.md` - This documentation file

## Student List

### Male Students (4)
1. **RAHUL KUMAR SINGH** - Rampur, Ranchi
2. **AMIT KUMAR SHARMA** - Doranda, Ranchi  
3. **RAVI KUMAR PANDEY** - Bariatu, Ranchi
4. **DEEPAK KUMAR** - Lalpur, Ranchi

### Female Students (4)
5. **PRIYA KUMARI** - Hatia, Ranchi
6. **SNEHA SINGH** - Kanke, Ranchi
7. **ANITA KUMARI** - Morabadi, Ranchi
8. **ISHA KUMARI** - Kanke, Ranchi

## Certificate Types Included

Each student has complete data for:

1. **NIT Patna Fee Receipt**
   - Roll number, enrollment number
   - Fee breakdown with all categories
   - Transaction details and payment mode

2. **Anita Intermediate College Bonafide Certificate**
   - Reference number and date
   - Academic session and stream details
   - Complete fee structure
   - Bank account details

3. **Jharkhand Academic Council Mark Sheet**
   - Roll code and registration number
   - Subject-wise marks (English, Physics, Chemistry, Biology, Computer Science)
   - Aggregate marks and result status

4. **Bank Account Details**
   - Indian Bank account information
   - IFSC and MICR codes
   - Customer details and nominee information

5. **Aadhaar Profile Information**
   - Masked Aadhaar number
   - OTR number
   - KYC and seeding status
   - Personal details

## Usage

### Using the Data Generator

```javascript
const StudentDataGenerator = require('./data-generator');
const generator = new StudentDataGenerator();

// Get all students
const allStudents = generator.getAllStudents();

// Get students by gender
const maleStudents = generator.getMaleStudents();
const femaleStudents = generator.getFemaleStudents();

// Get specific student data
const student1 = generator.getStudentById(1);
const nitData = generator.formatNITPatnaData(1);
const collegeData = generator.formatAnitaCollegeData(1);
```

### Running the Summary

```bash
node data-generator.js
```

## Data Consistency

- All names are consistent across all certificates for each student
- Sequential roll numbers and reference numbers
- Realistic marks and fee amounts
- Proper date formatting matching original certificates
- Valid account numbers and transaction IDs

## For PWA Testing

This data can be used to:
- Test certificate generation functionality
- Validate student eligibility checks
- Test benefit calculation algorithms
- Simulate real-world data scenarios
- Test responsive certificate layouts

## Sample Data Structure

```json
{
  "id": 1,
  "gender": "male",
  "personalInfo": {
    "name": "RAHUL KUMAR SINGH",
    "fatherName": "RAJESH SINGH",
    "motherName": "SUNITA DEVI",
    // ... more fields
  },
  "nitPatna": { /* NIT fee details */ },
  "anitaCollege": { /* College certificate details */ },
  "jharkhandBoard": { /* Mark sheet details */ },
  "bankAccount": { /* Bank account details */ },
  "aadhaar": { /* Aadhaar information */ }
  
}
```

All data follows the exact format and structure of the original certificates provided.