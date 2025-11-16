const foodPartnerModel = require('../models/foodpartner.model');
const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');

async function authFoodParterMiddleware(req,res,next){
    const token = req.cookies.token; 
    if(!token){
        return res.status(401).json({
            message : "Unauthorized"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);

        const foodPartner = await foodPartnerModel.findById(decoded.id);
        if(!foodPartner){
            return res.status(401).json({
                message : "Unauthorized"
            })
        }

        req.foodPartner = foodPartner;
        next();
    }

    catch(err){
        return res.status(401).json({
            message : "Unauthorized"
        })
    }
}

async function authUserMiddleware(req,res,next){
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message : "please login first"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const User = await userModel.findById(decoded.id);
        req.User = User
        
        next();
    }
    catch(err){
        return res.status(401).json({
            message : "please login"
        })
    }

}



module.exports = {
    authFoodParterMiddleware,
    authUserMiddleware
}