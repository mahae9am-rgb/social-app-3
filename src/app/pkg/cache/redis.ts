import Redis from "ioredis";
import {ICacheProvider} from './cache.interface.js'

export interface IRedisConfig{
host:string,
port:number,
username?:string,
password?:string
}
 export class RedisCacheProvider implements ICacheProvider {
     private client :Redis

    constructor(config:IRedisConfig){
        this.client = new Redis({
            host:config.host,
            port:config.port,
            password:config.password,
            username:config.username,
            lazyConnect:true,
            maxRetriesPerRequest:1,
            retryStrategy: () => null
        })
        this.client.on('error',(err)=> console.log("redis fail server:",err.message))
        this.client.connect().catch(err=>console.log('fail to connect to redis:',err.message))
    }
async set(key:string,value:string,ttl:number){
    try{
         return  await  this.client.set(key,value,"EX",ttl)
    }catch(error){
    return null}
    }
async get(key:string){
    try{

        return await  this.client.get(key)
    }catch(error){
    return null
}
}
async del(key:string) {
        try{
            return await this.client.del(key)
    }catch(error){
        return null
    }
 
        }
async ttl(key:string){try{
    
    return await this.client.ttl(key)
 }catch(error){
    return -1
 }
}
 async sAdd(key: string, value: string): Promise<number> {
    return await this.client.sadd(key,value)
 }
async sRem(key: string, value: string): Promise<number> {
     return await this.client.srem(key,value)
}
async sMembers(key: string): Promise<string[]> {
   return await this.client.smembers(key)
}
async sIsMembers(key: string, value: string): Promise<number> {
   return  await this.client.sismember(key,value)
}

}