const asyncHandler =(requestHandler)=>{
    (req,res,next)=>{
        Promise.resolve().catch((error)=>next(error))                                                                         
    }
}
export {asyncHandler}






// const asyncHAndler=(fn)=>(req,res,next)=>{
//       try{
//         await fn(req,res,next)
//       }

//       catch(error){
//         res.status(error.code ||500).json({
//             sucess:false,
//             message:err.message
//         })
//       }
// }