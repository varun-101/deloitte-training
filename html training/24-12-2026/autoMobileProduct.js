import Product from './productInterface.js';
class autoMobileProduct extends Product {
    color;
    seatingCapacity;
    type; //SUV, Sedan, Hatchback, etc.
    image;

    constructor(name, price, description, category, stock, color, seatingCapacity, type, image) {
        super();
        this.name = name;
        this.price = price;
        this.description = description;
        this.category = category;
        this.stock = stock;
        this.color = color;
        this.seatingCapacity = seatingCapacity;
        this.type = type;
        this.image = image;
    }

    getDetails() {
        return `Name: ${this.name}, Price: ${this.price}, Description: ${this.description}, Category: ${this.category}, Stock: ${this.stock}, Color: ${this.color}, Seating Capacity: ${this.seatingCapacity}, Type: ${this.type}`;
    }

    applyDiscount(discountPercentage) {
        const discountAmount = (this.price * discountPercentage) / 100;
        this.price -= discountAmount;
    }

    buyProduct(quantity) {
        if (quantity <= this.stock) {
            this.stock -= quantity;
            console.log(`Purchased ${quantity} units of ${this.name}. Remaining stock: ${this.stock}`);
        } else {
            console.log(`Insufficient stock for ${this.name}. Available stock: ${this.stock}`);
        }
    }
}

const car1 = new autoMobileProduct("Toyota Camry", 30000, "A comfortable midsize sedan.", "Sedan", 10, "Blue", 5, "Sedan", "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/2018_Toyota_Camry_%28ASV70R%29_Ascent_sedan_%282018-11-02%29_01.jpg/330px-2018_Toyota_Camry_%28ASV70R%29_Ascent_sedan_%282018-11-02%29_01.jpg");
console.log(car1.getDetails());
car1.applyDiscount(10);
console.log(`Price after discount: ${car1.price}`);
car1.buyProduct(3);
console.log(car1.getDetails());

const car2 = new autoMobileProduct("Hyundai Creta", 22000, "A compact SUV for city driving.", "SUV", 8, "White", 5, "SUV", "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/2024_Hyundai_Creta_1.5_MPi_SX%28O%29_%28India%29_front_view.png/330px-2024_Hyundai_Creta_1.5_MPi_SX%28O%29_%28India%29_front_view.png");
const car3 = new autoMobileProduct("Volkswagen Polo", 18000, "A small and practical hatchback.", "Hatchback", 12, "Red", 5, "Hatchback", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/2019_Volkswagen_Polo_SEL_TSI_-_999cc_1.0_%28115PS%29_Petrol_-_Flash_Red_-_03-2024%2C_Front.jpg/330px-2019_Volkswagen_Polo_SEL_TSI_-_999cc_1.0_%28115PS%29_Petrol_-_Flash_Red_-_03-2024%2C_Front.jpg");

export const products = [car1, car2, car3];
