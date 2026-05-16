var mongoose=require('mongoose');
var TurfmanageSchema=new mongoose.Schema(
    {
        tname:String,
        time:String,
        image:String,
        price:String,
        turfstatus:String,
    },
    {timestamps:true}
);
module.exports=mongoose.model('Turfmanage',TurfmanageSchema,'Turfmanage');