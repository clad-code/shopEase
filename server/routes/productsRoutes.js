const express = require('express')
const router = express.Router()
const products  = require('../products')

router.route('/').get((req,res)=>{
    res.status(200).json(products)
})

router.route('/:id').get((req,res)=>{
    const { id } = req.params
    const product = products.find(product => product.id === Number(id))
    res.status(200).json(product)
})

module.exports = router