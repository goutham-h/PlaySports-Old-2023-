var mongoose=require('mongoose');
var TurfbookingSchema=new mongoose.Schema(
    {
        tname:String,
        time:String,
        price:String,
        date:String,
    },
    {timestamps:true}
);
module.exports=mongoose.model('Turfbooking',TurfbookingSchema,'Turfbooking');