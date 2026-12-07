const express = require('express')
const router = express.Router()

const {
    getCartItems,addCartItem,getOrders,addOrder
} = require('../controller/orderController')

router.route('/api/orders').get(getOrders)
                .post(addOrder)
router.route('/api/cart').get(getCartItems)
                .post(addCartItem)


module.exports = router