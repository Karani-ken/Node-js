import express from 'express' //is a node js framework
import chalk from 'chalk'

const app = express();

//Mock Database of products
const products = [
    { id: 1, product_name: "A", price: 65, category: "food" },
    { id: 2, product_name: "B", price: 100, category: "fashion" },
    { id: 3, product_name: "C", price: 300, category: "food" },
    { id: 4, product_name: "D", price: 50, category: "home" }
]

//endpoints
//health
app.get("/health", (req, res) => {
    res.json({ status: "ok" })
})

//returns all the products
app.get("/all", (req, res) => {
    res.json(products)
})

//get one product by id
app.get("/products/:id", (req, res) => {
    //const id = req.params.id => also correct depends on your choice
    const { id } = req.params

    const product = products.find((p) => p.id === Number(id))
    if (!product) {
        return res.status(404).json({ error: "Product not found" })
    }
    res.json(product)
})

//filter products by category
app.get("/products", (req, res) => {
    const { category } = req.query;

    const filteredProducts = products.filter((p) => p.category === category)
    if (filteredProducts.length === 0) {
        return res.status(404).json({ error: "no products in this category" })
    }

    res.json(filteredProducts)


})



app.listen(3001, () => {
    console.log(chalk.green('server is running on http://localhost:3001'))
})