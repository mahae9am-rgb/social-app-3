import { inject, injectable } from "tsyringe";
import { s3CloudProvider } from "../../../lib/cloud/init";
import { AppError } from "../../../lib/error/error";
import { ICacheProvider } from "../../pkg/cache/cache.interface";
import { ICloudProvider } from "../../pkg/cloud/cloud.interface";
import {UserRepository } from "../repository/user.repository";
import { PutObjectCommand,DeleteObjectCommand, S3Client } from "@aws-sdk/client-s3"
import { TOKENS } from "../../../lib/di/token";
import { S3CloudProvider } from "../../pkg/cloud/s3.cloud";
import { updateProfileDto } from "../dto";
import { isValidObjectId } from "mongoose";
import { userModel } from "../model/user.model";
import { FriendRequest } from "../repository/request.repository";
import { FriendList } from "../repository/friend.repository";
import { BlockList } from "../repository/block.repository";
import { IFriendRequest } from "../interface/request.interface";


@injectable()
export class UserService{
constructor(@inject(TOKENS.UserRepository) private readonly UserRepository:UserRepository,
             @inject(TOKENS.S3CloudProvider) private readonly cloudProvider:S3CloudProvider,
            @inject(TOKENS.FriendRequestRepository) private readonly FriendRequest:FriendRequest,
       @inject(TOKENS.FriendListRepository) private readonly FriendList:FriendList,
       @inject(TOKENS.BlockListRepository) private readonly BlockList:BlockList,
     @inject(TOKENS.cacheProvider)private readonly cachProvider:ICacheProvider){

}

 uploadPrifiePicture = async(file:Express.Multer.File,userId?:string)=>{
const key = await this.cloudProvider.uploadFile(file,`user/${userId}`)
    await this.UserRepository.update({_id:userId},{profilePicturePath:key})  

}

generatePresigned = async (file:Partial<Express.Multer.File>,userId?:string)=>{
    return await this.cloudProvider.generatePresignedUrl(file,`users/${userId}`)
}

deleteProfilePicture = async (userId:string)=>{
    const user =  await this.UserRepository.getOne({_id:userId})
    if(!user?.profilePicturePath){
        throw new AppError('profile delete Successfully',404)
    }
    await this.cloudProvider.deleteFile(user?.profilePicturePath)
await this.UserRepository.update({_id:userId},{$unset:{profilePicturePath:''}})
}
getProfile = async(userId:string)=>{
    const user = await this.UserRepository.findById(userId)
    if(!user) throw new AppError('user not found',404)
        return user
}

updateProfile = async(userId:string,dto:updateProfileDto)=>{
   const{userName,gender,phoneNumber}=dto
   const updated = await this.UserRepository.update(
    {_id:userId},
    {userName,gender,phoneNumber},
    {new:true}
   )
   if(!updated) throw new AppError('user not found',404)
    const{password,...safeUser} = updated.toObject()
return safeUser
}
getUserProfile=async(myId:string,otherId:string)=>{
 if(!isValidObjectId(otherId)) throw new AppError('invalid user',401)
const other = await this.UserRepository.findById(otherId)
     if(!other) throw new AppError('user not found',401)
    const isFollower=other.followers?.some(id=>id.toString()===myId)
if(other.isPrivate&&myId!==otherId&& !isFollower){
    return {userName:other.userName,isPrivate:true}
}
return other
}

follow=async (myId:string,otherId:string)=>{
    if(myId===otherId) throw new AppError('you canot follow your self',401)
    const other = await this.UserRepository.findById(otherId)
    if(!other) throw new AppError('user not found',401)
     await userModel.updateOne({_id:myId},{$addToSet:{following:otherId}})
    await userModel.updateOne({_id:otherId},{$addToSet:{followers:myId}})
        
}
unFollow=async(myId:string,otherId:string)=>{
    if(!isValidObjectId(otherId)) throw new AppError('invalid user',401)
     await userModel.updateOne({_id:myId},{$pull:{following:otherId}})
    await userModel.updateOne({_id:otherId},{$pull:{followers:myId}})
        
}
searchUsers= async(myId:string,q:string)=>{
    if(!q)throw new AppError('search query is required',400)
        return userModel.find({
    userName:{$regex:q,$options:'i'},
    _id:{$ne:myId}
}).select('userName is private')
}

getSuggestion=async (myId:string)=>{
const me = await this.UserRepository.findById(myId)
if(!me) throw new AppError('user not found',404)
 const exclude=[myId,...(me.following ??[])]   
return userModel.find({id:{$nin:exclude}}).select('userName isPrivate').limit(10)

}
updatePrivacy=async(myId:string,isPrivate:unknown)=>{
    if(typeof isPrivate!=='boolean') throw new AppError('isPrivate must true or false',401)
        const updated = await this.UserRepository.update({_id:myId},{isPrivate},{new:true})
    if(!updated) throw new AppError('user not found',404)
        return {isPrivate:updated.isPrivate}
}

createFriendRequest=async(userId:string,friendId:string)=>{
// check users friend
 const key = `friends:${userId}`
 const isFriend = await this.cachProvider.sIsMembers(key,friendId)
if(isFriend) throw new AppError("already friends",401)
// check if block user
const isBlocked = await this.BlockList.getOne({
    $or:[
        {senderId:userId,blockUserId:friendId},
        {senderId:friendId,blockUserId:userId}
    ]

})
if(isBlocked) throw new AppError("user is blocked",403)

const isRequest = await this.FriendRequest.getOne({
    $or:[
        {senderId:userId,friendId:friendId},
        {senderId:friendId,friendId:userId}
    ]
})
if(isRequest) throw new AppError ("user already send request",403)

 return this.FriendRequest.create({
    senderId:userId,receiverId:friendId
 })  
}

acceptRequest = async(userId:string,requestId:string)=>{
  const friendRequest =   await this.FriendRequest.getOne({_id:requestId})
  if(!friendRequest) throw new AppError("friend request not found",401)
  if(friendRequest.receiverId.toString()!==userId) throw new AppError("not allowed to accept request",403)

    await this.FriendRequest.delete({_id:requestId})
    await this.FriendList.create({senderId:friendRequest.senderId,friendId:userId})
    //set to cache
    const key1= `friends:${userId}`
    const key2 = `friends:${friendRequest.senderId.toString()}`
    await this.cachProvider.sAdd(key1,friendRequest.senderId.toString())
    await this.cachProvider.sAdd(key2,userId)
}

declineRequest=async(userId:string,requestId:string)=>{

  const friendRequest =   await this.FriendRequest.getOne({_id:requestId})
  if(!friendRequest) throw new AppError("friend request not found",401)
  if(friendRequest.receiverId.toString()!==userId) throw new AppError("not allowed to decline request",403)
    await this.FriendRequest.delete({_id:requestId})

}
blockRequest = async(userId:string,blockedUserId:string)=>{

    await this.BlockList.create({senderId:userId,blockUserId:blockedUserId})
    await this.FriendList.delete({
        $or:[
            {senderId:userId,blockeUserId:blockedUserId},
            {senderId:blockedUserId,blockUserId:userId}
        ]
    })

    const key1=`friends:${userId}`
    const key2 = `friends:${blockedUserId}`
    await this.cachProvider.sRem(key1,blockedUserId)
    await this.cachProvider.sRem(key2,userId)

}



















}

