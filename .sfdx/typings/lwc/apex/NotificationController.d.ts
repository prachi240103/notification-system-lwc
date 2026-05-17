declare module "@salesforce/apex/NotificationController.getNotifications" {
  export default function getNotifications(): Promise<any>;
}
declare module "@salesforce/apex/NotificationController.getNotificationById" {
  export default function getNotificationById(param: {recordId: any}): Promise<any>;
}
declare module "@salesforce/apex/NotificationController.markAsRead" {
  export default function markAsRead(param: {recordId: any}): Promise<any>;
}
declare module "@salesforce/apex/NotificationController.createNotification" {
  export default function createNotification(param: {title: any, message: any}): Promise<any>;
}
