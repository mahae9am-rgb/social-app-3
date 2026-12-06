import { Schema, Types ,model} from "mongoose";
import { IFriendRequest } from "../interface/request.interface";

const schema= new Schema<IFriendRequest>({
    senderId:{type:Schema.Types.ObjectId,ref:"User",required:true},

    receiverId:{type:Schema.Types.ObjectId,ref:"User",required:true}

},{
    timestamps:{
        createdAt:true
    }
}
)

export const IRequest = model<IFriendRequest>("IFrendRequest",schema)
