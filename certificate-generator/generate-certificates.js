const puppeteer = require('puppeteer');
const fs = require('fs-extra');
const path = require('path');

// Import the student data generator
const StudentDataGenerator = require('../test-data/data-generator');

class CertificateGenerator {
    constructor() {
        this.generator = new StudentDataGenerator();
        this.outputDir = path.join(__dirname, 'generated-certificates');
        this.templatesDir = path.join(__dirname, 'templates');
    }

    async initialize() {
        // Ensure output directory exists
        await fs.ensureDir(this.outputDir);
        
        // Launch browser
        this.browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
    }

    async cleanup() {
        if (this.browser) {
            await this.browser.close();
        }
    }

    // Replace template placeholders with actual data
    replaceTemplate(template, data) {
        let result = template;
        
        // Handle nested object properties
        const flattenObject = (obj, prefix = '') => {
            let flattened = {};
            for (let key in obj) {
                if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
                    Object.assign(flattened, flattenObject(obj[key], prefix + key + '.'));
                } else {
                    flattened[prefix + key] = obj[key];
                }
            }
            return flattened;
        };

        const flatData = flattenObject(data);
        
        // Replace all placeholders
        for (let key in flatData) {
            const placeholder = new RegExp(`{{${key}}}`, 'g');
            result = result.replace(placeholder, flatData[key] || '');
        }

        // Handle array iterations (for subjects in mark sheet)
        if (data.subjects) {
            let subjectsHtml = '';
            data.subjects.forEach((subject, index) => {
                subjectsHtml += `
                    <tr>
                        <td>${index + 1}</td>
                        <td class="subject-name">${subject.name}</td>
                        <td>${subject.fullMarks}</td>
                        <td>${subject.marksObtained}</td>
                        <td></td>
                    </tr>
                `;
            });
            result = result.replace('{{#each subjects}}', '').replace('{{/each}}', '');
            result = result.replace('{{@index}}', '').replace(/{{name}}/g, '').replace(/{{fullMarks}}/g, '').replace(/{{marksObtained}}/g, '');
            
            // Find the subjects table and replace with actual data
            const subjectTableRegex = /<tbody>([\s\S]*?)<\/tbody>/;
            const match = result.match(subjectTableRegex);
            if (match) {
                const aggregateRow = `
                    <tr style="font-weight: bold;">
                        <td></td>
                        <td class="subject-name">AGGREGATE</td>
                        <td></td>
                        <td>${data.aggregate}</td>
                        <td>${data.result}</td>
                    </tr>
                `;
                result = result.replace(match[0], `<tbody>${subjectsHtml}${aggregateRow}</tbody>`);
            }
        }

        return result;
    }

    async generateCertificate(templateName, data, outputFileName) {
        try {
            // Read template
            const templatePath = path.join(this.templatesDir, `${templateName}.html`);
            const template = await fs.readFile(templatePath, 'utf8');
            
            // Replace placeholders with data
            const html = this.replaceTemplate(template, data);
            
            // Create new page
            const page = await this.browser.newPage();
            
            // Set content and generate PDF/Image
            await page.setContent(html, { waitUntil: 'networkidle0' });
            
            // Generate as PNG image
            const outputPath = path.join(this.outputDir, `${outputFileName}.png`);
            await page.screenshot({
                path: outputPath,
                fullPage: true,
                type: 'png'
            });
            
            await page.close();
            
            console.log(`Generated: ${outputFileName}.png`);
            return outputPath;
        } catch (error) {
            console.error(`Error generating ${outputFileName}:`, error);
            throw error;
        }
    }

    async generateNITPatnaCertificate(studentId) {
        const student = this.generator.getStudentById(studentId);
        const nitData = this.generator.formatNITPatnaData(studentId);
        
        const data = {
            timestamp: '5/19/25, 5:06 PM',
            academicSession: '2024-2025',
            ...nitData,
            ...nitData.fees
        };
        
        const fileName = `${studentId}_${student.personalInfo.name.replace(/\s+/g, '_')}_NIT_Patna_Receipt`;
        return await this.generateCertificate('nit-patna-template', data, fileName);
    }

    async generateAnitaCollegeCertificate(studentId) {
        const student = this.generator.getStudentById(studentId);
        const collegeData = this.generator.formatAnitaCollegeData(studentId);
        
        const data = {
            ...collegeData,
            ...collegeData.fees,
            ...collegeData.bankDetails
        };
        
        const fileName = `${studentId}_${student.personalInfo.name.replace(/\s+/g, '_')}_Anita_College_Bonafide`;
        return await this.generateCertificate('anita-college-template', data, fileName);
    }

    async generateJharkhandBoardCertificate(studentId) {
        const student = this.generator.getStudentById(studentId);
        const boardData = this.generator.formatJharkhandBoardData(studentId);
        
        const data = {
            slNo: '038352',
            ...boardData
        };
        
        const fileName = `${studentId}_${student.personalInfo.name.replace(/\s+/g, '_')}_Jharkhand_Board_Marksheet`;
        return await this.generateCertificate('jharkhand-board-template', data, fileName);
    }

    async generateBankAccountCertificate(studentId) {
        const student = this.generator.getStudentById(studentId);
        const bankData = this.generator.formatBankAccountData(studentId);
        
        const data = {
            cif: '3061272241',
            panNo: 'JSPPS7071P',
            ppoNumber: 'KUMAR',
            email: student.personalInfo.email,
            ...bankData
        };
        
        const fileName = `${studentId}_${student.personalInfo.name.replace(/\s+/g, '_')}_Bank_Account_Details`;
        return await this.generateCertificate('bank-account-template', data, fileName);
    }

    async generateAadhaarCertificate(studentId) {
        const student = this.generator.getStudentById(studentId);
        const aadhaarData = this.generator.formatAadhaarData(studentId);
        
        const data = {
            ...aadhaarData,
            gender: aadhaarData.gender.charAt(0).toUpperCase() + aadhaarData.gender.slice(1)
        };
        
        const fileName = `${studentId}_${student.personalInfo.name.replace(/\s+/g, '_')}_Aadhaar_Profile`;
        return await this.generateCertificate('aadhaar-template', data, fileName);
    }

    async generateAllCertificatesForStudent(studentId) {
        const student = this.generator.getStudentById(studentId);
        if (!student) {
            console.error(`Student with ID ${studentId} not found`);
            return;
        }

        console.log(`\nGenerating certificates for: ${student.personalInfo.name} (ID: ${studentId})`);
        
        // Create student-specific folder
        const studentDir = path.join(this.outputDir, `Student_${studentId}_${student.personalInfo.name.replace(/\s+/g, '_')}`);
        await fs.ensureDir(studentDir);
        
        // Temporarily change output directory for this student
        const originalOutputDir = this.outputDir;
        this.outputDir = studentDir;
        
        try {
            await this.generateNITPatnaCertificate(studentId);
            await this.generateAnitaCollegeCertificate(studentId);
            await this.generateJharkhandBoardCertificate(studentId);
            await this.generateBankAccountCertificate(studentId);
            await this.generateAadhaarCertificate(studentId);
            
            console.log(`✅ All certificates generated for ${student.personalInfo.name}`);
        } catch (error) {
            console.error(`❌ Error generating certificates for ${student.personalInfo.name}:`, error);
        } finally {
            // Restore original output directory
            this.outputDir = originalOutputDir;
        }
    }

    async generateAllCertificates() {
        console.log('🚀 Starting certificate generation for all students...\n');
        
        const allStudents = this.generator.getAllStudents();
        
        for (const student of allStudents) {
            await this.generateAllCertificatesForStudent(student.id);
        }
        
        console.log('\n🎉 Certificate generation completed for all students!');
        console.log(`📁 Check the generated certificates in: ${this.outputDir}`);
    }
}

// Main execution
async function main() {
    const certificateGen = new CertificateGenerator();
    
    try {
        await certificateGen.initialize();
        await certificateGen.generateAllCertificates();
    } catch (error) {
        console.error('Error in certificate generation:', error);
    } finally {
        await certificateGen.cleanup();
    }
}

// Run if this file is executed directly
if (require.main === module) {
    main();
}

module.exports = CertificateGenerator;