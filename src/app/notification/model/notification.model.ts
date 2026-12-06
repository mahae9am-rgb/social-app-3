import { Schema,Types ,model} from "mongoose";
import { INotification, NotificationType } from "../interface/notification.interface";


const schema = new Schema<INotification>({
   recipient_id:{type:Schema.Types.ObjectId, ref:"User",required:true,index:true},
    senderId:{type:Schema.Types.ObjectId, ref:"User",required:true},
    type:{type:String,enum:Object.values(NotificationType),required:true},
    targetId: { type: Schema.Types.ObjectId, required: true },
    isRead:{type:Boolean,default:false}
},  { timestamps: { createdAt: "created_at", updatedAt: false } }

)
export const NotificationModel = model<INotification>("Notification", schema);