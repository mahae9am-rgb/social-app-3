import { Types } from "mongoose";

export interface IFriendList{
    senderId:string | Types.ObjectId
    friendId:string | Types.ObjectId
    createdAt:Date
}