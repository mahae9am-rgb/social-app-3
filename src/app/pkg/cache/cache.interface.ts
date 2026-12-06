
export interface ICacheProvider {
    get(key:string):Promise<string|null>
    set(key:string,value:string,ttl:number):Promise<string|null>
    del(key:string):Promise<number|null>
    ttl(key:string):Promise<number>
    sAdd(key:string,value:string):Promise<number>
    sRem(key:string,value:string):Promise<number>
    sMembers(key:string):Promise<string[]>
    sIsMembers(key:string,value:string):Promise<number>

}



