import { Router } from "express";
import { multerUploadSingleFile } from "../../lib/media/multer";
import  { UserController }  from "./controller/user.controller";
import { authGuard } from "../../lib/guard/auth.guard";
import { container } from "tsyringe";
import { TOKENS } from "../../lib/di/token";

export const userController= container.resolve<UserController>(TOKENS.UserController)
export const router = Router()

router.post('/users/profile',multerUploadSingleFile('pp'),userController.uploadFilePicture)
router.get('/profile',authGuard,userController.getProfile)
router.patch('/profile',authGuard,userController.updateProfile)

router.get('/:id',authGuard,userController.getProfile)
router.patch('/profile',authGuard,userController.getProfile)
router.patch('/privacy',authGuard,userController.updatePrivacy)
router.get('/search',authGuard,userController.search)
router.get('/suggestions',authGuard,userController.suggestions)

router.post('/:id/follow',authGuard,userController.follow)
router.delete('/:id/follow',authGuard,userController.unfollow)
router.get('/:id',authGuard,userController.getUserProfile)

router.post('/create-friend-request',authGuard,userController.createFriendRequest)
router.post('/accept-friend-request/:requestId',authGuard,userController.acceptRequest)
router.post('/decline-friend-request/:requestId',authGuard,userController.declineRequest)
router.post('/block-friend-Request',authGuard,userController.blockRequest)