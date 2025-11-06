

// Procedure that calculates dot product using reference parameter
function dotProductProcedure(v1, v2, resultObj) {
    resultObj.ps = 0; // Using object property as reference
    for (let i = 0; i < v1.length; i++) {
        resultObj.ps += v1[i] * v2[i];
    }
}

// Algorithm to check orthogonal vectors using procedure
function checkOrthogonalVectorsProcedure(vectorsPairs) {
    const results = [];
    const resultObj = { ps: 0 }; // Object to simulate pass by reference
    
    for (let i = 0; i < vectorsPairs.length; i++) {
        const [v1, v2] = vectorsPairs[i];
        dotProductProcedure(v1, v2, resultObj);
        const isOrthogonal = (resultObj.ps === 0);
        results.push({
            pairNumber: i + 1,
            dotProduct: resultObj.ps,
            isOrthogonal: isOrthogonal
        });
    }
    
    return results;
}


//  Solution with Function


// Function that returns the dot product
function dotProductFunction(v1, v2) {
    let result = 0;
    for (let i = 0; i < v1.length; i++) {
        result += v1[i] * v2[i];
    }
    return result;
}

// Algorithm to check orthogonal vectors using function
function checkOrthogonalVectorsFunction(vectorsPairs) {
    const results = [];
    
    for (let i = 0; i < vectorsPairs.length; i++) {
        const [v1, v2] = vectorsPairs[i];
        const dotProd = dotProductFunction(v1, v2);
        const isOrthogonal = (dotProd === 0);
        results.push({
            pairNumber: i + 1,
            dotProduct: dotProd,
            isOrthogonal: isOrthogonal
        });
    }
    
    return results;
}



// Complete Implementation with Different Parameter Types

javascript
// Demonstrating different parameter passing approaches
function dotProductWithDifferentParams(v1, v2, options = {}) {
    const { resultType = "return", referenceObj = null } = options;
    
    if (resultType === "return") {
        // Pass by value, return result
        let dotProd = 0;
        for (let i = 0; i < v1.length; i++) {
            dotProd += v1[i] * v2[i];
        }
        return dotProd;
    } 
    else if (resultType === "reference" && referenceObj) {
        // Pass by reference (using object)
        referenceObj.ps = 0;
        for (let i = 0; i < v1.length; i++) {
            referenceObj.ps += v1[i] * v2[i];
        }
        return referenceObj.ps;
    }
    else if (resultType === "callback") {
        // Using callback function
        let dotProd = 0;
        for (let i = 0; i < v1.length; i++) {
            dotProd += v1[i] * v2[i];
        }
        return (callback) => callback(dotProd);
    }
}

// Test all implementations
function testAllSolutions() {
    console.log("=== PROBLEM 1: Sum of Distinct Elements ===");
    const set1 = [3, 1, 7, 9];
    const set2 = [2, 4, 1, 9, 3];
    console.log(`Set 1: [${set1}]`);
    console.log(`Set 2: [${set2}]`);
    console.log(`Distinct sum: ${sumDistinctElements(set1, set2)}`);
    console.log();

    console.log("=== PROBLEM 2: Dot Product and Orthogonal Vectors ===");
    
    // Test vectors
    const vectorsPairs = [
        [[1, 2, 3], [4, 5, 6]],      // Not orthogonal (dot = 32)
        [[1, 0, -1], [1, 2, 1]],     // Not orthogonal (dot = 0) - Wait, actually orthogonal!
        [[1, -1], [1, 1]],           // Orthogonal (1*1 + -1*1 = 0)
        [[2, 3], [-3, 2]],           // Orthogonal (2*-3 + 3*2 = 0)
        [[0, 0], [1, 1]]             // Orthogonal (0*1 + 0*1 = 0)
    ];

    console.log("\n1. Using Procedure (Reference Parameter):");
    const procResults = checkOrthogonalVectorsProcedure(vectorsPairs);
    procResults.forEach(result => {
        const status = result.isOrthogonal ? "Orthogonal" : "Not Orthogonal";
        console.log(`   Pair ${result.pairNumber}: Dot Product = ${result.dotProduct}, ${status}`);
    });

    console.log("\n2. Using Function (Return Value):");
    const funcResults = checkOrthogonalVectorsFunction(vectorsPairs);
    funcResults.forEach(result => {
        const status = result.isOrthogonal ? "Orthogonal" : "Not Orthogonal";
        console.log(`   Pair ${result.pairNumber}: Dot Product = ${result.dotProduct}, ${status}`);
    });

    console.log("\n3. Different Parameter Types Demonstration:");
    const v1 = [1, 2, 3];
    const v2 = [4, 5, 6];
    
    // Return value approach
    const returnVal = dotProductWithDifferentParams(v1, v2, { resultType: "return" });
    console.log(`   Return value: ${returnVal}`);
    
    // Reference approach
    const refObj = { ps: 0 };
    dotProductWithDifferentParams(v1, v2, { resultType: "reference", referenceObj: refObj });
    console.log(`   Reference: ${refObj.ps}`);
    
    // Callback approach
    const callbackResult = dotProductWithDifferentParams(v1, v2, { resultType: "callback" });
    callbackResult((dotProd) => {
        console.log(`   Callback: ${dotProd}`);
    });
}

// Run the tests
testAllSolutions();