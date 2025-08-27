import messaging from '@react-native-firebase/messaging';
import { Platform, Alert } from 'react-native';
import notifee from '@notifee/react-native';

export const requestNotificationPermission = async () => {
  try {
    if (Platform.OS === 'ios') {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;
      
      await notifee.requestPermission();
      
      return enabled;
    } else {
      await notifee.requestPermission();
      return true;
    }
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return false;
  }
};

export const registerForPushNotifications = async (userId) => {
  try {
    if (!messaging().isDeviceRegisteredForRemoteMessages) {
      await messaging().registerDeviceForRemoteMessages();
    }

    const token = await messaging().getToken();
    console.log('==========================================');
    console.log('YOUR FCM TOKEN IS:');
    console.log(token);
    console.log('==========================================');

    const unsubscribeTokenRefresh = messaging().onTokenRefresh(async (newToken) => {
      console.log('FCM token refreshed:', newToken);
    });

    return { token, unsubscribeTokenRefresh };
  } catch (error) {
    console.error('Error registering for push notifications:', error);
    throw error;
  }
};

export const setupNotificationHandlers = () => {
  try {
    const unsubscribeForeground = messaging().onMessage(async remoteMessage => {
      console.log('Notification received in foreground:', remoteMessage);
      if (remoteMessage.notification) {
        Alert.alert(
          remoteMessage.notification.title || 'New Notification',
          remoteMessage.notification.body || 'You have a new message',
          [{ text: 'OK' }]
        );
      }
    });

    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('Notification caused app to open from background:', remoteMessage);
      if (remoteMessage.data?.cardId) {
        console.log('Navigate to card:', remoteMessage.data.cardId);
      }
    });

    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log('Notification caused app to open from quit state:', remoteMessage);
          if (remoteMessage.data?.cardId) {
            console.log('Navigate to card:', remoteMessage.data.cardId);
          }
        }
      });

    return unsubscribeForeground;
  } catch (error) {
    console.error('Error setting up notification handlers:', error);
  }
};
