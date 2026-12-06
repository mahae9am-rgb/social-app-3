import {  Request,Response,NextFunction } from "express";
import {UserService} from "../service/user.service";
import {inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/token";

@injectable()
export class UserController{

constructor(@inject(TOKENS.UserService) private readonly UserService:UserService ){

}

uploadFilePicture = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const userId = req.user?.id
        if(!userId) 
            return res.json({message:"Unauthorized",success:false})
        await this.UserService.uploadPrifiePicture(req.file as Express.Multer.File,userId.toString()) 
        res.json({message:'profile picture upload',Success:true})

    }catch(error){
        next(error)
    }
}

generatePresignedUrl = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const {fileName,contentType}= req.body
        const url = await this.UserService.generatePresigned({
            mimetype:contentType,
            originalname:fileName,
        
        })
        res.status(200).json({message:'generate successfully',success:true,data:url})
    }catch(error){
        next(error)
    }

}
deleteProfilePicture = async (req:Request,res:Response,next:NextFunction)=>{
    try{
        const userId = req.user?.id
        if(!userId) 
            return res.json({message:"Unauthorized",success:false})
        const user = await this.UserService.deleteProfilePicture(userId.toString())
        res.json({message:'profile picture deleted successfully',success:true})
    }catch(error){
        next(error)
    }
}
getProfile = async(req:Request,res:Response)=>{
    const user = await this.UserService.getProfile(req.user!.sub)
    res.status(200).json({message:'profile fetched',data:user})
}
updateProfile=async(req:Request,res:Response)=>{
    const user=await this.UserService.updateProfile(req.user!.sub,req.body)
    res.status(200).json({message:'profile updated',data:user})
}

getUserProfile=async(req:Request,res:Response)=>{
    const data = await this.UserService.getUserProfile(req.user!.sub,req.params.id as string)
    res.status(200).json({message:'profile fetched',data})
}
follow=async(req:Request,res:Response)=>{
    await this.UserService.follow(req.user!.sub,req.params.id as string)
    res.status(200).json({message:'folllowed successfully'})
}

unfollow=async(req:Request,res:Response)=>{
    await this.UserService.unFollow(req.user!.sub,req.params.id as string)
    res.status(200).json({message:'unfollowed successfully'})
}

search=async(req:Request,res:Response)=>{
    const data= await this.UserService.searchUsers(req.user!.sub,String(req.query.q ?? ''))
res.status(200).json({message:'search Results',data})
 
}

suggestions=async (req:Request,res:Response)=>{
    const data=await this.UserService.getSuggestion(req.user!.sub)
    res.status(200).json({message:'privacy updated',data})

}
updatePrivacy=async (req:Request,res:Response)=>{
    const data= await this.UserService.updatePrivacy(req.user!.sub,req.body.isPrivate)
    res.status(200).json({message:'Privacy updated',data})
}
createFriendRequest=async(req:Request,res:Response)=>{
    const {friendId}= req.body
    const userId = req.user?.sub
  await this.UserService.createFriendRequest(userId as string ,friendId)
  res.status(200).json({message:"friend request sent "})
}

acceptRequest=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const {requestId}= req.params
        const userId = req.user?.sub
        await this.UserService.acceptRequest(userId as string , requestId as string)
        res.status(200).json({message:"accept request successfully",success:true})
    }catch(error){
        next(error)
    }
}
declineRequest =async(req:Request,res:Response,next:NextFunction)=>{
try{
        const {requestId}= req.params
        const userId = req.user?.sub
        await this.UserService.declineRequest(userId as string , requestId as string)
        res.status(200).json({message:" request declined "})
    }catch(error){
        next(error)
    }
}

blockRequest = async(req:Request,res:Response,next:NextFunction)=>{
  try{
      const {blockedUserId} = req.body
    const userId = req.user?.sub
   await this.UserService.blockRequest(userId as string , blockedUserId as string)
    res.status(200).json({message:"blocked request"})

  }catch(error){
    next(error)
  }
}




}