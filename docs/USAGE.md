# Usage Guide

This guide provides detailed instructions for QA teams and developers on how to use the Student Certificate Generator.

## 📋 Table of Contents

- [Installation](#installation)
- [Basic Usage](#basic-usage)
- [Advanced Usage](#advanced-usage)
- [API Reference](#api-reference)
- [Integration Examples](#integration-examples)
- [Troubleshooting](#troubleshooting)

## 🚀 Installation

### Prerequisites

Ensure you have the following installed:
- **Node.js 18+** - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

### Step-by-Step Installation

```bash
# 1. Clone the repository
git clone https://github.com/vishalchincholi1/mock-edu-docs.git
cd mock-edu-docs

# 2. Install dependencies
npm run setup

# 3. Verify installation
npm run test-data
```

## 🎯 Basic Usage

### Generate All Certificates

```bash
# Generate certificates for all 8 students
npm run generate
```

This creates:
- 40 certificate images (5 per student)
- Organized in student-specific folders
- High-quality PNG format

### View Generated Certificates

```bash
# View summary of generated certificates
npm run view
```

### Access Test Data

```bash
# View student data summary
npm run test-data

# See usage examples
npm run examples
```

## 🔧 Advanced Usage

### Using the Data Generator Programmatically

```javascript
const StudentDataGenerator = require('./test-data/data-generator');

const generator = new StudentDataGenerator();

// Get all students
const allStudents = generator.getAllStudents();

// Get students by gender
const maleStudents = generator.getMaleStudents();
const femaleStudents = generator.getFemaleStudents();

// Get specific student
const student = generator.getStudentById(1);
const studentByName = generator.getStudentByName('RAHUL KUMAR SINGH');

// Get formatted certificate data
const nitData = generator.formatNITPatnaData(1);
const collegeData = generator.formatAnitaCollegeData(1);
const boardData = generator.formatJharkhandBoardData(1);
const bankData = generator.formatBankAccountData(1);
const aadhaarData = generator.formatAadhaarData(1);
```

### Custom Certificate Generation

```javascript
const CertificateGenerator = require('./certificate-generator/generate-certificates');

const certGen = new CertificateGenerator();

async function generateCustomCertificates() {
    await certGen.initialize();
    
    // Generate specific certificate types
    await certGen.generateNITPatnaCertificate(1);
    await certGen.generateAnitaCollegeCertificate(2);
    await certGen.generateJharkhandBoardCertificate(3);
    
    await certGen.cleanup();
}
```

## 📊 Test Scenarios for QA Teams

### Scenario 1: Eligibility Testing

```javascript
// Test eligibility based on academic performance
function testEligibilityScenarios() {
    const generator = new StudentDataGenerator();
    const students = generator.getAllStudents();
    
    const eligibilityResults = students.map(student => {
        const marks = generator.formatJharkhandBoardData(student.id);
        const percentage = (marks.aggregate / 250) * 100;
        
        return {
            id: student.id,
            name: student.personalInfo.name,
            gender: student.gender,
            percentage: percentage.toFixed(1),
            eligible: percentage >= 75, // Your criteria
            category: student.gender === 'female' ? 'Priority' : 'General'
        };
    });
    
    return eligibilityResults;
}
```

### Scenario 2: Document Validation Testing

```javascript
// Test document validation workflows
function testDocumentValidation() {
    const generator = new StudentDataGenerator();
    
    // Test Aadhaar validation
    const aadhaarTests = generator.getAllStudents().map(student => {
        const aadhaar = generator.formatAadhaarData(student.id);
        return {
            studentId: student.id,
            aadhaarNumber: aadhaar.aadhaarNumber,
            isValid: /^\d{4}-\d{4}-\d{4}$/.test(aadhaar.aadhaarNumber),
            kycStatus: aadhaar.kycStatus === 'Completed'
        };
    });
    
    // Test bank account validation
    const bankTests = generator.getAllStudents().map(student => {
        const bank = generator.formatBankAccountData(student.id);
        return {
            studentId: student.id,
            accountNumber: bank.accountNo,
            ifscCode: bank.ifscCode,
            isValidIFSC: /^[A-Z]{4}0[A-Z0-9]{6}$/.test(bank.ifscCode)
        };
    });
    
    return { aadhaarTests, bankTests };
}
```

### Scenario 3: Fee Calculation Testing

```javascript
// Test fee calculation algorithms
function testFeeCalculations() {
    const generator = new StudentDataGenerator();
    
    return generator.getAllStudents().map(student => {
        const nitData = generator.formatNITPatnaData(student.id);
        const collegeData = generator.formatAnitaCollegeData(student.id);
        
        const totalEducationalFees = 
            nitData.fees.finalFee + collegeData.fees.totalFee;
        
        // Apply gender-based discounts (example)
        const discount = student.gender === 'female' ? 0.1 : 0;
        const finalAmount = totalEducationalFees * (1 - discount);
        
        return {
            studentId: student.id,
            name: student.personalInfo.name,
            gender: student.gender,
            nitFees: nitData.fees.finalFee,
            collegeFees: collegeData.fees.totalFee,
            totalFees: totalEducationalFees,
            discount: discount * 100 + '%',
            finalAmount: Math.round(finalAmount)
        };
    });
}
```

## 🎨 Customizing Templates

### Modifying Certificate Layouts

1. Navigate to `certificate-generator/templates/`
2. Edit the HTML/CSS files
3. Use `{{placeholder}}` syntax for dynamic data
4. Regenerate certificates

Example template modification:

```html
<!-- In nit-patna-template.html -->
<div class="student-info">
    <div><span class="blue-text">Roll No:</span> {{rollNo}}</div>
    <div><span class="blue-text">Name:</span> {{name}}</div>
    <!-- Add new field -->
    <div><span class="blue-text">Course:</span> {{course}}</div>
</div>
```

### Adding New Certificate Types

1. Create new HTML template in `templates/` folder
2. Add generation method in `generate-certificates.js`
3. Update data generator if needed

## 🔍 Data Structure Reference

### Student Object Structure

```javascript
{
  "id": 1,
  "gender": "male",
  "personalInfo": {
    "name": "RAHUL KUMAR SINGH",
    "fatherName": "RAJESH SINGH",
    "motherName": "SUNITA DEVI",
    "dateOfBirth": "15-03-2003",
    "mobileNumber": "9876543210",
    "email": "rahul.singh@gmail.com",
    "address": {
      "village": "RAMPUR",
      "district": "RANCHI",
      "state": "JHARKHAND"
    }
  },
  "aadhaar": {
    "number": "1234-5678-9012",
    "otr": "240100113456789",
    "kycStatus": "Completed",
    "seedingStatus": "Seeded"
  },
  "nitPatna": { /* NIT fee details */ },
  "anitaCollege": { /* College details */ },
  "jharkhandBoard": { /* Board exam details */ },
  "bankAccount": { /* Bank account details */ }
}
```

## 🐛 Troubleshooting

### Common Issues

#### Issue: "Module not found" error
```bash
# Solution: Install dependencies
npm run setup
```

#### Issue: Puppeteer installation fails
```bash
# Solution: Install Puppeteer manually
cd certificate-generator
npm install puppeteer --unsafe-perm=true
```

#### Issue: Generated images are blank
```bash
# Solution: Check Node.js version (requires 18+)
node --version

# Update Node.js if needed
```

#### Issue: Permission denied on Linux/Mac
```bash
# Solution: Fix permissions
chmod +x certificate-generator/generate-certificates.js
```

### Performance Tips

1. **Batch Generation**: Generate certificates in batches for large datasets
2. **Memory Management**: Close browser instances properly
3. **Parallel Processing**: Use worker threads for multiple students

### Debug Mode

Enable debug logging:

```javascript
// In generate-certificates.js
const browser = await puppeteer.launch({
    headless: false, // Show browser
    devtools: true   // Open DevTools
});
```

## 📞 Getting Help

- **Documentation**: Check other files in `/docs/`
- **Issues**: Report bugs on GitHub Issues
- **Examples**: See `/test-data/example-usage.js`
- **Community**: Join GitHub Discussions

## 🔄 Updates and Maintenance

### Updating Student Data

1. Modify JSON files in `/test-data/`
2. Maintain consistent structure
3. Update IDs sequentially
4. Regenerate certificates

### Version Updates

```bash
# Check for updates
git pull origin main

# Reinstall dependencies
npm run setup

# Regenerate certificates
npm run generate
```

---

**Next Steps**: Check out [API.md](API.md) for detailed API documentation and [EXAMPLES.md](EXAMPLES.md) for integration examples.