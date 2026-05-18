import { LightningElement, wire }
from 'lwc';

import {
    subscribe,
    unsubscribe,
    MessageContext
}
from 'lightning/messageService';

import NOTIFICATION_CHANNEL
from '@salesforce/messageChannel/NotificationChannel__c';

export default class NotificationDetail
extends LightningElement {

    subscription = null;

    @wire(MessageContext)
    messageContext;

    connectedCallback() {

        this.subscribeChannel();
    }

    disconnectedCallback() {

        unsubscribe(this.subscription);
    }

    subscribeChannel() {

        this.subscription = subscribe(
            this.messageContext,
            NOTIFICATION_CHANNEL,
            (message) => {

                console.log(message.recordId);
            }
        );
    }
}