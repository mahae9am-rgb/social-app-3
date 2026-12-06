import { abstractRepository } from "../../../lib/db/acbstract.repository";
import { IFriendList } from "../interface/friend.list.interface";
import { IFriend } from "../model/friend.model";

export class FriendList extends abstractRepository<IFriendList>{

    constructor(){
        super(IFriend)
    }
}