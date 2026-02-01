// Test Data Generator for Student Certificates
// This file provides utilities to access and format student test data

const fs = require('fs');
const path = require('path');

class StudentDataGenerator {
    constructor() {
        this.studentsData = this.loadStudentData();
    }

    loadStudentData() {
        try {
            // Load main students file
            const mainPath = path.join(__dirname, 'students.json');
            const mainData = JSON.parse(fs.readFileSync(mainPath, 'utf8'));
            
            // Load additional parts
            const part2Path = path.join(__dirname, 'students-part2.json');
            const part3Path = path.join(__dirname, 'students-part3.json');
            const part4Path = path.join(__dirname, 'students-part4.json');
            
            const part2Data = JSON.parse(fs.readFileSync(part2Path, 'utf8'));
            const part3Data = JSON.parse(fs.readFileSync(part3Path, 'utf8'));
            const part4Data = JSON.parse(fs.readFileSync(part4Path, 'utf8'));
            
            // Merge all students
            const allStudents = [
                ...mainData.students,
                ...part2Data,
                ...part3Data,
                ...part4Data
            ];
            
            return { students: allStudents };
        } catch (error) {
            console.error('Error loading student data:', error);
            return { students: [] };
        }
    }

    // Get all students
    getAllStudents() {
        return this.studentsData.students;
    }

    // Get students by gender
    getStudentsByGender(gender) {
        return this.studentsData.students.filter(student => 
            student.gender.toLowerCase() === gender.toLowerCase()
        );
    }

    // Get male students (4 students)
    getMaleStudents() {
        return this.getStudentsByGender('male');
    }

    // Get female students (4 students)
    getFemaleStudents() {
        return this.getStudentsByGender('female');
    }

    // Get student by ID
    getStudentById(id) {
        return this.studentsData.students.find(student => student.id === id);
    }

    // Get student by name
    getStudentByName(name) {
        return this.studentsData.students.find(student => 
            student.personalInfo.name.toLowerCase() === name.toLowerCase()
        );
    }

    // Format data for NIT Patna certificate
    formatNITPatnaData(studentId) {
        const student = this.getStudentById(studentId);
        if (!student) return null;

        return {
            rollNo: student.nitPatna.rollNo,
            enrollmentNo: student.nitPatna.enrollmentNo,
            examSession: student.nitPatna.examSession,
            branch: student.nitPatna.branch,
            name: student.personalInfo.name,
            transactionStatus: student.nitPatna.transactionStatus,
            transactionId: student.nitPatna.transactionId,
            transactionDate: student.nitPatna.transactionDate,
            payMode: student.nitPatna.payMode,
            fees: student.nitPatna.fees
        };
    }

    // Format data for Anita College certificate
    formatAnitaCollegeData(studentId) {
        const student = this.getStudentById(studentId);
        if (!student) return null;

        return {
            refNo: student.anitaCollege.refNo,
            date: student.anitaCollege.date,
            name: student.personalInfo.name,
            fatherName: student.personalInfo.fatherName,
            village: student.personalInfo.address.village,
            district: student.personalInfo.address.district,
            rollNo: student.anitaCollege.rollNo,
            academicSession: student.anitaCollege.academicSession,
            stream: student.anitaCollege.stream,
            class: student.anitaCollege.class,
            fees: student.anitaCollege.fees,
            bankDetails: student.anitaCollege.bankDetails
        };
    }

    // Format data for Jharkhand Board mark sheet
    formatJharkhandBoardData(studentId) {
        const student = this.getStudentById(studentId);
        if (!student) return null;

        return {
            rollCode: student.jharkhandBoard.rollCode,
            rollNo: student.jharkhandBoard.rollNo,
            registrationNo: student.jharkhandBoard.registrationNo,
            faculty: student.jharkhandBoard.faculty,
            collegeName: student.jharkhandBoard.collegeName,
            studentName: student.jharkhandBoard.studentName,
            fatherName: student.jharkhandBoard.fatherName,
            motherName: student.jharkhandBoard.motherName,
            subjects: student.jharkhandBoard.subjects,
            aggregate: student.jharkhandBoard.aggregate,
            result: student.jharkhandBoard.result,
            date: student.jharkhandBoard.date,
            place: student.jharkhandBoard.place
        };
    }

    // Format data for Bank Account details
    formatBankAccountData(studentId) {
        const student = this.getStudentById(studentId);
        if (!student) return null;

        return {
            bankName: student.bankAccount.bankName,
            branchName: student.bankAccount.branchName,
            accountNo: student.bankAccount.accountNo,
            ifscCode: student.bankAccount.ifscCode,
            micrCode: student.bankAccount.micrCode,
            customerName: student.bankAccount.customerName,
            fatherName: student.bankAccount.fatherName,
            address: student.bankAccount.address,
            city: student.bankAccount.city,
            pincode: student.bankAccount.pincode,
            mobileNo: student.bankAccount.mobileNo,
            dateOfOpening: student.bankAccount.dateOfOpening,
            nomineeName: student.bankAccount.nomineeName
        };
    }

    // Format data for Aadhaar details
    formatAadhaarData(studentId) {
        const student = this.getStudentById(studentId);
        if (!student) return null;

        return {
            name: student.personalInfo.name,
            fatherName: student.personalInfo.fatherName,
            motherName: student.personalInfo.motherName,
            dateOfBirth: student.personalInfo.dateOfBirth,
            mobileNumber: student.personalInfo.mobileNumber,
            email: student.personalInfo.email,
            aadhaarNumber: student.aadhaar.number,
            otr: student.aadhaar.otr,
            kycStatus: student.aadhaar.kycStatus,
            seedingStatus: student.aadhaar.seedingStatus,
            gender: student.gender
        };
    }

    // Generate summary report
    generateSummaryReport() {
        const maleStudents = this.getMaleStudents();
        const femaleStudents = this.getFemaleStudents();

        console.log('=== STUDENT TEST DATA SUMMARY ===');
        console.log(`Total Students: ${this.getAllStudents().length}`);
        console.log(`Male Students: ${maleStudents.length}`);
        console.log(`Female Students: ${femaleStudents.length}`);
        console.log('\n=== MALE STUDENTS ===');
        maleStudents.forEach(student => {
            console.log(`${student.id}. ${student.personalInfo.name} (${student.personalInfo.address.village})`);
        });
        console.log('\n=== FEMALE STUDENTS ===');
        femaleStudents.forEach(student => {
            console.log(`${student.id}. ${student.personalInfo.name} (${student.personalInfo.address.village})`);
        });
    }
}

// Export for use in other files
module.exports = StudentDataGenerator;

// If run directly, show summary
if (require.main === module) {
    const generator = new StudentDataGenerator();
    generator.generateSummaryReport();
}