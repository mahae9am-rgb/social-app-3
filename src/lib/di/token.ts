import { FriendRequest } from "../../app/user/repository/request.repository";

export const TOKENS ={
    UserService:Symbol("UserService"),
    PostService:Symbol("PostService"),
    CommentService:Symbol("CommentService"),
    AuthService:Symbol("AuthService"),

    UserRepository:Symbol("UserRepository"),
    PostRepository:Symbol("PostRepository"),
    CommentRepository:Symbol("CommentRepository"),
    AuthRepository:Symbol("AuthRepository"),

    UserController:Symbol("UserController"),
    PostController: Symbol("PostController"),
    CommentController:Symbol("CommentController"),
    AuthController:Symbol("AuthController"),
    FriendRequestRepository:Symbol("FriendRequestRepository"),
    FriendListRepository:Symbol("FriendListRepository"),
    BlockListRepository:Symbol("BlockListRepository"),





    S3CloudProvider:Symbol("S3CloudProvider"),
    NodemailerProvider:Symbol("NodemailerProvider"),
    FirebaceProvider:Symbol("FirebaceProvider"),
    cacheProvider:Symbol("cacheProvider")

    





}