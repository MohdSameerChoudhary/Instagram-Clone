const mongoose = require('mongoose');
const foodPartner = require('./foodpartner.model');

const foodSchema = new mongoose.Schema({
    foodName : {
        type : String,
        required : true
    },

    video : {
        type : String,
        required : true
    },

    description : {
        type : String,
    },

    foodPartner : {
        type : mongoose.Schema.Types.ObjectId,
        ref : foodPartner,
    },
    likeCount :{
        type : Number,
        default: 0
    },
    savesCount :{
        type : Number,
        default: 0
    }
})

const foodModel = mongoose.model('food',foodSchema);

module.exports = foodModel;