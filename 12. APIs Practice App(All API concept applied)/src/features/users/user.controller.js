import { UserModel } from "./user.model.js";
import jwt from "jsonwebtoken";

export class UserController{
    
    static signup(req,res){
        const userObject = new UserModel();
        const newUser = userObject.create(req.body);
        return res.status(201).json({
            status : "success",
            message : "user created successully",
            user: newUser
        });
    }

    static login(req,res){
        const userObject = new UserModel();
        const user = userObject.validate(req.body);

        //jwt.sign(payload,secretkey,config):
       const token = jwt.sign({
            id : user.id,
            email : user.email,
        },"Z4dxtB0miM", {
            expiresIn : "1h"
        });

        
        if(user) return res.status(200).json({
            status : "success",
            message : "user loggedin successfully",
            token : token
        }) 
        else{
            return res.status(400).json({
                status : "error",
                message : "invalid credentials"
            })
        }
    }
}