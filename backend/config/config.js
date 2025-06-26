import dotenv from 'dotenv';
dotenv.config();


const config ={
    JWT_SECRET: process.env.JWT_SECRET,
    STRIPE_SECRET_KEY:process.env.STRIPE_SECRET_KEY

}

export default config;
