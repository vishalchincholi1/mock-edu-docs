const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// Import the student data generator
const StudentDataGenerator = require('../test-data/data-generator');

class CertificateViewer {
    constructor() {
        this.generator = new StudentDataGenerator();
        this.certificatesDir = path.join(__dirname, 'generated-certificates');
    }

    listAllCertificates() {
        console.log('📋 GENERATED CERTIFICATES SUMMARY\n');
        console.log('=' .repeat(60));
        
        const students = this.generator.getAllStudents();
        
        students.forEach(student => {
            const studentDir = path.join(this.certificatesDir, `Student_${student.id}_${student.personalInfo.name.replace(/\s+/g, '_')}`);
            
            console.log(`\n👤 ${student.personalInfo.name} (${student.gender.toUpperCase()}) - ID: ${student.id}`);
            console.log(`📍 Location: ${student.personalInfo.address.village}, ${student.personalInfo.address.district}`);
            console.log(`📁 Folder: Student_${student.id}_${student.personalInfo.name.replace(/\s+/g, '_')}`);
            
            if (fs.existsSync(studentDir)) {
                const files = fs.readdirSync(studentDir);
                console.log('📄 Certificates:');
                files.forEach(file => {
                    const certType = this.getCertificateType(file);
                    console.log(`   ✅ ${certType}`);
                });
            } else {
                console.log('   ❌ No certificates found');
            }
        });
        
        console.log('\n' + '=' .repeat(60));
        console.log(`📊 Total Students: ${students.length}`);
        console.log(`👨 Male Students: ${this.generator.getMaleStudents().length}`);
        console.log(`👩 Female Students: ${this.generator.getFemaleStudents().length}`);
        console.log(`📁 Certificates Location: ${this.certificatesDir}`);
    }

    getCertificateType(filename) {
        if (filename.includes('NIT_Patna_Receipt')) return 'NIT Patna Fee Receipt';
        if (filename.includes('Anita_College_Bonafide')) return 'Anita College Bonafide Certificate';
        if (filename.includes('Jharkhand_Board_Marksheet')) return 'Jharkhand Board Mark Sheet';
        if (filename.includes('Bank_Account_Details')) return 'Bank Account Details';
        if (filename.includes('Aadhaar_Profile')) return 'Aadhaar Profile';
        return 'Unknown Certificate';
    }

    openCertificatesFolder() {
        const command = process.platform === 'win32' ? 'explorer' : 
                       process.platform === 'darwin' ? 'open' : 'xdg-open';
        
        exec(`${command} "${this.certificatesDir}"`, (error) => {
            if (error) {
                console.log(`📁 Please manually open: ${this.certificatesDir}`);
            } else {
                console.log('📂 Opened certificates folder in file explorer');
            }
        });
    }

    generateStudentSummary() {
        console.log('\n📊 STUDENT DATA SUMMARY FOR PWA TESTING\n');
        
        const maleStudents = this.generator.getMaleStudents();
        const femaleStudents = this.generator.getFemaleStudents();
        
        console.log('👨 MALE STUDENTS (4):');
        maleStudents.forEach(student => {
            const marks = this.generator.formatJharkhandBoardData(student.id);
            const percentage = (marks.aggregate / 250) * 100;
            console.log(`   ${student.id}. ${student.personalInfo.name}`);
            console.log(`      📍 ${student.personalInfo.address.village}, ${student.personalInfo.address.district}`);
            console.log(`      📱 ${student.personalInfo.mobileNumber}`);
            console.log(`      📊 Marks: ${marks.aggregate}/250 (${percentage.toFixed(1)}%)`);
            console.log(`      🏦 Account: ${student.bankAccount.accountNo}`);
            console.log('');
        });
        
        console.log('👩 FEMALE STUDENTS (4):');
        femaleStudents.forEach(student => {
            const marks = this.generator.formatJharkhandBoardData(student.id);
            const percentage = (marks.aggregate / 250) * 100;
            console.log(`   ${student.id}. ${student.personalInfo.name}`);
            console.log(`      📍 ${student.personalInfo.address.village}, ${student.personalInfo.address.district}`);
            console.log(`      📱 ${student.personalInfo.mobileNumber}`);
            console.log(`      📊 Marks: ${marks.aggregate}/250 (${percentage.toFixed(1)}%)`);
            console.log(`      🏦 Account: ${student.bankAccount.accountNo}`);
            console.log('');
        });
    }

    showUsageInstructions() {
        console.log('\n🚀 HOW TO USE THESE CERTIFICATES IN YOUR PWA\n');
        console.log('1. 📁 All certificates are organized by student in separate folders');
        console.log('2. 🖼️  Each certificate is a PNG image matching the original format');
        console.log('3. 📊 Use the JSON data from test-data/ for dynamic content');
        console.log('4. 🔄 Certificates can be regenerated anytime by running the script');
        console.log('5. 📱 Perfect for testing PWA eligibility and benefit systems');
        console.log('\n💡 INTEGRATION TIPS:');
        console.log('   • Use student IDs (1-8) to reference both data and images');
        console.log('   • Test male vs female eligibility criteria');
        console.log('   • Validate against different mark percentages');
        console.log('   • Test with various bank account formats');
        console.log('   • Use for responsive certificate display testing');
    }
}

// Main execution
function main() {
    const viewer = new CertificateViewer();
    
    console.log('🎯 CERTIFICATE GENERATOR - VIEWER & SUMMARY TOOL\n');
    
    viewer.listAllCertificates();
    viewer.generateStudentSummary();
    viewer.showUsageInstructions();
    
    // Optionally open the certificates folder
    console.log('\n📂 Opening certificates folder...');
    viewer.openCertificatesFolder();
}

if (require.main === module) {
    main();
}

module.exports = CertificateViewer;