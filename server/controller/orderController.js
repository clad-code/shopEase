let cart = []
const orders = []

function sendMails(){
    console.log("Hello")
}

const addCartItem = (req,res) => {
    const { id,quantity } = req.body
    const matchingId = cart.find(cart => cart.id === Number(id))
    if(matchingId){
        matchingId.quantity += quantity
    }
    else{
        cart.push({
        id,quantity
    })
    }
    res.status(201).json({
        success : true,
        cart
    })
}

const getCartItems= (req,res)=>{
    res.status(200).json({
        success : true,
        cart
    })
}

const addOrder = (req,res) => {
    try{
        const { id,items } = req.body
        orders.push({
            id,items
        })
        res.status(201).json({
            success : true,
            order : {
                id,items
            }
        })
        cart = []
    }catch(err){
        res.status(500).json({
            success : false,
            err : err.message
        })
    }
}


const getOrders = (req,res)=>{
    res.status(200).json({
        success : true,
        orders
    })
}


module.exports = {
    getCartItems,addCartItem,getOrders,addOrder
}