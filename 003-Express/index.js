import express from 'express' //is a node js framework
import chalk from 'chalk'
import productRoutes from './Routes/product.routes.js';
const app = express();
//middleware
app.use(express.json()) //this an express inbuilt method for reading json data

app.use("/products", productRoutes)


//endpoints
//health
app.get("/health", (req, res) => {
    res.json({ status: "ok" })
})


app.listen(3001, () => {
    console.log(chalk.green('server is running on http://localhost:3001'))
})

//http://localhost:3001/products/add