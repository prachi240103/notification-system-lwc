public with sharing class NotificationController {

    @AuraEnabled(cacheable=true)
    public static List<Notification__c> getNotifications() {

        return [
            SELECT Id,
                   Title__c,
                   Message__c,
                   Read__c,
                   Status__c,
                   CreatedDate
            FROM Notification__c
            ORDER BY CreatedDate DESC
        ];
    }

    @AuraEnabled
    public static Notification__c getNotificationById(Id recordId) {

        return [
            SELECT Id,
                   Title__c,
                   Message__c,
                   Read__c,
                   Status__c
            FROM Notification__c
            WHERE Id = :recordId
            LIMIT 1
        ];
    }

    @AuraEnabled
    public static void markAsRead(Id recordId) {

        Notification__c notif = [
            SELECT Id,
                   Read__c,
                   Status__c
            FROM Notification__c
            WHERE Id = :recordId
            LIMIT 1
        ];

        notif.Read__c = true;
        notif.Status__c = 'Read';

        update notif;
    }

    @AuraEnabled
    public static void createNotification(
        String title,
        String message
    ) {

        Notification__c notif = new Notification__c();

        notif.Title__c = title;
        notif.Message__c = message;
        notif.Read__c = false;
        notif.Status__c = 'New';

        insert notif;
    }
}