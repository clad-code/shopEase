require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const app = express()
const productRouter = require('./routes/productsRoutes')
const orderRouter = require('./routes/orderRoutes')


//middlewares

app.use(cors({
    origin: [
        "https://clad-code.github.io",
        "http://localhost:5500",
        "http://127.0.0.1:5500"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));
app.use(express.json())

app.use('/api/products',productRouter)
app.use('/',orderRouter)


const PORT = process.env.PORT || 5000


app.listen(PORT,()=>{
    console.log(`Server listening on port ${PORT}.....`)
})
