const fs = require('fs');

const foodMappings = {
    "Idli": { calories: "58 kcal", protein: "2 g", carbs: "12 g", fat: "0.4 g" },
    "Medhu Vada": { calories: "97 kcal", protein: "3 g", carbs: "8 g", fat: "6 g" },
    "Masala Dosa": { calories: "168 kcal", protein: "4 g", carbs: "28 g", fat: "5 g" },
    "Plain Dosa": { calories: "133 kcal", protein: "3 g", carbs: "18 g", fat: "4 g" },
    "Poori Masala": { calories: "350 kcal", protein: "7 g", carbs: "45 g", fat: "15 g" },
    "Upma": { calories: "180 kcal", protein: "5 g", carbs: "30 g", fat: "4 g" },
    "Pongal": { calories: "210 kcal", protein: "5 g", carbs: "35 g", fat: "6 g" },
    "Butter Chicken": { calories: "450 kcal", protein: "25 g", carbs: "12 g", fat: "35 g" },
    "Veg Biryani": { calories: "320 kcal", protein: "8 g", carbs: "55 g", fat: "10 g" },
    "Chicken Biryani": { calories: "480 kcal", protein: "22 g", carbs: "65 g", fat: "18 g" },
    "Paneer Butter Masala": { calories: "380 kcal", protein: "12 g", carbs: "15 g", fat: "32 g" },
    "Samosa": { calories: "260 kcal", protein: "4 g", carbs: "24 g", fat: "17 g" },
    "Veg Burger": { calories: "350 kcal", protein: "12 g", carbs: "45 g", fat: "14 g" },
    "Chicken Pizza": { calories: "850 kcal", protein: "40 g", carbs: "90 g", fat: "35 g" },
    "Pasta": { calories: "400 kcal", protein: "12 g", carbs: "65 g", fat: "12 g" },
    "Chicken Shawarma": { calories: "420 kcal", protein: "24 g", carbs: "35 g", fat: "22 g" }
};

const groceryMappingsPer100g = {
    "Tomato": { calories: "18 kcal", vitaminC: "13 mg", fiber: "1.2 g", potassium: "237 mg" },
    "Potato": { calories: "77 kcal", vitaminC: "20 mg", fiber: "2.2 g", potassium: "421 mg" },
    "Onion": { calories: "40 kcal", vitaminC: "7.4 mg", fiber: "1.7 g", potassium: "146 mg" },
    "Banana": { calories: "89 kcal", vitaminC: "8.7 mg", fiber: "2.6 g", potassium: "358 mg" },
    "Apple": { calories: "52 kcal", vitaminC: "4.6 mg", fiber: "2.4 g", potassium: "107 mg" },
    "Milk": { calories: "62 kcal", protein: "3.2 g", carbs: "4.8 g", fat: "3.5 g" },
    "Egg": { calories: "155 kcal", protein: "13 g", carbs: "1.1 g", fat: "11 g" },
    "Bread": { calories: "265 kcal", protein: "9 g", carbs: "49 g", fat: "3.2 g" },
    "Rice": { calories: "130 kcal", protein: "2.7 g", carbs: "28 g", fat: "0.3 g" }
};

const categoryDefaults = {
    "South Indian": { calories: "220 kcal", protein: "5 g", carbs: "40 g", fat: "6 g" },
    "North Indian": { calories: "380 kcal", protein: "12 g", carbs: "45 g", fat: "18 g" },
    "Chinese": { calories: "320 kcal", protein: "8 g", carbs: "48 g", fat: "12 g" },
    "Fast Food": { calories: "480 kcal", protein: "15 g", carbs: "55 g", fat: "22 g" },
    "Snacks": { calories: "180 kcal", protein: "3 g", carbs: "25 g", fat: "8 g" },
    "Arabian": { calories: "450 kcal", protein: "28 g", carbs: "42 g", fat: "26 g" },
    "Italian": { calories: "500 kcal", protein: "18 g", carbs: "70 g", fat: "20 g" },
    "Dairy Products": { calories: "150 kcal", protein: "8 g", carbs: "10 g", fat: "8 g" },
    "Bakery": { calories: "250 kcal", protein: "6 g", carbs: "45 g", fat: "8 g" },
    "Rice & Grains": { calories: "130 kcal", protein: "3 g", carbs: "28 g", fat: "1 g" },
    "Pulses & Dals": { calories: "340 kcal", protein: "24 g", carbs: "60 g", fat: "2 g" },
    "Snacks & Packaged Food": { calories: "400 kcal", protein: "5 g", carbs: "60 g", fat: "15 g" }
};

function parseQuantity(unit) {
    if (!unit) return 100;
    const match = unit.match(/(\d+)\s*(g|ml|kg)/i);
    if (match) {
        let val = parseInt(match[1]);
        if (match[2].toLowerCase() === 'kg' || match[2].toLowerCase() === 'l') return val * 1000;
        return val;
    }
    if (unit.toLowerCase().includes('piece')) return 100; // Average weight for a piece
    if (unit.toLowerCase().includes('plate')) return 250; // Average weight for a plate
    return 100;
}

function updateDataFile(filePath, isGrocery = false) {
    let content = fs.readFileSync(filePath, 'utf8');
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
        let lastBrace = itemText.lastIndexOf('}');
        if (lastBrace !== -1) itemText = itemText.substring(0, lastBrace + 1);

        const nameMatch = itemText.match(/name:\s*"([^"]+)"/);
        const name = nameMatch ? nameMatch[1] : "";
        const categoryMatch = itemText.match(/category:\s*"([^"]+)"/);
        const category = categoryMatch ? categoryMatch[1] : "";
        const unitMatch = itemText.match(/unit:\s*"([^"]+)"/);
        const unit = unitMatch ? unitMatch[1] : "100g";

        const isFresh = isGrocery && ["Fresh Vegetables", "Fresh Fruits", "Fruits", "Vegetables"].some(c => category.includes(c));
        const qty = parseQuantity(unit);
        const multiplier = qty / 100;

        let nutrition;

        if (isFresh) {
            let base = groceryMappingsPer100g[name] || { calories: "30 kcal", vitaminC: "10 mg", fiber: "2 g", potassium: "200 mg" };
            nutrition = {
                calories: Math.round(parseFloat(base.calories) * multiplier) + " kcal",
                vitaminC: Math.round(parseFloat(base.vitaminC) * multiplier) + " mg",
                fiber: (parseFloat(base.fiber) * multiplier).toFixed(1) + " g",
                potassium: Math.round(parseFloat(base.potassium) * multiplier) + " mg"
            };
        } else {
            let base = foodMappings[name];
            if (!base) {
                // Use category default if available, else generic default
                let catDefault = categoryDefaults[category] || { calories: "250 kcal", protein: "10 g", carbs: "30 g", fat: "10 g" };
                // Category defaults are usually "per serving" which we'll assume is roughly one plate/piece
                nutrition = catDefault;
            } else {
                // If weight units are used for food (like 200g Paneer), use multiplier. 
                // Mostly food is "1 plate" or "1 piece", so we use the mapping directly.
                if (unit.match(/\d+\s*(g|ml|kg)/i)) {
                   nutrition = {
                     calories: Math.round(parseFloat(base.calories) * multiplier) + " kcal",
                     protein: Math.round(parseFloat(base.protein) * multiplier) + " g",
                     carbs: Math.round(parseFloat(base.carbs) * multiplier) + " g",
                     fat: Math.round(parseFloat(base.fat) * multiplier) + " g"
                   };
                } else {
                   nutrition = base;
                }
            }
        }

        let newItemText = itemText.replace(/,?\s*nutrition:\s*{[\s\S]*?}/gi, '');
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

console.log("Updated nutritional data (Realistic covered).");
