let allProducts = [];

export class ProductModel {

    constructor({id, name, price, category, size }) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
        this.size = size;
    }

    static create(data){
        const newProduct = new ProductModel({
            id: Date.now(),
            ...data
        });

        allProducts.push(newProduct);
        return newProduct
    }


    static getAll(){
        return allProducts;
    }

    static getById(id){
        const product = allProducts.find((prod) => prod.id == id);
        return product;
    }

    static update(id, data){
        const productIndex = allProducts.findIndex((prod) => prod.id == id);
        if(productIndex == -1) return null;
        allProducts[productIndex] = {
            ...allProducts[productIndex],
            ...data
        };
        return allProducts[productIndex];
    }

    static delete(id){
        const productIndex = allProducts.findIndex((prod) => prod.id == id);
        if(productIndex == -1) return false;
        allProducts.splice(productIndex, 1);
        return true;
    }
}
