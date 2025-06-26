import mongoose from "mongoose";


export const connectDB = async () =>{
    await mongoose.connect('mongodb+srv://greatstack:gretstack123@cluster0.1kdc8vd.mongodb.net/food-del').then(()=>{
        console.log('DB connected')

    })

}