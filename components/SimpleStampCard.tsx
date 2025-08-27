import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

type SimpleStampCardProps = {
  businessName: string;
  phoneNumber: string;
  socialHandle: string;
  stampsCollected: number;
  totalStamps: number;
  rewardText: string;
  qrCodeImage?: any;
  onAddStamp: () => void; 
};

export default function SimpleStampCard({
  businessName,
  phoneNumber,
  socialHandle,
  stampsCollected,
  totalStamps,
  rewardText,
  qrCodeImage,
  onAddStamp,
}: SimpleStampCardProps) {
  const stampsArray = Array.from({ length: totalStamps }, (_, index) => index < stampsCollected);

  return (
    <View style={styles.cardContainer}>
      <View style={styles.cardContent}>
        <View style={styles.leftSection}>
          <Text style={styles.title}>Loyalty{"\n"}Card</Text>
          <View style={styles.businessInfo}>
            <Text style={styles.businessName}>{businessName}</Text>
            <Text style={styles.phoneNumber}>{phoneNumber}</Text>
            <Text style={styles.socialHandle}>{socialHandle}</Text>
          </View>
        </View>

        <View style={styles.rightSection}>
          {qrCodeImage && <Image source={qrCodeImage} style={styles.qrCode} />}
          
          <View style={styles.stampsGrid}>
            {Array.from({ length: 3 }).map((_, rowIndex) => (
              <View key={rowIndex} style={styles.stampsRow}>
                {stampsArray.slice(rowIndex * 3, (rowIndex + 1) * 3).map((filled, colIndex) => (
                  <View
                    key={colIndex}
                    style={[styles.stamp, filled ? styles.stampFilled : styles.stampEmpty]}
                  >
                    {filled && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                ))}
              </View>
            ))}
          </View>
        </View>
      </View>

      <Text style={styles.rewardText}>{rewardText}</Text>
      <TouchableOpacity 
        style={[
          styles.addStampButton, 
          stampsCollected >= totalStamps && styles.addStampButtonDisabled
        ]} 
        onPress={onAddStamp}
        disabled={stampsCollected >= totalStamps}
      >
        <Text style={styles.addStampButtonText}>
          {stampsCollected >= totalStamps ? 'Card Complete! 🎉' : 'Add Stamp ➕'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#4A7C59',
    borderRadius: 12,
    marginVertical: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
    paddingBottom: 20,
  },
  cardContent: {
    backgroundColor: '#E8F5E8',
    margin: 20,
    marginBottom: 10,
    borderRadius: 8,
    padding: 20,
    flexDirection: 'row',
    minHeight: 200,
  },
  leftSection: {
    flex: 1,
    justifyContent: 'space-between',
    paddingRight: 20,
  },
  rightSection: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2D5A3D',
    lineHeight: 36,
  },
  businessInfo: {
    marginTop: 20,
  },
  businessName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D5A3D',
    marginBottom: 4,
  },
  phoneNumber: {
    fontSize: 14,
    color: '#2D5A3D',
    marginBottom: 2,
  },
  socialHandle: {
    fontSize: 14,
    color: '#2D5A3D',
  },
  stampsGrid: {
    alignItems: 'center',
    marginVertical: 10,
  },
  stampsRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  stamp: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginHorizontal: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stampFilled: {
    backgroundColor: '#2D5A3D',
  },
  stampEmpty: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#2D5A3D',
  },
  checkmark: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  rewardText: {
    fontSize: 11,
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '500',
    marginTop: 15,
    lineHeight: 14,
    maxWidth: 140,
    alignSelf: 'center',
  },
  qrCode: {
    width: 120,
    height: 120,
    backgroundColor: 'white',
    borderRadius: 10,
    marginBottom: 8,
  },
  addStampButton: {
    backgroundColor: '#2D5A3D',
    marginHorizontal: 20,
    marginTop: 10,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  addStampButtonDisabled: {
    backgroundColor: '#8B9B8C',
  },
  addStampButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
