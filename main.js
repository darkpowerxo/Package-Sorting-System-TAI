function sort(width, height, length, mass) {
    // Input validation
    if (width < 0 || height < 0 || length < 0 || mass < 0) {
        throw new Error('Dimensions and mass must be non-negative');
    }
    
    if (!isFinite(width) || !isFinite(height) || !isFinite(length) || !isFinite(mass)) {
        throw new Error('All parameters must be finite numbers');
    }
    
    // Calculate volume
    const volume = width * height * length;
    
    // Determine if package is bulky
    const isBulky = volume >= 1000000 || width >= 150 || height >= 150 || length >= 150;
    
    // Determine if package is heavy
    const isHeavy = mass >= 20;
    
    // Apply dispatch rules
    if (isBulky && isHeavy) {
        return 'REJECTED';
    } else if (isBulky || isHeavy) {
        return 'SPECIAL';
    } else {
        return 'STANDARD';
    }
}

// Test Suite
function runTests() {
    console.log('Running Package Sorting System Tests...\n');
    
    const testCases = [
        // STANDARD packages
        { input: [10, 10, 10, 5], expected: 'STANDARD', description: 'Small package, light weight' },
        { input: [50, 50, 50, 10], expected: 'STANDARD', description: 'Medium package, medium weight' },
        { input: [99, 99, 99, 19.9], expected: 'STANDARD', description: 'Just under all thresholds' },
        
        // SPECIAL packages (bulky only)
        { input: [150, 10, 10, 5], expected: 'SPECIAL', description: 'Width exactly 150cm' },
        { input: [10, 150, 10, 5], expected: 'SPECIAL', description: 'Height exactly 150cm' },
        { input: [10, 10, 150, 5], expected: 'SPECIAL', description: 'Length exactly 150cm' },
        { input: [200, 10, 10, 5], expected: 'SPECIAL', description: 'One dimension over 150cm' },
        { input: [100, 100, 100, 5], expected: 'SPECIAL', description: 'Volume exactly 1,000,000 cm³' },
        { input: [101, 100, 100, 5], expected: 'SPECIAL', description: 'Volume over 1,000,000 cm³' },
        
        // SPECIAL packages (heavy only)
        { input: [10, 10, 10, 20], expected: 'SPECIAL', description: 'Mass exactly 20kg' },
        { input: [10, 10, 10, 25], expected: 'SPECIAL', description: 'Mass over 20kg' },
        { input: [149, 149, 149, 50], expected: 'SPECIAL', description: 'Heavy but not bulky' },
        
        // REJECTED packages (both bulky and heavy)
        { input: [150, 10, 10, 20], expected: 'REJECTED', description: 'Both bulky (dimension) and heavy' },
        { input: [100, 100, 100, 20], expected: 'REJECTED', description: 'Both bulky (volume) and heavy' },
        { input: [200, 50, 30, 25], expected: 'REJECTED', description: 'Large dimension and heavy' },
        
        // Edge cases
        { input: [0, 0, 0, 0], expected: 'STANDARD', description: 'Zero dimensions and mass' },
        { input: [1, 1, 1000000, 1], expected: 'SPECIAL', description: 'Volume exactly 1M via length' },
        { input: [0.1, 0.1, 0.1, 0.1], expected: 'STANDARD', description: 'Decimal inputs' }
    ];
    
    let passed = 0;
    let failed = 0;
    
    testCases.forEach((test, index) => {
        try {
            const result = sort(...test.input);
            if (result === test.expected) {
                console.log(`✅ Test ${index + 1}: PASSED - ${test.description}`);
                console.log(`   Input: [${test.input.join(', ')}] → ${result}\n`);
                passed++;
            } else {
                console.log(`❌ Test ${index + 1}: FAILED - ${test.description}`);
                console.log(`   Input: [${test.input.join(', ')}]`);
                console.log(`   Expected: ${test.expected}, Got: ${result}\n`);
                failed++;
            }
        } catch (error) {
            console.log(`❌ Test ${index + 1}: ERROR - ${test.description}`);
            console.log(`   Input: [${test.input.join(', ')}]`);
            console.log(`   Error: ${error.message}\n`);
            failed++;
        }
    });
    
    // Test error handling
    console.log('Testing error handling...');
    
    const errorTests = [
        { input: [-1, 10, 10, 5], description: 'Negative width' },
        { input: [10, -1, 10, 5], description: 'Negative height' },
        { input: [10, 10, -1, 5], description: 'Negative length' },
        { input: [10, 10, 10, -1], description: 'Negative mass' },
        { input: [Infinity, 10, 10, 5], description: 'Infinite dimension' },
        { input: [10, 10, 10, NaN], description: 'NaN mass' }
    ];
    
    errorTests.forEach((test, index) => {
        try {
            sort(...test.input);
            console.log(`❌ Error Test ${index + 1}: FAILED - ${test.description} (should have thrown error)`);
            failed++;
        } catch (error) {
            console.log(`✅ Error Test ${index + 1}: PASSED - ${test.description} correctly threw error`);
            passed++;
        }
    });
    
    console.log(`\n=== Test Results ===`);
    console.log(`Total Tests: ${passed + failed}`);
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);
    console.log(`Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%`);
    
    return failed === 0;
}

// Demo function to show the sorting logic
function demo() {
    console.log('\n=== Package Sorting Demo ===');
    
    const examples = [
        [50, 50, 50, 10],      // Standard
        [200, 10, 10, 15],     // Special (bulky)
        [80, 80, 80, 25],      // Special (heavy)
        [150, 150, 150, 30]    // Rejected (both)
    ];
    
    examples.forEach(([w, h, l, m], index) => {
        const result = sort(w, h, l, m);
        const volume = w * h * l;
        const isBulky = volume >= 1000000 || w >= 150 || h >= 150 || l >= 150;
        const isHeavy = m >= 20;
        
        console.log(`Package ${index + 1}: ${w}×${h}×${l} cm, ${m} kg`);
        console.log(`  Volume: ${volume.toLocaleString()} cm³`);
        console.log(`  Bulky: ${isBulky}, Heavy: ${isHeavy}`);
        console.log(`  → Destination: ${result}\n`);
    });
}

// Export for use in other modules (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sort };
}

// Run tests and demo when script is executed
if (typeof window === 'undefined') {
    // Node.js environment
    runTests();
    demo();
} else {
    // Browser environment - attach to window for manual testing
    window.sort = sort;
    window.runTests = runTests;
    window.demo = demo;
    
    // Auto-run tests
    runTests();
    demo();
}