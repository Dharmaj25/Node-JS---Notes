import express from "express";
import ProductRouter from "./src/features/products/product.routes.js";
import UserRouter from "./src/features/users/user.routes.js";
import { basicAuthenticator } from "./src/middlewares/basicauth.middleware.js";
import { jwtAuth } from "./src/middlewares/jwtauth.middleware.js";
import { logger } from "./src/middlewares/logger.middleware.js";
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);


//Basic Authentication:
// app.use("/api/products", basicAuthenticator, ProductRouter);

//JWT Authentication:

app.use("/api/products", jwtAuth, ProductRouter);

app.use("/api/user", UserRouter);

// 404 Middleware :
app.use((req, res) => {
    return res.status(404).json({
        success: false,
        message: "Route not found"
    })
});

app.listen(5200, () => {
    console.log("App listening on 5200");
});
