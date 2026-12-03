import express from 'express' //is a node js framework
import chalk from 'chalk'
import productRoutes from './Routes/product.routes.js';
import userRoutes from "./Routes/user.routes.js"
import categoryRoutes from "./Routes/category.routes.js"
import orderRoutes from "./Routes/orders.routes.js"
import paymentRoutes from "./Routes/payments.routes.js"

const app = express();
//middleware
app.use(express.json()) //this an express inbuilt method for reading json data

app.use("/products", productRoutes)
app.use("/users", userRoutes)
app.use("/categories", categoryRoutes)
app.use("/orders", orderRoutes)
app.use("/payment", paymentRoutes)



//endpoints
//health
app.get("/health", (req, res) => {
    res.json({ status: "ok" })
})


app.listen(3001, () => {
    console.log(chalk.green('server is running on http://localhost:3001'))
})

//http://localhost:3001/products/add