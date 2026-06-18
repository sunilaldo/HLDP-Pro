const fs = require('fs');

const DATA_NOT_AVAILABLE = "Data not available";

function updateDataFile(filePath, isGrocery = false) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Split the content into prefix (metadata and first item start) and individual item bodies
    // Standard pattern: { id: NNN, ... }
    
    // We'll find all indices of "{ id:"
    const items = [];
    const itemStarts = [];
    let pos = content.indexOf('{ id:');
    while (pos !== -1) {
        itemStarts.push(pos);
        pos = content.indexOf('{ id:', pos + 1);
    }

    for (let i = 0; i < itemStarts.length; i++) {
        let start = itemStarts[i];
        let end = (i + 1 < itemStarts.length) ? itemStarts[i+1] : content.lastIndexOf('}');
        
        let itemText = content.substring(start, end);
        // Find the last actual closing brace of this item object
        let lastBrace = itemText.lastIndexOf('}');
        if (lastBrace !== -1) {
           itemText = itemText.substring(0, lastBrace + 1);
        }

        const categoryMatch = itemText.match(/category:\s*"([^"]+)"/);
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

        const niMatch = itemText.match(/(?:nutritionalInfo|nutrition):\s*({[\s\S]*?})/i);
        if (niMatch) {
            const niStr = niMatch[1];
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

        // Clean and Rebuild
        let newItemText = itemText.replace(/,?\s*(?:nutritionalInfo|nutrition):\s*{[\s\S]*?}/gi, '');
        // Remove trailing comma before closing brace if present
        newItemText = newItemText.replace(/,\s*}\s*$/, ' }');
        newItemText = newItemText.replace(/}\s*$/, `, nutrition: ${JSON.stringify(nutrition, null, 4)} }`);

        items.push({ original: itemText, updated: newItemText });
    }

    let updatedContent = content;
    for (let item of items) {
        updatedContent = updatedContent.replace(item.original, item.updated);
    }

    fs.writeFileSync(filePath, updatedContent);
}

updateDataFile('c:/Users/aldos/Downloads/HLDP-Pro/frontend/src/data/foodData.js');
updateDataFile('c:/Users/aldos/Downloads/HLDP-Pro/frontend/src/data/groceryData.js', true);

console.log("Updated nutritional data (Final).");
