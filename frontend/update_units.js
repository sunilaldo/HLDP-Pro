const fs = require('fs');

// Update foodData.js
let foodDataStr = fs.readFileSync('c:/Users/aldos/Downloads/HLDP-Pro/frontend/src/data/foodData.js', 'utf8');

foodDataStr = foodDataStr.replace(/name:\s*"([^"]+)",/g, (match, name) => {
    let unit = "1 plate";
    const lowerName = name.toLowerCase();
    
    // Check specific examples from user prompt
    if (lowerName === "idli") unit = "1 plate"; // Wait, user prompt example: Idli: 1 plate
    else if (lowerName === "masala dosa") unit = "1 plate";
    else if (lowerName === "medhu vada") unit = "1 piece";
    else {
        // General checks
        const isPiece = ["vada", "samosa", "puff", "cutlet", "burger", "sandwich", "roll", "jamun", "rasgulla", "cake", "cookie", "biscuit", "pie", "dog"].some(w => lowerName.includes(w));
        const isBeverage = ["tea", "coffee", "juice", "soda", "shake", "milk", "cola"].some(w => lowerName.includes(w));
        if (isPiece) unit = "1 piece";
        else if (isBeverage) unit = "1 glass";
    }

    return `name: "${name}", unit: "${unit}",`;
});

fs.writeFileSync('c:/Users/aldos/Downloads/HLDP-Pro/frontend/src/data/foodData.js', foodDataStr);


// Update groceryData.js
let groceryDataStr = fs.readFileSync('c:/Users/aldos/Downloads/HLDP-Pro/frontend/src/data/groceryData.js', 'utf8');

groceryDataStr = groceryDataStr.replace(/unit:\s*"([^"]+)",/g, (match, unitStr) => {
    let raw = unitStr.toLowerCase().replace("per ", "").trim();
    if (raw === "kg") raw = "1 kg";
    else if (raw === "dozen") raw = "1 dozen";
    else if (raw === "piece") raw = "1 piece";
    else if (raw === "bunch") raw = "1 bunch";
    else if (raw === "litre") raw = "1 Litre";
    else if (raw === "bottle") raw = "1 bottle";
    else if (raw === "box") raw = "1 box";
    else if (raw === "bar") raw = "1 bar";
    else if (raw === "pack") raw = "1 pack";
    else if (raw === "loaf") raw = "1 loaf";
    else if (raw === "500ml") raw = "500 ml";
    else if (raw === "250ml") raw = "250 ml";
    else if (raw === "200ml") raw = "200 ml";
    else if (raw.includes("pack of 3")) raw = "3 pieces";
    else if (raw.includes("pack of 4")) raw = "4 pieces";
    else if (raw.includes("block")) raw = "1 block";
    else if (raw.includes("pouch")) raw = "1 pouch";
    
    return `unit: "${raw}",`;
});

fs.writeFileSync('c:/Users/aldos/Downloads/HLDP-Pro/frontend/src/data/groceryData.js', groceryDataStr);

console.log("Updated data files.");
