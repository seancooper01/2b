// Coding Challenge 00


// Step 1 
    const ITEM_NAME = "TV";

    let unitCost = 287;

    let currentStock = 1098;

    let reorderLevel = 2000; 

    let targetStock = 5000; 

    let weeklyDemand = 864; 

    let supplierLeadTimeWeeks = 2;


// Step 2 
    let weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity ; 

    let stockDeficit = Math.max(0,targetStock-currentStock) ; 

    let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit):0;

    let estimatedReorderCost = reorderQuantity * unitCost ; 

    let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks ;


// Step 3
    console.log( 
`Item Name: ${ITEM_NAME}
Weeks of cover: ${weeksOfCover.toFixed(2)} 
Reorder Now?: ${reorderNow}
Recommended reorder quantity: ${reorderQuantity}
Estimated reorder cost: $${estimatedReorderCost.toFixed(2)}
`);
// End Code 