import { abstractRepository } from "../../../lib/db/acbstract.repository"
import { IBlockList } from "../interface/block.list.interface"
import { IBlock } from "../model/block.model"


export class BlockList extends abstractRepository<IBlockList>{

    constructor(){
        super(IBlock)
    }
}