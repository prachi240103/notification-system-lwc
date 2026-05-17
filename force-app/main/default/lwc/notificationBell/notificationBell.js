import { LightningElement, wire } from 'lwc';

import getNotifications
from '@salesforce/apex/NotificationController.getNotifications';

export default class NotificationBell
extends LightningElement {

    unreadCount = 0;

    @wire(getNotifications)
    wiredNotifications({ data }) {

        if(data) {

            this.unreadCount =
                data.filter(item => !item.Read__c).length;
        }
    }
}