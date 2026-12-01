
//Mock Database of products
const products = [
    { id: 1, product_name: "A", price: 65, category: "food" },
    { id: 2, product_name: "B", price: 100, category: "fashion" },
    { id: 3, product_name: "C", price: 300, category: "food" },
    { id: 4, product_name: "D", price: 50, category: "home" }
]


//returns all the products
export const getAllProducts = (req, res) => {
    return res.json(products)
}

//get one product by Id
export const getOneProduct = (req, res) => {
    //const id = req.params.id => also correct depends on your choice
    const { id } = req.params

    const product = products.find((p) => p.id === Number(id))
    if (!product) {
        return res.status(404).json({ error: "Product not found" })
    }
    return res.json(product)
}

//filter products by category
export const filterProductsByCategory = (req, res) => {
    const { category } = req.query;

    const filteredProducts = products.filter((p) => p.category === category)
    if (filteredProducts.length === 0) {
        return res.status(404).json({ error: "no products in this category" })
    }
    return res.json(filteredProducts)
}

//adding a product
export const addProduct = (req, res) => {
    //product_name, price, category
    const { product_name, price, category } = req.body
    //input validation
    if (!product_name || !price || !category) {
        return res.status(400).json({ error: "All field are required" })
    }
    const newProduct = {
        id: products.length + 1,
        product_name,
        price,
        category
    }

    console.log(newProduct)

    products.push(newProduct)

    return res.status(201).json(products)
}

//updating a product
export const updateProduct = (req, res) => {
    const { id } = req.params
    //add some input validation
    const product = products.find((p) => p.id === Number(id))
    //try to edit some more fields eg price and category
    const { product_name } = req.body

    product.product_name = product_name;

    return res.json(products)
}

//deleting a product
export const deleteProduct = (req, res) => {
    const { id } = req.params
    console
    const productIndex = products.findIndex((p) => p.id === Number(id)) //returns the index of that element

    const deleteProduct = products.slice(productIndex, 1)

    return res.json({
        "message": "Product deleted successfull hello",
        product: deleteProduct[0]
    })
}