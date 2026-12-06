import express from 'express' //is a node js framework
import chalk from 'chalk'
/*import productRoutes from './Routes/product.routes.js';
import userRoutes from "./Routes/user.routes.js"
import categoryRoutes from "./Routes/category.routes.js"
import orderRoutes from "./Routes/orders.routes.js"
import paymentRoutes from "./Routes/payments.routes.js"*/
import pool from './Db/db.js';
const app = express();
import dotenv from "dotenv"
dotenv.config()

const PORT = process.env.PORT
//middleware
app.use(express.json()) //this an express inbuilt method for reading json data

/*app.use("/products", productRoutes)
app.use("/users", userRoutes)
app.use("/categories", categoryRoutes)
app.use("/orders", orderRoutes)
app.use("/payment", paymentRoutes)*/



//endpoints
//health
app.get("/health", (req, res) => {
    res.json({ status: "ok" })
})




const startServer = async () => {
    try {
        await pool.query("SELECT NOW()")
        console.log("postgres connect successfully")

        app.listen(PORT, () => {
            console.log(chalk.green('server is running on http://localhost:3001'))
        })
    } catch (error) {
        console.log(`Database connection error: ${error.message}`)
        process.exit(1)
    }
}

startServer();