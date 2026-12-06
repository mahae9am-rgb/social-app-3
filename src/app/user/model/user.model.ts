import { HydratedDocument, model,Schema } from "mongoose";
import {IUser} from '../interface/user.interface'
import {Provider,Gender} from '../../auth/enum/auth.enum'
export type userDocument=HydratedDocument<IUser>
export const schema = new Schema<IUser>({
    userName:{
        type:String,
        trim:true,
        required:true,
        minLength:2,
        maxLength:10
    },
    email:{
        type:String,
        trim:true
    },
    password:{
        type:String,
        trim:true,
        required:function(this){return this.provider ===Provider.LOCAL}
        },
    
    provider:{
        type:Number,
        enum:[Provider.LOCAL,Provider.GOOGLE,Provider.FASCEBOOK],
        default:Provider.LOCAL
    },
    gender:{
        type:String,
        default:Gender.MALE,
        enum: Gender
    },
    isVerified:{ 
        type:Boolean,
        default:false
    },
    followers:[{type:Schema.Types.ObjectId,ref:'User'}],
    following:[{type:Schema.Types.ObjectId,ref:'User'}],
    isPrivate:{type:Boolean,default:false},
    profilePicturePath:{
        type:String
    },
    phoneNumber:{
        type:String
    },
   // fcmToken:{
   //     type:String
   // }

})
export const userModel = model<IUser>("User",schema)
