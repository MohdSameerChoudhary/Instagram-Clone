const mongoose = require('mongoose')

const foodPartnerSchema = new mongoose.Schema({
    businessName:{
        type:String,
        required:true
    },
    contactName:{
        type: String,
        required : true,
    },
    email :{
        type:String,
        required:true,
        unique : true,
    },
    password:{
        type : String,
    },
    address:{
        type:String,
    },
    phone : {
        type : String,
        required:true
    }          
})


const foodPartner = mongoose.model('foodPartner',foodPartnerSchema)
module.exports = foodPartner; 