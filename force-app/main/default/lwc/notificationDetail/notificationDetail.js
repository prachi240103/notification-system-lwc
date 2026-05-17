import { LightningElement, wire, track }
from 'lwc';

import {
    subscribe,
    unsubscribe,
    MessageContext
} from 'lightning/messageService';

import NOTIFICATION_CHANNEL
from '@salesforce/messageChannel/NotificationChannel__c';

import getNotificationById
from '@salesforce/apex/NotificationController.getNotificationById';

import markAsRead
from '@salesforce/apex/NotificationController.markAsRead';

import { ShowToastEvent }
from 'lightning/platformShowToastEvent';

export default class NotificationDetail
extends LightningElement {

    subscription = null;

    recordId;

    @track notification;

    @wire(MessageContext)
    messageContext;

    connectedCallback() {

        console.log('Detail Component Loaded');

        this.subscribeToMessageChannel();
    }

    disconnectedCallback() {

        unsubscribe(this.subscription);

        this.subscription = null;
    }

    subscribeToMessageChannel() {

        if (!this.subscription) {

            this.subscription = subscribe(
                this.messageContext,
                NOTIFICATION_CHANNEL,
                (message) => this.handleMessage(message)
            );
        }
    }

    handleMessage(message) {

        console.log('Message Received:', message);

        this.recordId = message.recordId;

        this.loadNotification();
    }

    async loadNotification() {

        try {

            const result =
                await getNotificationById({
                    recordId: this.recordId
                });

            console.log('Notification Data:', result);

            this.notification = result;

        } catch(error) {

            console.error('Error:', error);
        }
    }

    async markRead() {

        try {

            await markAsRead({
                recordId: this.recordId
            });

            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Notification marked as read',
                    variant: 'success'
                })
            );

        } catch(error) {

            console.error(error);
        }
    }
}