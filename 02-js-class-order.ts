class Product {
    productName : string;
    price : number;
    amount : number;
    discount : number;

constructor(productName: string, price: number, amount: number, discount: number){
    this.productName = productName;
    this.price = price;
    this.amount = amount;
    this.discount = discount;
}
calculateItemTotal(): number {
        const baseTotal = this.price * this.amount;
        return baseTotal * (1 - this.discount);
    }
}

class Order {
    orderId: string;
    customerName: string;
    items: Product[]; 
    totalAmount: number;

    constructor(orderId: string, customerName: string) { 
        this.orderId = orderId;
        this.customerName = customerName;
        this.items = []; 
        this.totalAmount = 0; 
    }

addItem(product: Product){
    this.items.push(product);
    this.calculateTotal();
}

calculateTotal() {
        let total = 0;
        
        for (let i = 0; i < this.items.length; i++) {
            total += this.items[i].calculateItemTotal();
        }
        this.totalAmount = total;
    }
}