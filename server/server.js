require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const app = express()
const productRouter = require('./routes/productsRoutes')
const orderRouter = require('./routes/orderRoutes')


//middlewares

app.use(express.json())
app.use(cors({
    origin: "https://clad-code.github.io",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use('/api/products',productRouter)
app.use('/',orderRouter)


const PORT = process.env.PORT || 5000


app.listen(PORT,()=>{
    console.log(`Server listening on port ${PORT}.....`)
})
