import jwt from "jsonwebtoken"

const authMiddleware = async(req,res,next)=>{
    const {token} = req.headers;
    if(!token){
        return res.json({success:false, message:"Not authorized Login Again"})
    }
    try{
        const tokenDecode = jwt.verify(token,process.env.JWT_SECRET);
        console.log("token: ",tokenDecode);
        req.body.userId = tokenDecode.id;
        console.log("userID: " ,req.body.userId);
        next();

    }
    catch(err){
        console.log("Error");
        res.json({success:false, message:"Error"})
        
    }


}

export default authMiddleware