import { LightningElement, wire }
from 'lwc';

import getNotifications
from '@salesforce/apex/NotificationController.getNotifications';

import {
    publish,
    MessageContext
}
from 'lightning/messageService';

import NOTIFICATION_CHANNEL
from '@salesforce/messageChannel/NotificationChannel__c';

export default class NotificationList
extends LightningElement {

    notifications;

    @wire(MessageContext)
    messageContext;

    @wire(getNotifications)
    wiredNotifications({ data }) {

        if(data) {

            this.notifications = data;
        }
    }

    handleView(event) {

        const recordId =
            event.target.dataset.id;

        publish(
            this.messageContext,
            NOTIFICATION_CHANNEL,
            {
                recordId: recordId
            }
        );
    }
}