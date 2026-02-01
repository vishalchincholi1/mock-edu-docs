#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Student Certificate Generator...\n');

// Check Node.js version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 18) {
    console.error('❌ Node.js 18 or higher is required. Current version:', nodeVersion);
    console.log('📥 Please update Node.js: https://nodejs.org/');
    process.exit(1);
}

console.log('✅ Node.js version check passed:', nodeVersion);

// Install dependencies
console.log('\n📦 Installing dependencies...');
try {
    execSync('cd certificate-generator && npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed successfully');
} catch (error) {
    console.error('❌ Failed to install dependencies:', error.message);
    process.exit(1);
}

// Create output directories
console.log('\n📁 Creating output directories...');
const outputDir = path.join(__dirname, 'certificate-generator', 'generated-certificates');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
    console.log('✅ Created generated-certificates directory');
} else {
    console.log('✅ Output directory already exists');
}

// Test data loading
console.log('\n🧪 Testing data loading...');
try {
    execSync('node test-data/data-generator.js', { stdio: 'inherit' });
    console.log('✅ Test data loaded successfully');
} catch (error) {
    console.error('❌ Failed to load test data:', error.message);
    process.exit(1);
}

// Generate sample certificates (optional)
console.log('\n🎨 Would you like to generate sample certificates now? (y/N)');
process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.on('data', (key) => {
    const input = key.toString().toLowerCase();
    
    if (input === 'y' || input === 'yes\n') {
        console.log('\n🎯 Generating sample certificates...');
        try {
            execSync('cd certificate-generator && node generate-certificates.js', { stdio: 'inherit' });
            console.log('\n✅ Sample certificates generated successfully!');
            console.log('📁 Check the generated-certificates folder');
        } catch (error) {
            console.error('❌ Failed to generate certificates:', error.message);
        }
    } else {
        console.log('\n⏭️  Skipping certificate generation');
        console.log('💡 You can generate them later with: npm run generate');
    }
    
    console.log('\n🎉 Setup completed successfully!');
    console.log('\n📚 Next steps:');
    console.log('   • npm run generate    - Generate all certificates');
    console.log('   • npm run view        - View generated certificates');
    console.log('   • npm run test-data   - View student data summary');
    console.log('   • npm run examples    - See usage examples');
    console.log('\n📖 Documentation: ./docs/USAGE.md');
    console.log('🐛 Issues: https://github.com/your-username/student-certificate-generator/issues');
    
    process.exit(0);
});

console.log('Press any other key to skip...');