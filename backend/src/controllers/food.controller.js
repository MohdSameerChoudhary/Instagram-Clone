const foodModel =  require('../models/food.model')
const likeModel = require('../models/like.model')
const saveModel = require('../models/save.model')
const storageService = require('../services/storage.service');
const {v4 : uuid} = require('uuid');


async function createFood(req, res){

    console.log(req.foodPartner);
    const fileUploadResult = await storageService.uploadFile(req.file.buffer,uuid());

    const foodItem = await foodModel.create({
        foodName : req.body.foodName,
        video : fileUploadResult.url,
        description : req.body.description,
        foodPartner : req.foodPartner._id
    })
    
    console.log(req.body);
    console.log("File upload result :", fileUploadResult);
    console.log("Food Item created :", foodItem);
     

     res.status(201).json({ 
        message : "food Item created successfully",
        food : foodItem
     })


}

async function getFoodItems(req, res) {
    const foodItems = await foodModel.find({});
    res.status(200).json({
        message: "Food items fetched successfully",
        foodItems: foodItems
    });
}

async function likeFood(req,res){
    const {foodId} = req.body;
    const user = req.User;
    const isAlreadyLiked = await likeModel.findOne({
        user:user._id,
        food:foodId
    })

    if(isAlreadyLiked){
        await likeModel.deleteOne({
            user:user._id,
            food:foodId
        })

        await foodModel.findByIdAndUpdate(foodId,{
            $inc : {likeCount:-1}
        })


        return res.status(200).json({
            message:"Food Unliked successfully"
        })
    }

    const like = await likeModel.create({
        user:user._id,
        food:foodId
    })

     await foodModel.findByIdAndUpdate(foodId,{
            $inc : {likeCount:1}
        })

    res.status(200).json({
        message:"Liked is Successfully ",
        like
    })
}


async function foodSave (req,res){
    const {foodId} = req.body;
    console.log(foodId)
    const user = req.User;
    console.log(user)

    const isAlreadySaved = await saveModel.findOne({
        user:user._id,
        food : foodId
    })


    if(isAlreadySaved){
        await saveModel.deleteOne({
            user:user._id,
            food : foodId
        })

        await foodModel.findByIdAndUpdate(foodId,{
            $inc:{savesCount:-1}
        })
    
        return res.status(200).json({
            message:"Food Unsaved Successfully"
        })
    }

    const save = await saveModel.create({
        user:user._id,
        food:foodId
    })

    await foodModel.findByIdAndUpdate(foodId,{
            $inc:{savesCount:1}
        })

    res.status(201).json({
        message:"Food is Saved Successfully",
        save
    })
}

async function getSaveFood(req,res) {
    const user = req.User;

    const savedFoods = await saveModel.find({user : user._id}).populate('food');
    
    if(!savedFoods || savedFoods.length ===0){
        return res.status(401).json({message : "No Saved Foods Found"})
    }

    res.status(200).json({
        message : "Saved Foods Retrieved Successfully",
        savedFoods
    })
}
module.exports =  {
    createFood,
    getFoodItems,
    likeFood,
    foodSave,
    getSaveFood
}