# Integration Examples

Real-world examples of how to integrate the Student Certificate Generator into your QA testing workflows.

## 📋 Table of Contents

- [PWA Testing Examples](#pwa-testing-examples)
- [Automated Testing Scenarios](#automated-testing-scenarios)
- [API Integration Examples](#api-integration-examples)
- [Custom Workflows](#custom-workflows)
- [Performance Testing](#performance-testing)

## 🚀 PWA Testing Examples

### Example 1: Student Eligibility System

```javascript
// eligibility-tester.js
const StudentDataGenerator = require('./test-data/data-generator');

class EligibilityTester {
    constructor() {
        this.generator = new StudentDataGenerator();
        this.eligibilityCriteria = {
            minPercentage: 75,
            femaleBonus: 5,
            economicCriteria: 20000 // Max family income
        };
    }

    testEligibilityAlgorithm() {
        const students = this.generator.getAllStudents();
        const results = [];

        students.forEach(student => {
            const marks = this.generator.formatJharkhandBoardData(student.id);
            const percentage = (marks.aggregate / 250) * 100;
            
            // Apply gender bonus
            const adjustedPercentage = student.gender === 'female' 
                ? percentage + this.eligibilityCriteria.femaleBonus 
                : percentage;

            const isEligible = adjustedPercentage >= this.eligibilityCriteria.minPercentage;

            results.push({
                studentId: student.id,
                name: student.personalInfo.name,
                gender: student.gender,
                originalPercentage: percentage.toFixed(1),
                adjustedPercentage: adjustedPercentage.toFixed(1),
                isEligible,
                reason: isEligible ? 'Meets criteria' : 'Below minimum percentage'
            });
        });

        return results;
    }

    generateEligibilityReport() {
        const results = this.testEligibilityAlgorithm();
        
        console.log('🎯 ELIGIBILITY TEST RESULTS');
        console.log('=' .repeat(60));
        
        results.forEach(result => {
            const status = result.isEligible ? '✅ ELIGIBLE' : '❌ NOT ELIGIBLE';
            console.log(`${result.name} (${result.gender.toUpperCase()})`);
            console.log(`   Score: ${result.originalPercentage}% → ${result.adjustedPercentage}%`);
            console.log(`   Status: ${status}`);
            console.log(`   Reason: ${result.reason}\n`);
        });

        const eligibleCount = results.filter(r => r.isEligible).length;
        console.log(`📊 Summary: ${eligibleCount}/${results.length} students eligible`);
        
        return results;
    }
}

// Usage
const tester = new EligibilityTester();
const results = tester.generateEligibilityReport();
```

### Example 2: Document Verification Workflow

```javascript
// document-verifier.js
const StudentDataGenerator = require('./test-data/data-generator');

class DocumentVerifier {
    constructor() {
        this.generator = new StudentDataGenerator();
    }

    verifyAadhaarDocuments() {
        const students = this.generator.getAllStudents();
        const verificationResults = [];

        students.forEach(student => {
            const aadhaar = this.generator.formatAadhaarData(student.id);
            
            const verification = {
                studentId: student.id,
                name: student.personalInfo.name,
                aadhaarNumber: aadhaar.aadhaarNumber,
                tests: {
                    formatValid: this.validateAadhaarFormat(aadhaar.aadhaarNumber),
                    kycCompleted: aadhaar.kycStatus === 'Completed',
                    seedingDone: aadhaar.seedingStatus === 'Seeded',
                    nameMatch: this.fuzzyNameMatch(student.personalInfo.name, aadhaar.name),
                    mobileMatch: student.personalInfo.mobileNumber === aadhaar.mobileNumber
                }
            };

            verification.overallValid = Object.values(verification.tests).every(test => test);
            verificationResults.push(verification);
        });

        return verificationResults;
    }

    validateAadhaarFormat(aadhaarNumber) {
        const pattern = /^\d{4}-\d{4}-\d{4}$/;
        return pattern.test(aadhaarNumber);
    }

    fuzzyNameMatch(name1, name2) {
        // Simple name matching logic
        return name1.toLowerCase() === name2.toLowerCase();
    }

    verifyBankDocuments() {
        const students = this.generator.getAllStudents();
        
        return students.map(student => {
            const bank = this.generator.formatBankAccountData(student.id);
            
            return {
                studentId: student.id,
                name: student.personalInfo.name,
                accountNumber: bank.accountNo,
                tests: {
                    ifscValid: this.validateIFSC(bank.ifscCode),
                    accountNumberValid: this.validateAccountNumber(bank.accountNo),
                    nameMatch: student.personalInfo.name === bank.customerName,
                    mobileMatch: student.personalInfo.mobileNumber === bank.mobileNo
                }
            };
        });
    }

    validateIFSC(ifscCode) {
        const pattern = /^[A-Z]{4}0[A-Z0-9]{6}$/;
        return pattern.test(ifscCode);
    }

    validateAccountNumber(accountNo) {
        return accountNo && accountNo.length >= 9 && accountNo.length <= 18;
    }

    generateVerificationReport() {
        const aadhaarResults = this.verifyAadhaarDocuments();
        const bankResults = this.verifyBankDocuments();

        console.log('🔍 DOCUMENT VERIFICATION REPORT');
        console.log('=' .repeat(60));

        aadhaarResults.forEach((result, index) => {
            const bankResult = bankResults[index];
            
            console.log(`\n👤 ${result.name} (ID: ${result.studentId})`);
            console.log('📄 Aadhaar Verification:');
            Object.entries(result.tests).forEach(([test, passed]) => {
                console.log(`   ${passed ? '✅' : '❌'} ${test}`);
            });
            
            console.log('🏦 Bank Verification:');
            Object.entries(bankResult.tests).forEach(([test, passed]) => {
                console.log(`   ${passed ? '✅' : '❌'} ${test}`);
            });
        });

        return { aadhaarResults, bankResults };
    }
}

// Usage
const verifier = new DocumentVerifier();
verifier.generateVerificationReport();
```

## 🤖 Automated Testing Scenarios

### Example 3: Jest Test Suite

```javascript
// tests/certificate-generator.test.js
const StudentDataGenerator = require('../test-data/data-generator');
const CertificateGenerator = require('../certificate-generator/generate-certificates');
const fs = require('fs');
const path = require('path');

describe('Certificate Generator Tests', () => {
    let generator;
    let certGen;

    beforeAll(async () => {
        generator = new StudentDataGenerator();
        certGen = new CertificateGenerator();
        await certGen.initialize();
    });

    afterAll(async () => {
        await certGen.cleanup();
    });

    describe('Data Generator', () => {
        test('should load all 8 students', () => {
            const students = generator.getAllStudents();
            expect(students).toHaveLength(8);
        });

        test('should have 4 male and 4 female students', () => {
            const maleStudents = generator.getMaleStudents();
            const femaleStudents = generator.getFemaleStudents();
            
            expect(maleStudents).toHaveLength(4);
            expect(femaleStudents).toHaveLength(4);
        });

        test('should return valid Aadhaar numbers', () => {
            const students = generator.getAllStudents();
            
            students.forEach(student => {
                const aadhaar = generator.formatAadhaarData(student.id);
                expect(aadhaar.aadhaarNumber).toMatch(/^\d{4}-\d{4}-\d{4}$/);
            });
        });

        test('should have consistent fee structure', () => {
            const students = generator.getAllStudents();
            
            students.forEach(student => {
                const nitData = generator.formatNITPatnaData(student.id);
                expect(nitData.fees.tuitionFee).toBe(2000);
                expect(nitData.fees.finalFee).toBe(6500);
            });
        });
    });

    describe('Certificate Generation', () => {
        test('should generate NIT Patna certificate', async () => {
            const outputPath = await certGen.generateNITPatnaCertificate(1);
            expect(fs.existsSync(outputPath)).toBe(true);
        });

        test('should generate all certificate types', async () => {
            await certGen.generateAllCertificatesForStudent(1);
            
            const studentDir = path.join(certGen.outputDir, 'Student_1_RAHUL_KUMAR_SINGH');
            const files = fs.readdirSync(studentDir);
            
            expect(files).toHaveLength(5); // 5 certificate types
            expect(files.some(f => f.includes('NIT_Patna_Receipt'))).toBe(true);
            expect(files.some(f => f.includes('Anita_College_Bonafide'))).toBe(true);
            expect(files.some(f => f.includes('Jharkhand_Board_Marksheet'))).toBe(true);
            expect(files.some(f => f.includes('Bank_Account_Details'))).toBe(true);
            expect(files.some(f => f.includes('Aadhaar_Profile'))).toBe(true);
        });
    });

    describe('Eligibility Testing', () => {
        test('should calculate correct percentages', () => {
            const students = generator.getAllStudents();
            
            students.forEach(student => {
                const marks = generator.formatJharkhandBoardData(student.id);
                const percentage = (marks.aggregate / 250) * 100;
                
                expect(percentage).toBeGreaterThan(0);
                expect(percentage).toBeLessThanOrEqual(100);
            });
        });

        test('should identify high performers', () => {
            const students = generator.getAllStudents();
            const highPerformers = students.filter(student => {
                const marks = generator.formatJharkhandBoardData(student.id);
                const percentage = (marks.aggregate / 250) * 100;
                return percentage >= 80;
            });

            expect(highPerformers.length).toBeGreaterThan(0);
            
            // Verify specific high performers
            const snehaData = generator.formatJharkhandBoardData(4); // SNEHA SINGH
            const snehaPercentage = (snehaData.aggregate / 250) * 100;
            expect(snehaPercentage).toBeGreaterThan(85);
        });
    });
});
```

### Example 4: Cypress E2E Tests

```javascript
// cypress/integration/student-portal.spec.js
describe('Student Portal E2E Tests', () => {
    let testData;

    before(() => {
        // Load test data
        cy.task('loadStudentData').then((data) => {
            testData = data;
        });
    });

    it('should handle student login with valid credentials', () => {
        const student = testData.students[0]; // RAHUL KUMAR SINGH
        
        cy.visit('/login');
        cy.get('[data-cy=student-id]').type(student.id);
        cy.get('[data-cy=aadhaar-number]').type(student.aadhaar.number.replace(/-/g, ''));
        cy.get('[data-cy=mobile-number]').type(student.personalInfo.mobileNumber);
        cy.get('[data-cy=login-button]').click();
        
        cy.url().should('include', '/dashboard');
        cy.get('[data-cy=student-name]').should('contain', student.personalInfo.name);
    });

    it('should display correct eligibility status', () => {
        testData.students.forEach((student, index) => {
            cy.visit(`/student/${student.id}/eligibility`);
            
            // Calculate expected eligibility
            const marks = student.jharkhandBoard.aggregate;
            const percentage = (marks / 250) * 100;
            const expectedEligible = percentage >= 75;
            
            if (expectedEligible) {
                cy.get('[data-cy=eligibility-status]').should('contain', 'Eligible');
                cy.get('[data-cy=eligibility-badge]').should('have.class', 'success');
            } else {
                cy.get('[data-cy=eligibility-status]').should('contain', 'Not Eligible');
                cy.get('[data-cy=eligibility-badge]').should('have.class', 'danger');
            }
        });
    });

    it('should validate document upload', () => {
        const student = testData.students[0];
        
        cy.visit(`/student/${student.id}/documents`);
        
        // Test certificate upload
        cy.get('[data-cy=upload-marksheet]').selectFile(
            `generated-certificates/Student_${student.id}_${student.personalInfo.name.replace(/\s+/g, '_')}/marksheet.png`
        );
        
        cy.get('[data-cy=upload-button]').click();
        cy.get('[data-cy=upload-success]').should('be.visible');
    });
});
```

## 🔌 API Integration Examples

### Example 5: REST API Testing

```javascript
// api-tester.js
const axios = require('axios');
const StudentDataGenerator = require('./test-data/data-generator');

class APITester {
    constructor(baseURL = 'http://localhost:3000/api') {
        this.baseURL = baseURL;
        this.generator = new StudentDataGenerator();
    }

    async testStudentRegistration() {
        const students = this.generator.getAllStudents();
        const results = [];

        for (const student of students) {
            try {
                const registrationData = {
                    name: student.personalInfo.name,
                    fatherName: student.personalInfo.fatherName,
                    motherName: student.personalInfo.motherName,
                    dateOfBirth: student.personalInfo.dateOfBirth,
                    mobileNumber: student.personalInfo.mobileNumber,
                    email: student.personalInfo.email,
                    aadhaarNumber: student.aadhaar.number,
                    address: student.personalInfo.address
                };

                const response = await axios.post(`${this.baseURL}/students/register`, registrationData);
                
                results.push({
                    studentId: student.id,
                    name: student.personalInfo.name,
                    success: true,
                    responseId: response.data.id,
                    statusCode: response.status
                });

            } catch (error) {
                results.push({
                    studentId: student.id,
                    name: student.personalInfo.name,
                    success: false,
                    error: error.message,
                    statusCode: error.response?.status
                });
            }
        }

        return results;
    }

    async testEligibilityAPI() {
        const students = this.generator.getAllStudents();
        const results = [];

        for (const student of students) {
            try {
                const marks = this.generator.formatJharkhandBoardData(student.id);
                
                const eligibilityData = {
                    studentId: student.id,
                    academicMarks: marks.aggregate,
                    totalMarks: 250,
                    gender: student.gender,
                    category: 'General' // or derive from data
                };

                const response = await axios.post(`${this.baseURL}/eligibility/check`, eligibilityData);
                
                results.push({
                    studentId: student.id,
                    name: student.personalInfo.name,
                    eligible: response.data.eligible,
                    percentage: response.data.percentage,
                    reason: response.data.reason
                });

            } catch (error) {
                results.push({
                    studentId: student.id,
                    name: student.personalInfo.name,
                    error: error.message
                });
            }
        }

        return results;
    }

    async testDocumentVerificationAPI() {
        const students = this.generator.getAllStudents();
        const results = [];

        for (const student of students) {
            try {
                const aadhaar = this.generator.formatAadhaarData(student.id);
                const bank = this.generator.formatBankAccountData(student.id);

                const verificationData = {
                    studentId: student.id,
                    aadhaarNumber: aadhaar.aadhaarNumber,
                    bankAccountNumber: bank.accountNo,
                    ifscCode: bank.ifscCode,
                    mobileNumber: student.personalInfo.mobileNumber
                };

                const response = await axios.post(`${this.baseURL}/documents/verify`, verificationData);
                
                results.push({
                    studentId: student.id,
                    name: student.personalInfo.name,
                    verified: response.data.verified,
                    verificationDetails: response.data.details
                });

            } catch (error) {
                results.push({
                    studentId: student.id,
                    name: student.personalInfo.name,
                    error: error.message
                });
            }
        }

        return results;
    }

    async runAllTests() {
        console.log('🚀 Starting API Tests...\n');

        console.log('1️⃣ Testing Student Registration API...');
        const registrationResults = await this.testStudentRegistration();
        console.log(`✅ Registration: ${registrationResults.filter(r => r.success).length}/${registrationResults.length} successful\n`);

        console.log('2️⃣ Testing Eligibility API...');
        const eligibilityResults = await this.testEligibilityAPI();
        console.log(`✅ Eligibility: ${eligibilityResults.filter(r => !r.error).length}/${eligibilityResults.length} successful\n`);

        console.log('3️⃣ Testing Document Verification API...');
        const verificationResults = await this.testDocumentVerificationAPI();
        console.log(`✅ Verification: ${verificationResults.filter(r => !r.error).length}/${verificationResults.length} successful\n`);

        return {
            registration: registrationResults,
            eligibility: eligibilityResults,
            verification: verificationResults
        };
    }
}

// Usage
const apiTester = new APITester();
apiTester.runAllTests().then(results => {
    console.log('📊 All API tests completed!');
    console.log(JSON.stringify(results, null, 2));
});
```

## 🔄 Custom Workflows

### Example 6: Batch Processing Workflow

```javascript
// batch-processor.js
const StudentDataGenerator = require('./test-data/data-generator');
const CertificateGenerator = require('./certificate-generator/generate-certificates');
const fs = require('fs-extra');
const path = require('path');

class BatchProcessor {
    constructor() {
        this.generator = new StudentDataGenerator();
        this.certGen = new CertificateGenerator();
    }

    async processBatch(studentIds, outputDir) {
        await this.certGen.initialize();
        
        try {
            // Create batch output directory
            await fs.ensureDir(outputDir);
            
            const results = [];
            
            for (const studentId of studentIds) {
                console.log(`Processing student ${studentId}...`);
                
                const student = this.generator.getStudentById(studentId);
                if (!student) {
                    results.push({ studentId, success: false, error: 'Student not found' });
                    continue;
                }

                try {
                    // Generate all certificates
                    const studentDir = path.join(outputDir, `Student_${studentId}_${student.personalInfo.name.replace(/\s+/g, '_')}`);
                    await fs.ensureDir(studentDir);
                    
                    // Temporarily change output directory
                    const originalOutputDir = this.certGen.outputDir;
                    this.certGen.outputDir = studentDir;
                    
                    await this.certGen.generateAllCertificatesForStudent(studentId);
                    
                    // Restore original output directory
                    this.certGen.outputDir = originalOutputDir;
                    
                    // Generate metadata
                    const metadata = this.generateStudentMetadata(studentId);
                    await fs.writeJSON(path.join(studentDir, 'metadata.json'), metadata, { spaces: 2 });
                    
                    results.push({ 
                        studentId, 
                        success: true, 
                        name: student.personalInfo.name,
                        outputDir: studentDir 
                    });
                    
                } catch (error) {
                    results.push({ 
                        studentId, 
                        success: false, 
                        error: error.message 
                    });
                }
            }
            
            // Generate batch summary
            await this.generateBatchSummary(results, outputDir);
            
            return results;
            
        } finally {
            await this.certGen.cleanup();
        }
    }

    generateStudentMetadata(studentId) {
        const student = this.generator.getStudentById(studentId);
        const nitData = this.generator.formatNITPatnaData(studentId);
        const collegeData = this.generator.formatAnitaCollegeData(studentId);
        const boardData = this.generator.formatJharkhandBoardData(studentId);
        const bankData = this.generator.formatBankAccountData(studentId);
        const aadhaarData = this.generator.formatAadhaarData(studentId);

        return {
            studentInfo: {
                id: studentId,
                name: student.personalInfo.name,
                gender: student.gender,
                dateOfBirth: student.personalInfo.dateOfBirth,
                mobileNumber: student.personalInfo.mobileNumber,
                email: student.personalInfo.email
            },
            academicInfo: {
                percentage: ((boardData.aggregate / 250) * 100).toFixed(1),
                aggregate: boardData.aggregate,
                totalMarks: 250,
                result: boardData.result
            },
            financialInfo: {
                nitFees: nitData.fees.finalFee,
                collegeFees: collegeData.fees.totalFee,
                totalEducationalFees: nitData.fees.finalFee + collegeData.fees.totalFee
            },
            documents: {
                aadhaarNumber: aadhaarData.aadhaarNumber,
                bankAccountNumber: bankData.accountNo,
                ifscCode: bankData.ifscCode
            },
            generatedAt: new Date().toISOString(),
            certificates: [
                'NIT_Patna_Receipt.png',
                'Anita_College_Bonafide.png',
                'Jharkhand_Board_Marksheet.png',
                'Bank_Account_Details.png',
                'Aadhaar_Profile.png'
            ]
        };
    }

    async generateBatchSummary(results, outputDir) {
        const summary = {
            batchInfo: {
                totalStudents: results.length,
                successfulGenerations: results.filter(r => r.success).length,
                failedGenerations: results.filter(r => !r.success).length,
                generatedAt: new Date().toISOString()
            },
            students: results,
            statistics: {
                genderDistribution: this.calculateGenderDistribution(results),
                performanceDistribution: this.calculatePerformanceDistribution(results)
            }
        };

        await fs.writeJSON(path.join(outputDir, 'batch-summary.json'), summary, { spaces: 2 });
        
        // Generate HTML report
        const htmlReport = this.generateHTMLReport(summary);
        await fs.writeFile(path.join(outputDir, 'batch-report.html'), htmlReport);
    }

    calculateGenderDistribution(results) {
        const successful = results.filter(r => r.success);
        const male = successful.filter(r => {
            const student = this.generator.getStudentById(r.studentId);
            return student && student.gender === 'male';
        }).length;
        
        return {
            male,
            female: successful.length - male
        };
    }

    calculatePerformanceDistribution(results) {
        const successful = results.filter(r => r.success);
        const distribution = { high: 0, medium: 0, low: 0 };
        
        successful.forEach(result => {
            const boardData = this.generator.formatJharkhandBoardData(result.studentId);
            const percentage = (boardData.aggregate / 250) * 100;
            
            if (percentage >= 80) distribution.high++;
            else if (percentage >= 60) distribution.medium++;
            else distribution.low++;
        });
        
        return distribution;
    }

    generateHTMLReport(summary) {
        return `
<!DOCTYPE html>
<html>
<head>
    <title>Batch Processing Report</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { background: #f0f8ff; padding: 20px; border-radius: 8px; }
        .stats { display: flex; gap: 20px; margin: 20px 0; }
        .stat-card { background: #fff; border: 1px solid #ddd; padding: 15px; border-radius: 8px; flex: 1; }
        .success { color: #28a745; }
        .error { color: #dc3545; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background: #f8f9fa; }
    </style>
</head>
<body>
    <div class="header">
        <h1>📊 Batch Processing Report</h1>
        <p>Generated on: ${summary.batchInfo.generatedAt}</p>
    </div>
    
    <div class="stats">
        <div class="stat-card">
            <h3>Total Students</h3>
            <h2>${summary.batchInfo.totalStudents}</h2>
        </div>
        <div class="stat-card">
            <h3>Successful</h3>
            <h2 class="success">${summary.batchInfo.successfulGenerations}</h2>
        </div>
        <div class="stat-card">
            <h3>Failed</h3>
            <h2 class="error">${summary.batchInfo.failedGenerations}</h2>
        </div>
    </div>
    
    <h2>📋 Student Results</h2>
    <table>
        <thead>
            <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Status</th>
                <th>Output Directory</th>
            </tr>
        </thead>
        <tbody>
            ${summary.students.map(student => `
                <tr>
                    <td>${student.studentId}</td>
                    <td>${student.name || 'N/A'}</td>
                    <td class="${student.success ? 'success' : 'error'}">
                        ${student.success ? '✅ Success' : '❌ Failed'}
                    </td>
                    <td>${student.outputDir || student.error || 'N/A'}</td>
                </tr>
            `).join('')}
        </tbody>
    </table>
</body>
</html>
        `;
    }
}

// Usage
async function runBatchProcessing() {
    const processor = new BatchProcessor();
    
    // Process specific students
    const studentIds = [1, 2, 3, 4]; // First 4 students
    const outputDir = './batch-output';
    
    console.log('🚀 Starting batch processing...');
    const results = await processor.processBatch(studentIds, outputDir);
    
    console.log('✅ Batch processing completed!');
    console.log(`📁 Results saved to: ${outputDir}`);
    
    return results;
}

// Run if called directly
if (require.main === module) {
    runBatchProcessing().catch(console.error);
}

module.exports = BatchProcessor;
```

## ⚡ Performance Testing

### Example 7: Load Testing

```javascript
// load-tester.js
const StudentDataGenerator = require('./test-data/data-generator');

class LoadTester {
    constructor() {
        this.generator = new StudentDataGenerator();
    }

    async simulateHighLoad(concurrentUsers = 10, requestsPerUser = 100) {
        console.log(`🚀 Starting load test: ${concurrentUsers} users, ${requestsPerUser} requests each`);
        
        const startTime = Date.now();
        const promises = [];
        
        for (let user = 0; user < concurrentUsers; user++) {
            promises.push(this.simulateUserSession(user, requestsPerUser));
        }
        
        const results = await Promise.all(promises);
        const endTime = Date.now();
        
        const summary = this.analyzePerfResults(results, endTime - startTime);
        console.log('📊 Load test completed!');
        console.log(summary);
        
        return summary;
    }

    async simulateUserSession(userId, requestCount) {
        const students = this.generator.getAllStudents();
        const sessionResults = [];
        
        for (let i = 0; i < requestCount; i++) {
            const startTime = Date.now();
            
            try {
                // Simulate random operations
                const operation = this.getRandomOperation();
                const studentId = Math.floor(Math.random() * students.length) + 1;
                
                let result;
                switch (operation) {
                    case 'getStudent':
                        result = this.generator.getStudentById(studentId);
                        break;
                    case 'getNITData':
                        result = this.generator.formatNITPatnaData(studentId);
                        break;
                    case 'getBoardData':
                        result = this.generator.formatJharkhandBoardData(studentId);
                        break;
                    case 'getAadhaarData':
                        result = this.generator.formatAadhaarData(studentId);
                        break;
                    default:
                        result = this.generator.getAllStudents();
                }
                
                const responseTime = Date.now() - startTime;
                sessionResults.push({
                    userId,
                    requestId: i,
                    operation,
                    studentId,
                    responseTime,
                    success: true
                });
                
            } catch (error) {
                const responseTime = Date.now() - startTime;
                sessionResults.push({
                    userId,
                    requestId: i,
                    operation: 'unknown',
                    studentId: null,
                    responseTime,
                    success: false,
                    error: error.message
                });
            }
        }
        
        return sessionResults;
    }

    getRandomOperation() {
        const operations = ['getStudent', 'getNITData', 'getBoardData', 'getAadhaarData', 'getAllStudents'];
        return operations[Math.floor(Math.random() * operations.length)];
    }

    analyzePerfResults(allResults, totalTime) {
        const flatResults = allResults.flat();
        const successfulRequests = flatResults.filter(r => r.success);
        const failedRequests = flatResults.filter(r => !r.success);
        
        const responseTimes = successfulRequests.map(r => r.responseTime);
        responseTimes.sort((a, b) => a - b);
        
        return {
            totalRequests: flatResults.length,
            successfulRequests: successfulRequests.length,
            failedRequests: failedRequests.length,
            successRate: ((successfulRequests.length / flatResults.length) * 100).toFixed(2) + '%',
            totalTime: totalTime + 'ms',
            requestsPerSecond: (flatResults.length / (totalTime / 1000)).toFixed(2),
            responseTimeStats: {
                min: Math.min(...responseTimes) + 'ms',
                max: Math.max(...responseTimes) + 'ms',
                avg: (responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length).toFixed(2) + 'ms',
                p50: responseTimes[Math.floor(responseTimes.length * 0.5)] + 'ms',
                p95: responseTimes[Math.floor(responseTimes.length * 0.95)] + 'ms',
                p99: responseTimes[Math.floor(responseTimes.length * 0.99)] + 'ms'
            }
        };
    }
}

// Usage
const loadTester = new LoadTester();
loadTester.simulateHighLoad(5, 50).then(results => {
    console.log('Load test results:', JSON.stringify(results, null, 2));
});
```

---

These examples demonstrate how to integrate the Student Certificate Generator into various testing workflows. Each example can be adapted to your specific use case and testing requirements.

**Next Steps:**
1. Choose the examples most relevant to your testing needs
2. Adapt the code to your specific application
3. Integrate with your existing testing framework
4. Set up automated testing pipelines