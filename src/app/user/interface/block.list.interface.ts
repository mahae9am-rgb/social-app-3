import { Types } from "mongoose";

export interface IBlockList{
    senderId:string | Types.ObjectId
    blockUserId:string | Types.ObjectId
    createdAt:Date
}