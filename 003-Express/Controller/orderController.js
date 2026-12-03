import database from "../Db/database.js";
const orders = database.orders
const users = database.users
const products = database.products
const orderItems = database.order_items

//get all the orders + order items + customer who placed the order
export const getAllOrders = (req, res) => {

    const allOrders = orders.map((order) => {
        //customer who placed the order
        const customer = users.find((u) => u.id === order.user_id)
        console.log(customer)
        const items = orderItems.filter((item) => item.order_id === order.id).map((item) => {
            const product = products.find((p) => p.id === item.product_id)

            return {
                ...item,
                product
            }
        })

        return {
            ...order,
            customer,
            items
        }

    })

    return res.json({
        "count": allOrders.length,
        "orders": allOrders
    })
}

//get all orders from a specific customer + the items
export const customerOrders = (req, res) => {
    //customer id
    const { id } = req.params
    const customerOrdersOnly = orders.filter((o) => o.user_id === Number(id))
    const allCustomerOrders = customerOrdersOnly.map((order) => {
        //customer who placed the order
        const customer = users.find((u) => u.id === order.user_id)
        console.log(customer)
        const items = orderItems.filter((item) => item.order_id === order.id).map((item) => {
            const product = products.find((p) => p.id === item.product_id)

            return {
                ...item,
                product
            }
        })

        return {
            ...order,
            customer,
            items
        }

    })

    return res.json({
        "count": allCustomerOrders.length,
        "orders": allCustomerOrders
    })

}

//get a single order + items + customer
export const getOneOrder = (req, res) => {
    //order id from the params
    const { id } = req.params
    const order = orders.find((o) => o.id === Number(id))
    const customer = users.find((u) => u.id === order.user_id)
    const items = orderItems.filter((item) => item.order_id === order.id).map((item) => {
        const product = products.find((p) => p.id === item.product_id)

        return {
            ...item,
            product
        }
    })

    return res.json({
        ...order,
        customer,
        items
    })

}

//Create order
export const createOrder = (req, res) => {
    //order details
    //user_id,amount, status, created_at
    const { user_id, order_items } = req.body
    //create the order
    order_id = orders.length + 1
    let amount = order_items.map((item) => {
        return item.unit_price * item.quantity
    })
    const newOrder = {
        order_id,
        user_id,
        amount,
        status: "Pending",
        created_at: Date.now()
    }

    //create the order
    orders.push(newOrder)

    //add the order items
    order_items.map((item) => {
        orderItems.push(...item, order_id)
    })

    return res.json({ "message": "order was created successfully" })
}


//update order



//delete order method




