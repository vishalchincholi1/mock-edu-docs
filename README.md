# Student Certificate Generator for QA Testing

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green.svg)](https://nodejs.org/)
[![Puppeteer](https://img.shields.io/badge/Puppeteer-21.0.0-blue.svg)](https://pptr.dev/)

A comprehensive test data generator that creates realistic Indian educational certificates and documents for QA testing of PWA applications, eligibility systems, and document verification workflows.

## 🎯 Purpose

This tool generates authentic-looking certificates and documents for testing:
- **PWA Applications** - Student benefit and eligibility systems
- **Document Verification** - Testing OCR and validation workflows  
- **Educational Platforms** - Academic record management systems
- **Government Portals** - Scholarship and benefit distribution systems
- **QA Testing** - Realistic test data for comprehensive testing scenarios

## 📋 What's Generated

For **8 students (4 male + 4 female)**, the following certificates are created:

### 🎓 Academic Documents
- **NIT Patna Fee Receipt** - College fee payment receipt with detailed breakdown
- **Anita College Bonafide Certificate** - Academic bonafide certificate
- **Jharkhand Board Mark Sheet** - Class 11 marks with subject-wise scores

### 🏛️ Government Documents  
- **Aadhaar Profile** - Government ID profile with 12-digit Aadhaar numbers
- **Bank Account Details** - Indian Bank account information

### 📊 Test Data Coverage
- **Gender Distribution**: 4 Male, 4 Female students
- **Academic Performance**: Varied marks (62.4% to 87.6%) for eligibility testing
- **Geographic Diversity**: Different villages in Ranchi, Jharkhand
- **Realistic Data**: Authentic Indian names, addresses, and document formats

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/vishalchincholi1/mock-edu-docs.git
cd mock-edu-docs

# Install dependencies
npm install

# Generate all certificates
npm run generate

# View generated certificates summary
npm run view
```

### Basic Usage

```bash
# Generate certificates for all students
node certificate-generator/generate-certificates.js

# View student data summary
node test-data/data-generator.js

# See usage examples
node test-data/example-usage.js
```

## 📁 Repository Structure

```
student-certificate-generator/
├── 📂 test-data/                    # Student JSON data
│   ├── students.json                # Students 1-2 data
│   ├── students-part2.json          # Students 3-4 data  
│   ├── students-part3.json          # Students 5-6 data
│   ├── students-part4.json          # Students 7-8 data
│   ├── data-generator.js            # Data access utilities
│   ├── example-usage.js             # Usage examples
│   └── README.md                    # Data documentation
├── 📂 certificate-generator/        # Certificate generation
│   ├── 📂 templates/                # HTML/CSS templates
│   │   ├── nit-patna-template.html
│   │   ├── anita-college-template.html
│   │   ├── jharkhand-board-template.html
│   │   ├── bank-account-template.html
│   │   └── aadhaar-template.html
│   ├── generate-certificates.js     # Main generator script
│   ├── view-certificates.js         # Certificate viewer
│   ├── package.json                 # Dependencies
│   └── README.md                    # Generator documentation
├── 📂 docs/                         # Documentation
│   ├── USAGE.md                     # Detailed usage guide
│   ├── API.md                       # API documentation
│   └── EXAMPLES.md                  # Integration examples
├── 📂 generated-certificates/       # Output folder (created after generation)
├── package.json                     # Root package.json
├── README.md                        # This file
└── LICENSE                          # MIT License
```

## 👥 Student Test Data

### Male Students (4)
1. **RAHUL KUMAR SINGH** - 78.0% marks - Rampur, Ranchi
2. **AMIT KUMAR SHARMA** - 78.0% marks - Doranda, Ranchi  
3. **RAVI KUMAR PANDEY** - 77.2% marks - Bariatu, Ranchi
4. **DEEPAK KUMAR** - 73.6% marks - Lalpur, Ranchi

### Female Students (4)
5. **PRIYA KUMARI** - 84.0% marks - Hatia, Ranchi
6. **SNEHA SINGH** - 87.6% marks - Kanke, Ranchi
7. **ANITA KUMARI** - 86.8% marks - Morabadi, Ranchi
8. **ISHA KUMARI** - 62.4% marks - Kanke, Ranchi

## 🛠️ For QA Teams

### Testing Scenarios

```javascript
// Example: Test eligibility based on marks
const generator = new StudentDataGenerator();
const femaleStudents = generator.getFemaleStudents();

femaleStudents.forEach(student => {
    const marks = generator.formatJharkhandBoardData(student.id);
    const percentage = (marks.aggregate / 250) * 100;
    const eligible = percentage >= 75; // Your criteria
    
    console.log(`${student.personalInfo.name}: ${eligible ? 'ELIGIBLE' : 'NOT ELIGIBLE'}`);
});
```

### Integration Examples

```javascript
// Get specific certificate data
const nitData = generator.formatNITPatnaData(1);
const bankData = generator.formatBankAccountData(1);
const aadhaarData = generator.formatAadhaarData(1);

// Test different scenarios
const maleStudents = generator.getMaleStudents();
const highPerformers = students.filter(s => getPercentage(s) > 80);
```

## 📖 Documentation

- **[Usage Guide](docs/USAGE.md)** - Detailed usage instructions
- **[API Documentation](docs/API.md)** - Complete API reference
- **[Integration Examples](docs/EXAMPLES.md)** - Real-world integration examples
- **[Test Data Guide](test-data/README.md)** - Understanding the test data

## 🎨 Certificate Templates

All certificates are designed to match authentic Indian educational and government document formats:

- **Responsive Design** - Works on all screen sizes
- **Print Ready** - High-quality PNG output
- **Authentic Styling** - Matches real document layouts
- **Customizable** - Easy to modify templates

## 🔧 Customization

### Adding New Students

```javascript
// Add to appropriate students-partX.json file
{
  "id": 9,
  "gender": "male",
  "personalInfo": {
    "name": "NEW STUDENT NAME",
    // ... other details
  }
}
```

### Modifying Templates

Edit HTML/CSS files in `certificate-generator/templates/` to customize certificate layouts.

### Changing Fee Structure

Update the `fees` object in student data files to modify fee amounts.

## 🧪 Testing Use Cases

### PWA Applications
- Student eligibility verification
- Benefit calculation algorithms
- Document upload and validation
- Responsive certificate display

### Government Portals
- Scholarship distribution systems
- Educational benefit programs
- Document verification workflows
- Multi-language support testing

### Educational Platforms
- Academic record management
- Grade calculation systems
- Certificate generation
- Student profile management

## 📊 Output Examples

Generated certificates are saved as high-quality PNG images:

```
generated-certificates/
├── Student_1_RAHUL_KUMAR_SINGH/
│   ├── 1_RAHUL_KUMAR_SINGH_NIT_Patna_Receipt.png
│   ├── 1_RAHUL_KUMAR_SINGH_Anita_College_Bonafide.png
│   ├── 1_RAHUL_KUMAR_SINGH_Jharkhand_Board_Marksheet.png
│   ├── 1_RAHUL_KUMAR_SINGH_Bank_Account_Details.png
│   └── 1_RAHUL_KUMAR_SINGH_Aadhaar_Profile.png
└── ... (8 students total)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

This tool generates **test data only**. All names, addresses, and document numbers are fictional and created solely for testing purposes. Do not use this data for any real-world applications or official purposes.

## 🆘 Support

- 📖 Check the [documentation](docs/)
- 🐛 Report issues on [GitHub Issues](https://github.com/vishalchincholi1/mock-edu-docs/issues)
- 💬 Ask questions in [Discussions](https://github.com/vishalchincholi1/mock-edu-docs/discussions)

## 🏷️ Tags

`qa-testing` `test-data` `certificates` `pwa` `nodejs` `puppeteer` `indian-documents` `educational-testing` `government-documents` `automation`

---

**Made with ❤️ for QA Teams and Developers**