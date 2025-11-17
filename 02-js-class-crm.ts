class Customer {
    name: string;
    id: number;
    email: string;
    phone: string;

    constructor(name: string, id: number, email: string, phone: string) {
	this.name = name;
	this.id = id;
    this.email = email;
    this.phone = phone;
	}

displayInfo(){
	console.log(`Name : ${this.name}`);
    console.log(`ID: ${this.id}`);
    console.log(`Email : ${this.email}`);
    console.log(`Phone number: ${this.phone}`);
}

updateEmail(newEmail: string){
    this.email = newEmail;
}
}
const customer1 = new Customer("Nhi", 123, "nhi@gmail.com", "123-456-789");
customer1.displayInfo();
customer1.updateEmail("hana442002@gmail.com");
customer1.displayInfo();