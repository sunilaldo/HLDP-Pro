const fs = require('fs');

const DATA_NOT_AVAILABLE = "Data not available";

// Update foodData.js
let foodDataStr = fs.readFileSync('c:/Users/aldos/Downloads/HLDP-Pro/frontend/src/data/foodData.js', 'utf8');

// Match each object in the array
foodDataStr = foodDataStr.replace(/\{[\s\S]*?\}/g, (match) => {
    // If it looks like a product object (has id, name, price)
    if (match.includes('id:') && match.includes('name:') && match.includes('price:')) {
        let nutrition = {
            calories: DATA_NOT_AVAILABLE,
            protein: DATA_NOT_AVAILABLE,
            carbs: DATA_NOT_AVAILABLE,
            fat: DATA_NOT_AVAILABLE
        };

        // Extract existing nutritionalInfo if any
        const niMatch = match.match(/nutritionalInfo:\s*({[\s\S]*?})/);
        if (niMatch) {
            try {
                // Crude parsing since it's JS, not JSON
                const niStr = niMatch[1];
                const calories = (niStr.match(/Calories:\s*"([^"]+)"/i) || [])[1];
                const protein = (niStr.match(/Protein:\s*"([^"]+)"/i) || [])[1];
                const carbs = (niStr.match(/Carbs:\s*"([^"]+)"/i) || [])[1];
                const fat = (niStr.match(/Fat:\s*"([^"]+)"/i) || [])[1];

                if (calories) nutrition.calories = calories;
                if (protein) nutrition.protein = protein;
                if (carbs) nutrition.carbs = carbs;
                if (fat) nutrition.fat = fat;
            } catch (e) {}
        }

        // Remove nutritionalInfo field and inject nutrition
        // Also ensure no double nutrition if it already exists
        let cleanMatch = match.replace(/nutritionalInfo:\s*{[\s\S]*?},?\s*/, '').replace(/nutrition:\s*{[\s\S]*?},?\s*/, '');
        
        // Inject at the end before closing brace
        return cleanMatch.replace(/}\s*$/, `, nutrition: ${JSON.stringify(nutrition, null, 4)} }`);
    }
    return match;
});

fs.writeFileSync('c:/Users/aldos/Downloads/HLDP-Pro/frontend/src/data/foodData.js', foodDataStr);


// Update groceryData.js
let groceryDataStr = fs.readFileSync('c:/Users/aldos/Downloads/HLDP-Pro/frontend/src/data/groceryData.js', 'utf8');

groceryDataStr = groceryDataStr.replace(/\{[\s\S]*?\}/g, (match) => {
    if (match.includes('id:') && match.includes('name:') && match.includes('price:')) {
        const categoryMatch = match.match(/category:\s*"([^"]+)"/);
        const category = categoryMatch ? categoryMatch[1] : "";
        const isFresh = ["Fresh Vegetables", "Fresh Fruits"].includes(category);

        let nutrition = isFresh ? {
            calories: DATA_NOT_AVAILABLE,
            vitaminC: DATA_NOT_AVAILABLE,
            fiber: DATA_NOT_AVAILABLE,
            potassium: DATA_NOT_AVAILABLE
        } : {
            calories: DATA_NOT_AVAILABLE,
            protein: DATA_NOT_AVAILABLE,
            carbs: DATA_NOT_AVAILABLE,
            fat: DATA_NOT_AVAILABLE
        };

        // Extract existing nutritionalInfo if any
        const niMatch = match.match(/nutritionalInfo:\s*({[\s\S]*?})/);
        if (niMatch) {
            try {
                const niStr = niMatch[1];
                const calories = (niStr.match(/Calories:\s*"([^"]+)"/i) || [])[1];
                if (calories) nutrition.calories = calories;

                if (isFresh) {
                    const vitaminC = (niStr.match(/Vitamin C:\s*"([^"]+)"/i) || [])[1];
                    const fiber = (niStr.match(/Fiber:\s*"([^"]+)"/i) || [])[1];
                    const potassium = (niStr.match(/Potassium:\s*"([^"]+)"/i) || [])[1];
                    if (vitaminC) nutrition.vitaminC = vitaminC;
                    if (fiber) nutrition.fiber = fiber;
                    if (potassium) nutrition.potassium = potassium;
                } else {
                    const protein = (niStr.match(/Protein:\s*"([^"]+)"/i) || [])[1];
                    const carbs = (niStr.match(/Carbs:\s*"([^"]+)"/i) || [])[1];
                    const fat = (niStr.match(/Fat:\s*"([^"]+)"/i) || [])[1];
                    if (protein) nutrition.protein = protein;
                    if (carbs) nutrition.carbs = carbs;
                    if (fat) nutrition.fat = fat;
                }
            } catch (e) {}
        }

        let cleanMatch = match.replace(/nutritionalInfo:\s*{[\s\S]*?},?\s*/, '').replace(/nutrition:\s*{[\s\S]*?},?\s*/, '');
        return cleanMatch.replace(/}\s*$/, `, nutrition: ${JSON.stringify(nutrition, null, 4)} }`);
    }
    return match;
});

fs.writeFileSync('c:/Users/aldos/Downloads/HLDP-Pro/frontend/src/data/groceryData.js', groceryDataStr);

console.log("Updated nutritional data.");
