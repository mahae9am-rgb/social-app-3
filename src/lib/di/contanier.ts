import { container } from "tsyringe";
import {UserService} from "../../app/user/service/user.service"
import {UserRepository} from "../../app/user/repository/user.repository";
import {UserController} from "../../app/user/controller/user.controller";
import { TOKENS } from "./token";
import { env } from "../config/env";

import { S3CloudProvider } from "../../app/pkg/cloud/s3.cloud";
import { s3CloudProvider } from "../cloud/init";
import { NodemailerProvider } from "../../app/pkg/email/nodemailer";
import { AuthService } from "../../app/auth/service/auth.service";
import { cacheProvider } from "../cahce/init";
import { PostService } from "../../app/post/service/post.service";
import { PostRepository } from "../../app/post/repository/post.repository";
import { PostController } from "../../app/post/controller/post.controller";
import { AuthController } from "../../app/auth/controller/auth.controller";
import { CommentRepository } from "../../app/comment/repository/comment.repository";
import { CommentService } from "../../app/comment/service/comment.service";
import { CommentController } from "../../app/comment/contoller/comment.controller";
import { FriendRequest } from "../../app/user/repository/request.repository";
import { FriendList } from "../../app/user/repository/friend.repository";
import { BlockList } from "../../app/user/repository/block.repository";

container.registerSingleton<UserService>(TOKENS.UserService,UserService)
container.registerSingleton(TOKENS.PostService,PostService)
container.registerSingleton(TOKENS.CommentService,CommentService)
container.registerSingleton(TOKENS.AuthService,AuthService)


container.registerSingleton(TOKENS.UserRepository,UserRepository)
container.registerSingleton(TOKENS.PostRepository,PostRepository)
container.registerSingleton(TOKENS.CommentRepository,CommentRepository)

container.registerSingleton(TOKENS.AuthController,AuthController)
container.registerSingleton<UserController>(TOKENS.UserController,UserController)
 container.registerSingleton<PostController>(TOKENS.PostController,PostController)
container.registerSingleton(TOKENS.CommentController,CommentController),
container.registerSingleton(TOKENS.FriendRequestRepository,FriendRequest)
container.registerSingleton(TOKENS.FriendListRepository,FriendList)
container.registerSingleton(TOKENS.BlockListRepository,BlockList)



container.registerInstance(TOKENS.S3CloudProvider,s3CloudProvider)
container.registerInstance(TOKENS.cacheProvider,cacheProvider)

const mailProvider = new NodemailerProvider({
    host: env.mail.host,
    port: env.mail.port,
    user: env.mail.user,
    pass: env.mail.pass,
    fromEmail: env.mail.fromEmail,
})

container.registerInstance(TOKENS.NodemailerProvider, mailProvider)

export default container