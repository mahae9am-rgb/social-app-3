import { abstractRepository } from "../../../lib/db/acbstract.repository";
import { IFriendRequest } from "../interface/request.interface";
import { IRequest } from "../model/request.model";

export class FriendRequest extends abstractRepository<IFriendRequest>{

    constructor(){
        super(IRequest)
    }
}