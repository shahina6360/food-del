import UserModel from "../models/userModel.js";


//add items to user cart
const addToCart = async (req,res) =>{
    console.log("req.body.userid",req.body )
    try{
        let userData = await UserModel.findById(req.body.userId)
        let cartData = await userData.cartData
        if(!cartData[req.body.itemId]){
            cartData[req.body.itemId] = 1;

        }
        else{
            cartData[req.body.itemId] += 1;
        }
        await UserModel.findByIdAndUpdate(req.body.userId,{cartData});
        res.json({success:true, message:"Added to cart"})

    }
    catch(err){
        console.log("Error")
        res.json({success:false, message:"Error"})
        
    }


}

//remove items from user cart
const removeFromCart = async(req,res) =>{
    try{
        let userData = await UserModel.findById(req.body.userId);
        let cartData = await userData.cartData;
        if(cartData[req.body.itemId]>0){
            cartData[req.body.itemId] -= 1;
        }

        await UserModel.findByIdAndUpdate(req.body.userId,{cartData})
        res.json({success:true, message:"Removed from cart"})

    }
    catch(err){
        console.log("error")
        res.json({success:false, message:"Error"})
        
    }

}

//fetch user cart data
const getCart = async(req,res) =>{

    try{
        console.log("Hey")
        let userData = await UserModel.findById(req.body.userId);
        console.log("userData", userData);
        let cartData = await userData.cartData;
        console.log("cartData",cartData)
        res.json({success:true, cartData})
        
    }
    catch(err){
        console.log("Error");
        res.json({success:false, message:"Error"})
        
    }

}
export {addToCart, removeFromCart,getCart}