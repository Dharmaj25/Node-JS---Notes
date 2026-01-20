import { ProductModel } from "./product.model.js";

export class ProductController{

    static getAll(req,res){
        const allProducts = ProductModel.getAll();
        return res.status(200).json({products: allProducts})
    }

    static getById(req,res){
        const productId = req.params.id;
        const product = ProductModel.getById(productId);
        if(product) return res.status(200).json({product : product});
        return res.status(404).send("Product not found");
    }

    static create(req,res){
        console.log(req.body);
        const newProduct = ProductModel.create(req.body);
        return res.status(201).json({product : newProduct});
    }

    static update(req,res){
        const updatedProduct = ProductModel.update(req.params.id, req.body);
        if(!updatedProduct) return res.status(404).send("Product not found");;
        return res.status(200).json({product : updatedProduct});
    }

    static delete(req,res){
        const productId = req.params.id;
        const productDeleted = ProductModel.delete(productId);
        if(productDeleted) return res.status(204).send("Product Deleted Successfully");
        return res.status(404).send("Product not found");
    }

}