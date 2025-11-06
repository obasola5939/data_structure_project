function sumDistinctElements(set1, set2) {
    let sum = 0;
    
    // Check elements in set1 that are not in set2
    for (let i = 0; i < set1.length; i++) {
        let isPresent = false;
        for (let j = 0; j < set2.length; j++) {
            if (set1[i] === set2[j]) {
                isPresent = true;
                break;
            }
        }
        if (!isPresent) {
            sum += set1[i];
        }
    }
    
    // Check elements in set2 that are not in set1
    for (let i = 0; i < set2.length; i++) {
        let isPresent = false;
        for (let j = 0; j < set1.length; j++) {
            if (set2[i] === set1[j]) {
                isPresent = true;
                break;
            }
        }
        if (!isPresent) {
            sum += set2[i];
        }
    }
    
    return sum;
}

// Example usage
const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];
const result = sumDistinctElements(set1, set2);
console.log(`Sum of distinct elements: ${result}`); // Output: 13