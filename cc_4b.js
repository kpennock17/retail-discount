let inventory = [
    {sku:"T-001",name:"T-Shirt",category:"Clothes",price:"20",inventory:"100"},
    {sku:"S-002",name:"Soccer Ball",category:"Sports",price:"30",inventory:"200"},
    {sku:"C-003",name:"Converse",category:"Shoes",price:"60",inventory:"150"},
    {sku:"Comp-004",name:"Computer",category:"Electronic",price:"750",inventory:"75"},
    {sku:"P-005",name:"Piano",category:"Music",price:"500",inventory:"25"},
];


discount = 0;
for (let  product of products){
    switch (product.category){
        case "electronics":
            discount = .2
        break;
        case "apparel":
            discount = .15
        break;
        case "household":
        case "groceries":
            discount = .10
        break
        default: 
            discount = 0;
            break;
    }
    let promoPrice = product.price * (1-discount);
}

