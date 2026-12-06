import { Schema, Types ,model} from "mongoose";
import { IBlockList } from "../interface/block.list.interface";

const schema= new Schema<IBlockList>({
    senderId:{type:Schema.Types.ObjectId,ref:"User",required:true},

    blockUserId:{type:Schema.Types.ObjectId,ref:"User",required:true}

},{
    timestamps:{
        createdAt:true
    }
}
)

export const IBlock = model<IBlockList>("IBlockList",schema)
