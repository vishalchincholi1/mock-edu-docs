# 🚀 Quick Start Guide

Get up and running with the Student Certificate Generator in under 5 minutes!

## ⚡ One-Command Setup

```bash
# Clone and setup everything
git clone https://github.com/vishalchincholi1/mock-edu-docs.git
cd mock-edu-docs
node setup.js
```

## 🎯 Generate Your First Certificates

```bash
# Generate all certificates for all 8 students
npm run generate

# View what was generated
npm run view
```

## 📊 Explore the Test Data

```bash
# See student data summary
npm run test-data

# See usage examples
npm run examples
```

## 🔍 What You Get

After running the setup, you'll have:

### 📁 40 Certificate Images
- **8 students** × **5 certificate types** each
- High-quality PNG format
- Organized in student folders

### 🎓 Certificate Types
1. **NIT Patna Fee Receipt** - College fee payment
2. **Anita College Bonafide** - Academic certificate  
3. **Jharkhand Board Marksheet** - Class 11 results
4. **Bank Account Details** - Banking information
5. **Aadhaar Profile** - Government ID profile

### 👥 Student Profiles
- **4 Male Students**: 73.6% to 78.0% marks
- **4 Female Students**: 62.4% to 87.6% marks
- Realistic Indian names and addresses
- Complete academic and personal data

## 🛠️ For QA Teams

### Test Scenarios Ready to Use

```javascript
// Example: Test eligibility algorithm
const generator = new StudentDataGenerator();
const students = generator.getAllStudents();

students.forEach(student => {
    const marks = generator.formatJharkhandBoardData(student.id);
    const percentage = (marks.aggregate / 250) * 100;
    const eligible = percentage >= 75;
    
    console.log(`${student.personalInfo.name}: ${eligible ? 'ELIGIBLE' : 'NOT ELIGIBLE'}`);
});
```

### Integration Examples
- PWA eligibility testing
- Document verification workflows
- API testing with realistic data
- UI/UX testing with authentic certificates

## 📚 Next Steps

1. **Read the docs**: `./docs/USAGE.md`
2. **See examples**: `./docs/EXAMPLES.md`
3. **Check API**: `./docs/API.md`
4. **Customize**: Modify templates and data as needed

## 🆘 Need Help?

- 📖 **Documentation**: Check the `/docs` folder
- 🐛 **Issues**: Report on GitHub Issues
- 💬 **Questions**: Use GitHub Discussions
- 📧 **Contact**: your.email@example.com

---

**You're all set!** Start testing with realistic Indian educational certificates. 🎉