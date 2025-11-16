const userModel = require('../models/user.model');
const foodPartnerModel = require('../models/foodpartner.model');
const bycrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');



async function registerUser(req, res) {
    const { fullName, email, password } = req.body;

    const isUserAlreadyExist = await userModel.findOne({ 
        email
    });

    if(isUserAlreadyExist){
        return res.status(400).json({
            message: 'User already exists'
        });
    }

    const hashedPassword = await bycrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email, 
        password: hashedPassword
    });

    const token = jwt.sign({
        id: user._id, 
    }, process.env.JWT_SECRET)

    res.cookie("token",token);

    res.status(201).json({
        message: 'User registered successfully',
        user:{
            _id: user._id,
            fullName: user.fullName,
            email: user.email 
        }
    })
}  

async function loginUser(req, res) {
    const {email, password} = req.body;
    const user = await userModel.findOne({
        email
    });


    if(!user){
        return res.status(400).json({
            message: 'Invalid email or password'
        });
    }
    const isPasswordValid = await bycrypt.compare(password, user.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message: 'Invalid email or password'
        })
    }

    const token = jwt.sign({
        id: user._id,   
    }, process.env.JWT_SECRET )

    res.cookie("token",token);

    res.status(200).json({
        message: 'User logged in successfully',
    })
}

async function logoutUser(req, res){
    res.clearCookie("token");
    res.status(200).json({
        message:"User logged out Successfully"
    });
}

async function registerFoodPartner(req, res) {

    const { businessName, email, password, contactName, phone, address } = req.body;

    const isAccountAlreadyExist = await foodPartnerModel.findOne({
        email
    })
    
    if(isAccountAlreadyExist){
        return res.status(400).json({
            message: 'Food Partner already exists'
        });
    }

    const hashedPassword = await bycrypt.hash(password,10);

    const foodPartner = await foodPartnerModel.create({
        businessName,
        email,
        password:hashedPassword,
        contactName,
        phone,
        address
    })

    const token = jwt.sign({
        id : foodPartner._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token);
    res.status(201).json({
        message: 'Food Partner registered successfully',
        foodPartner:{
            id : foodPartner._id,
            businessName: foodPartner.businessName,
            email : foodPartner.email,
            contactName: foodPartner.contactName,
            phone: foodPartner.phone,
            address: foodPartner.address
        }
    })
}

async function loginFoodPartner(req, res){
    const { email, password } = req.body;
    const foodPartner = await foodPartnerModel.findOne({
        email
    });

    if(!foodPartner){
        return res.status(400).json({
            message: 'Invalid email or password'
        });
    }

    const isPasswordValid = await bycrypt.compare(password, foodPartner.password);
    if(!isPasswordValid){
        return res.status(400).json({
            message: 'Invalid email or password'
        });
    }
    const token = jwt.sign({
        id: foodPartner._id,
    }, process.env.JWT_SECRET)
    res.cookie("token", token);
    res.status(200).json({
        message: 'Food Partner logged in successfully',
        email: foodPartner.email,
        name : foodPartner.name
    })


}

function logoutFoodPartner(req, res){
    res.clearCookie("token");
    res.status(200).json({
        message: "Food Partner Logged Out Successfully"
    });
}


module.exports ={
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}