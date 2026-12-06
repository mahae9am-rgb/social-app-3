import { Schema, Types ,model} from "mongoose";
import { IFriendList } from "../interface/friend.list.interface";

const schema= new Schema<IFriendList>({
    senderId:{type:Schema.Types.ObjectId,ref:"User",required:true},

    friendId:{type:Schema.Types.ObjectId,ref:"User",required:true}

},{
    timestamps:{
        createdAt:true
    }
}
)

export const IFriend= model<IFriendList>("IFrendList",schema)
