var mongoose=require('mongoose');
var TurflistSchema=new mongoose.Schema(
    {
        id:String,
        name:String,
        location:String,
        image:String,
        description:String,
    },
    {timestamps:true}
);
module.exports=mongoose.model('Turflist',TurflistSchema,'Turflist');