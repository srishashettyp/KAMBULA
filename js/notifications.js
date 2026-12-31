
import { PushNotifications } from '@capacitor/push-notifications';

const startPushNotifications = async () => {
    try {
        // Listen for successful registration
        await PushNotifications.addListener('registration', token => {
            console.log('KAMBALA FCM Token:', token.value);
        });

        // Listen for registration errors
        await PushNotifications.addListener('registrationError', error => {
            console.error('Push registration error:', error);
        });

        // Listen for incoming notifications
        await PushNotifications.addListener('pushNotificationReceived', notification => {
            console.log('KAMBALA Notification:', notification);
        });

        // Listen when a notification is tapped
        await PushNotifications.addListener('pushNotificationActionPerformed', action => {
            console.log('Notification opened:', action.notification);
        });

        // Check notification permission
        let permission = await PushNotifications.checkPermissions();

        if (permission.receive === 'prompt') {
            permission = await PushNotifications.requestPermissions();
        }

        if (permission.receive !== 'granted') {
            console.log('Notification permission not granted');
            return;
        }

        // Register device with Firebase Cloud Messaging
        await PushNotifications.register();

    } catch (error) {
        console.error('KAMBALA push setup failed:', error);
    }
};

if (window.Capacitor?.isNativePlatform()) {
    startPushNotifications();
}
