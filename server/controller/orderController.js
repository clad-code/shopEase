let cart = []
const orders = []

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
const changeQuantity = (req, res) => {
    const { id,updater } = req.body;
    const matchingItem = cart.find(item => item.id === Number(id));
    if (!matchingItem) {
        return res.status(404).json({ message: "Item not found in cart" });
    }
    matchingItem.quantity += Number(updater);
    return res.status(200).json({ 
        message: "Quantity updated successfully", 
        cart 
    });
};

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