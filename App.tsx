import React, { useState, useEffect } from 'react';
import { StyleSheet, Alert } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import notifee from '@notifee/react-native';
import SimpleStampCard from './components/SimpleStampCard';
import { requestNotificationPermission, registerForPushNotifications, setupNotificationHandlers } from './services/pushNotificationService';

export default function App() {
  const userId = 'user1';
  const [stampsCollected, setStampsCollected] = useState(2);
  const totalStamps = 9;

  const loyaltyCardData = {
    businessName: 'Cafe Shop',
    phoneNumber: '+971 55 234 5678',
    socialHandle: '@cafeshop',
    userId: userId,
    cardId: 'card1',
    totalStamps: totalStamps,
    rewardText: 'Complete the Following Stamp card and Get 50% off',
    qrCodeImage: require('./components/assets/qrcode.png')
  };

  const addStampAndNotify = async () => {
    if (stampsCollected < totalStamps) {
      const newStampCount = stampsCollected + 1;
      setStampsCollected(newStampCount);

      try {
        await notifee.requestPermission();

        const channelId = await notifee.createChannel({
          id: 'stamp_notifications',
          name: 'Stamp Notifications',
          importance: 4, 
        });

        const isComplete = newStampCount === totalStamps;
        const title = isComplete ? 'Card Complete! 🎉' : 'Stamp Added! ⭐';
        const body = isComplete 
          ? 'Congratulations! Your loyalty card is complete. Claim your 50% discount!'
          : `You now have ${newStampCount}/${totalStamps} stamps. ${totalStamps - newStampCount} more to go!`;

        await notifee.displayNotification({
          title,
          body,
          android: {
            channelId,
            smallIcon: 'ic_launcher',
            pressAction: {
              id: 'default',
            },
            style: {
              type: 1, 
              text: body,
            },
          },
          ios: {
            sound: 'default',
            categoryId: 'stamp_category',
          },
        });

        Alert.alert(
          isComplete ? 'Congratulations! 🎉' : 'Success! ⭐', 
          isComplete 
            ? 'Your loyalty card is now complete! You can claim your 50% discount.'
            : `Stamp added successfully! You now have ${newStampCount}/${totalStamps} stamps.`,
          [{ text: 'OK' }]
        );

        console.log(`Stamp added! Total stamps: ${newStampCount}/${totalStamps}`);

      } catch (error) {
        console.error('Error showing notification:', error);
        Alert.alert('Error', 'Failed to send notification, but stamp was added!');
      }
    } else {
      Alert.alert(
        'Card Complete! 🎉', 
        'All stamps have been collected. Time to claim your 50% discount!',
        [{ text: 'OK' }]
      );
    }
  };

  useEffect(() => {
    const initializePushNotifications = async () => {
      try {
        const hasPermission = await requestNotificationPermission();
        if (hasPermission) {
          await registerForPushNotifications(userId);
          setupNotificationHandlers();
        } else {
          Alert.alert(
            'Notification Permission',
            'Push notifications are disabled. You won\'t receive updates when stamps are added.',
            [{ text: 'OK' }]
          );
        }
      } catch (error) {
        console.error('Error initializing push notifications:', error);
      }
    };

    initializePushNotifications();
  }, [userId]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <SimpleStampCard
          businessName={loyaltyCardData.businessName}
          phoneNumber={loyaltyCardData.phoneNumber}
          socialHandle={loyaltyCardData.socialHandle}
          stampsCollected={stampsCollected}
          totalStamps={loyaltyCardData.totalStamps}
          rewardText={loyaltyCardData.rewardText}
          qrCodeImage={loyaltyCardData.qrCodeImage}
          onAddStamp={addStampAndNotify}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
});
