import mongoose,{Schema} from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const videoSchema=new Schema ({
   videoFile:{
     type:String,    //cloudinary url3
     required:true
   },
   thumbnail:{
     type:String,    //cloudinary url3
     required:true
   },
   title:{
     type:String,    
     required:true
   },
   description:{
     type:String,    
     required:true
   },
   duration:{                   //cloudinary url3
     type:Number
   },
   views:{
    type:Number,
    default:0
   },
   isPublished :{
    type:Boolean,

   },
   owner:{
       type:Schema.Types.ObjectId,
       ref:"User"
   }

},{
    timestamps:true
})
videoSchema.plugin(mongooseAggregatePaginate)
export const Video=mongoose.model("Video",videoSchema)