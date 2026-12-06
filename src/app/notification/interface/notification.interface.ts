import { Types } from "mongoose";

export enum NotificationType {
  FRIEND_REQUEST = "friend_request",
  ACCEPT_REQUEST = "accept_request",
  LIKE = "like",
  COMMENT = "comment",
}

export interface INotification{
  _id:Types.ObjectId
  senderId:Types.ObjectId
  targetId:Types.ObjectId
  isRead:Boolean
  recipient_id:Types.ObjectId
  type:  NotificationType
  createdAt:Date

}