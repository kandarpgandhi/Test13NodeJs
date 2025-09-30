const express = require('express')
const app = express()
const productRouter = require('./routes/products')
const categoryRouter = require('./routes/categories')

app.use("/products", productRouter)

app.use("/categories", categoryRouter)

app.listen(4000, () => {
    console.log('Server is running')
})