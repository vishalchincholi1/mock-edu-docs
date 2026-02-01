// Example usage of the Student Test Data Generator
const StudentDataGenerator = require('./data-generator');

const generator = new StudentDataGenerator();

console.log('=== EXAMPLE USAGE OF STUDENT TEST DATA ===\n');

// Example 1: Get all male students for testing
console.log('1. Getting all male students:');
const maleStudents = generator.getMaleStudents();
maleStudents.forEach(student => {
    console.log(`   - ${student.personalInfo.name} (ID: ${student.id})`);
});

// Example 2: Get specific certificate data for a student
console.log('\n2. Getting NIT Patna certificate data for student ID 1:');
const nitData = generator.formatNITPatnaData(1);
console.log(`   Roll No: ${nitData.rollNo}`);
console.log(`   Name: ${nitData.name}`);
console.log(`   Branch: ${nitData.branch}`);
console.log(`   Final Fee: Rs. ${nitData.fees.finalFee}`);

// Example 3: Get Jharkhand Board marks for a female student
console.log('\n3. Getting Jharkhand Board marks for student ID 2 (PRIYA KUMARI):');
const boardData = generator.formatJharkhandBoardData(2);
console.log(`   Student: ${boardData.studentName}`);
console.log(`   Registration No: ${boardData.registrationNo}`);
console.log(`   Aggregate Marks: ${boardData.aggregate}/250`);
console.log('   Subject-wise marks:');
boardData.subjects.forEach(subject => {
    console.log(`     ${subject.name}: ${subject.marksObtained}/${subject.fullMarks}`);
});

// Example 4: Get bank account details
console.log('\n4. Getting bank account details for student ID 8 (ISHA KUMARI):');
const bankData = generator.formatBankAccountData(8);
console.log(`   Account Holder: ${bankData.customerName}`);
console.log(`   Account No: ${bankData.accountNo}`);
console.log(`   IFSC Code: ${bankData.ifscCode}`);
console.log(`   Mobile: ${bankData.mobileNo}`);

// Example 5: Get Aadhaar details
console.log('\n5. Getting Aadhaar details for student ID 5 (RAVI KUMAR PANDEY):');
const aadhaarData = generator.formatAadhaarData(5);
console.log(`   Name: ${aadhaarData.name}`);
console.log(`   Father's Name: ${aadhaarData.fatherName}`);
console.log(`   DOB: ${aadhaarData.dateOfBirth}`);
console.log(`   Aadhaar: ${aadhaarData.aadhaarNumber}`);
console.log(`   OTR: ${aadhaarData.otr}`);

// Example 6: Simulate eligibility check
console.log('\n6. Simulating eligibility check for benefits:');
const femaleStudents = generator.getFemaleStudents();
femaleStudents.forEach(student => {
    const marks = generator.formatJharkhandBoardData(student.id);
    const percentage = (marks.aggregate / 250) * 100;
    const eligible = percentage >= 60; // Example criteria
    
    console.log(`   ${student.personalInfo.name}: ${percentage.toFixed(1)}% - ${eligible ? 'ELIGIBLE' : 'NOT ELIGIBLE'}`);
});

console.log('\n=== END OF EXAMPLES ===');
console.log('\nThis test data can be used for:');
console.log('- Testing PWA certificate generation');
console.log('- Validating student eligibility algorithms');
console.log('- Testing responsive certificate layouts');
console.log('- Simulating real-world data scenarios');