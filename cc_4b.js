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
    product.promoPrice = promoPrice;

}

console.log(products)



const customers = [
    {id: 1, customerType:"regular", couponCode: "SAVE10", taxRate: .07,
    cart: [{sku: "T-001", qty: 2 },{sku: "S-002", qty: 3 }] },
     {id: 2, customerType:"student", couponCode: "SAVE10", taxRate: .05,
    cart: [{sku: "C-003", qty: 2 },{sku: "Comp-004", qty: 1 }] },
     {id: 3, customerType:"senior", couponCode: "SAVE10", taxRate: .07,
    cart: [{sku: "P-005", qty: 2 },{sku: "S-002", qty: 3 }] },

]
