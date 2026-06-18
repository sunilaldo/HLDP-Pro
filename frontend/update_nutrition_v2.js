const fs = require('fs');

const DATA_NOT_AVAILABLE = "Data not available";

function updateDataFile(filePath, isGrocery = false) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Split by comma followed by newline and potential indentation to isolate items better
    // Or just use a more robust regex for the object structure
    // Since we know the items start with { id: ... } we can use that.
    
    const items = content.match(/\{[\s\S]*?\}/g);
    if (!items) return;

    let newContent = content;

    for (let item of items) {
        if (!item.includes('id:')) continue;

        const categoryMatch = item.match(/category:\s*"([^"]+)"/);
        const category = categoryMatch ? categoryMatch[1] : "";
        const isFresh = isGrocery && ["Fresh Vegetables", "Fresh Fruits", "Fruits", "Vegetables"].some(c => category.includes(c));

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

        // Extract existing nutritionalInfo or nutrition if any
        const niMatch = item.match(/(?:nutritionalInfo|nutrition):\s*({[\s\S]*?})/);
        if (niMatch) {
            const niStr = niMatch[1];
            // Match keys regardless of case
            const calories = (niStr.match(/calories:\s*"([^"]+)"/i) || [])[1];
            if (calories) nutrition.calories = calories;

            if (isFresh) {
                const vitaminC = (niStr.match(/vitaminC:\s*"([^"]+)"/i) || niStr.match(/"Vitamin C":\s*"([^"]+)"/i) || [])[1];
                const fiber = (niStr.match(/fiber:\s*"([^"]+)"/i) || [])[1];
                const potassium = (niStr.match(/potassium:\s*"([^"]+)"/i) || [])[1];
                if (vitaminC) nutrition.vitaminC = vitaminC;
                if (fiber) nutrition.fiber = fiber;
                if (potassium) nutrition.potassium = potassium;
            } else {
                const protein = (niStr.match(/protein:\s*"([^"]+)"/i) || [])[1];
                const carbs = (niStr.match(/carbs:\s*"([^"]+)"/i) || [])[1];
                const fat = (niStr.match(/fat:\s*"([^"]+)"/i) || [])[1];
                if (protein) nutrition.protein = protein;
                if (carbs) nutrition.carbs = carbs;
                if (fat) nutrition.fat = fat;
            }
        }

        // Clean the item of old nutrition/nutritionalInfo
        let newItem = item.replace(/,\s*(?:nutritionalInfo|nutrition):\s*{[\s\S]*?}/, '');
        // Replace trailing brace with comma + nutrition + brace
        newItem = newItem.replace(/}\s*$/, `, nutrition: ${JSON.stringify(nutrition, null, 4)} }`);
        
        // Escape regex special chars in item for global replacement
        const escapedItem = item.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        newContent = newContent.replace(new RegExp(escapedItem, 'g'), newItem);
    }

    fs.writeFileSync(filePath, newContent);
}

updateDataFile('c:/Users/aldos/Downloads/HLDP-Pro/frontend/src/data/foodData.js');
updateDataFile('c:/Users/aldos/Downloads/HLDP-Pro/frontend/src/data/groceryData.js', true);

console.log("Updated nutritional data successfully.");
