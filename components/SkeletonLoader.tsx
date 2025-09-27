import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

interface SkeletonLoaderProps {
  height?: number;
  width?: number | string;
  borderRadius?: number;
  style?: any;
}

export function SkeletonItem({
  height = 20,
  width = '100%',
  borderRadius = 4,
  style,
}: SkeletonLoaderProps) {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const shimmerAnimation = Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      })
    );
    shimmerAnimation.start();

    return () => {
      shimmerAnimation.stop();
      shimmerAnimation.reset();
    };
  }, [shimmerAnim]);

  const translateX = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-screenWidth, typeof width === 'string' ? screenWidth : Math.min(width, screenWidth)],
  });

  return (
    <View
      style={[
        styles.skeleton,
        {
          height,
          width,
          borderRadius,
        },
        style,
      ]}>
      <Animated.View
        style={[
          styles.shimmer,
          {
            transform: [{ translateX }],
          },
        ]}
      />
    </View>
  );
}

SkeletonItem.displayName = 'SkeletonItem';

export function CustomerCardSkeleton() {
  return (
    <View style={styles.customerCard}>
      <View style={styles.customerCardContent}>
        <SkeletonItem height={50} width={50} borderRadius={25} />
        <View style={styles.customerInfo}>
          <SkeletonItem height={18} width="60%" />
          <SkeletonItem height={14} width="40%" style={{ marginTop: 8 }} />
        </View>
        <View style={styles.customerBalance}>
          <SkeletonItem height={16} width={60} />
          <SkeletonItem height={20} width={20} borderRadius={10} style={{ marginTop: 4 }} />
        </View>
      </View>
    </View>
  );
}

CustomerCardSkeleton.displayName = 'CustomerCardSkeleton';

export function TransactionCardSkeleton() {
  return (
    <View style={styles.transactionCard}>
      <View style={styles.transactionContent}>
        <SkeletonItem height={16} width="30%" />
        <SkeletonItem height={14} width="50%" style={{ marginTop: 8 }} />
        <View style={styles.transactionAmount}>
          <SkeletonItem height={18} width={80} />
          <SkeletonItem height={14} width={60} style={{ marginTop: 4 }} />
        </View>
      </View>
    </View>
  );
}

TransactionCardSkeleton.displayName = 'TransactionCardSkeleton';

export function ProfileHeaderSkeleton() {
  return (
    <View style={styles.profileHeader}>
      <SkeletonItem height={80} width={80} borderRadius={40} />
      <SkeletonItem height={24} width="50%" style={{ marginTop: 16 }} />
      <SkeletonItem height={16} width="30%" style={{ marginTop: 8 }} />

      <View style={styles.statsContainer}>
        {[1, 2, 3].map((_, index) => (
          <View key={index} style={styles.statItem}>
            <SkeletonItem height={20} width={40} />
            <SkeletonItem height={12} width={60} style={{ marginTop: 4 }} />
          </View>
        ))}
      </View>
    </View>
  );
}

ProfileHeaderSkeleton.displayName = 'ProfileHeaderSkeleton';

export function DashboardCardSkeleton() {
  return (
    <View style={styles.dashboardCard}>
      <View style={styles.cardHeader}>
        <SkeletonItem height={20} width={20} borderRadius={10} />
        <SkeletonItem height={18} width="60%" style={{ marginLeft: 12 }} />
      </View>
      <SkeletonItem height={32} width="40%" style={{ marginTop: 16 }} />
      <SkeletonItem height={14} width="30%" style={{ marginTop: 8 }} />
    </View>
  );
}

DashboardCardSkeleton.displayName = 'DashboardCardSkeleton';

export function ProfileEditSkeleton() {
  return (
    <View style={styles.profileEditContainer}>
      {/* Header Skeleton */}
      <View style={styles.profileEditHeader}>
        <View style={styles.backButtonSkeleton} />
        <View style={styles.headerContentSkeleton}>
          <View style={styles.headerTitleSkeleton} />
          <View style={styles.headerSubtitleSkeleton} />
        </View>
      </View>

      {/* Profile Info Section */}
      <View style={styles.sectionSkeleton}>
        <View style={styles.sectionTitleSkeleton} />
        <View style={styles.profileCardSkeleton}>
          <View style={styles.profileHeaderSkeleton}>
            <View style={styles.profileAvatarSkeleton} />
            <View style={styles.profileDetailsSkeleton}>
              <View style={styles.profileNameSkeleton} />
              <View style={styles.profileBusinessSkeleton} />
            </View>
          </View>
          <View style={styles.statsContainerSkeleton}>
            {[1, 2, 3].map((_, index) => (
              <View key={index} style={styles.statItemSkeleton}>
                <View style={styles.statValueSkeleton} />
                <View style={styles.statLabelSkeleton} />
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Basic Info Section */}
      <View style={styles.sectionSkeleton}>
        <View style={styles.sectionTitleSkeleton} />
        <View style={styles.inputContainerSkeleton}>
          <View style={styles.inputLabelSkeleton} />
          <View style={styles.textInputSkeleton} />
        </View>
        <View style={styles.inputContainerSkeleton}>
          <View style={styles.inputLabelSkeleton} />
          <View style={styles.textInputSkeleton} />
        </View>
        <View style={styles.inputContainerSkeleton}>
          <View style={styles.inputLabelSkeleton} />
          <View style={styles.textInputSkeleton} />
        </View>
      </View>

      {/* Business Info Section */}
      <View style={styles.sectionSkeleton}>
        <View style={styles.sectionTitleSkeleton} />
        <View style={styles.inputContainerSkeleton}>
          <View style={styles.inputLabelSkeleton} />
          <View style={styles.textInputSkeleton} />
        </View>
        <View style={styles.inputContainerSkeleton}>
          <View style={styles.inputLabelSkeleton} />
          <View style={styles.textAreaSkeleton} />
        </View>
        <View style={styles.inputContainerSkeleton}>
          <View style={styles.inputLabelSkeleton} />
          <View style={styles.textInputSkeleton} />
        </View>
      </View>

      {/* Settings Section */}
      <View style={styles.sectionSkeleton}>
        <View style={styles.sectionTitleSkeleton} />
        <View style={styles.settingItemSkeleton}>
          <View style={styles.settingInfoSkeleton}>
            <View style={styles.settingLabelSkeleton} />
            <View style={styles.settingDescriptionSkeleton} />
          </View>
          <View style={styles.switchSkeleton} />
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsSkeleton}>
        <View style={styles.saveButtonSkeleton} />
        <View style={styles.cancelButtonSkeleton} />
      </View>
    </View>
  );
}

ProfileEditSkeleton.displayName = 'ProfileEditSkeleton';

export function TransactionSkeleton() {
  return (
    <View style={styles.transactionContainer}>
      {/* Header Skeleton */}
      <View style={styles.transactionHeader}>
        <View style={styles.backButtonSkeleton} />
        <View style={styles.avatarContainerSkeleton}>
          <View style={styles.userAvatarSkeleton} />
        </View>
        <View style={styles.userInfoContainerSkeleton}>
          <View style={styles.userNameSkeleton} />
          <View style={styles.userMobileSkeleton} />
        </View>
        <View style={styles.dropdownButtonSkeleton} />
      </View>

      {/* Customer Card Skeleton */}
      <View style={styles.customerCardSkeleton}>
        <View style={styles.customerCardContent}>
          <View style={styles.customerAvatarSkeleton} />
          <View style={styles.customerInfoSkeleton}>
            <View style={styles.customerNameSkeleton} />
            <View style={styles.customerPhoneSkeleton} />
          </View>
          <View style={styles.customerBalanceSkeleton}>
            <View style={styles.balanceValueSkeleton} />
            <View style={styles.balanceLabelSkeleton} />
          </View>
        </View>
      </View>

      {/* Form Container Skeleton */}
      <View style={styles.formContainerSkeleton}>
        <View style={styles.inputRowSkeleton}>
          <View style={styles.inputColumnSkeleton}>
            <View style={styles.inputLabelSkeleton} />
            <View style={styles.inputFieldSkeleton} />
          </View>
          <View style={styles.inputColumnSkeleton}>
            <View style={styles.inputLabelSkeleton} />
            <View style={styles.inputFieldSkeleton} />
          </View>
        </View>
        
        <View style={styles.noteContainerSkeleton}>
          <View style={styles.inputLabelSkeleton} />
          <View style={styles.noteFieldSkeleton} />
        </View>
      </View>

      {/* Calculator Keyboard Skeleton */}
      <View style={styles.calculatorSkeleton}>
        <View style={styles.calculatorRowSkeleton}>
          {[1, 2, 3].map((_, index) => (
            <View key={index} style={styles.calculatorButtonSkeleton} />
          ))}
        </View>
        <View style={styles.calculatorRowSkeleton}>
          {[1, 2, 3].map((_, index) => (
            <View key={index} style={styles.calculatorButtonSkeleton} />
          ))}
        </View>
        <View style={styles.calculatorRowSkeleton}>
          {[1, 2, 3].map((_, index) => (
            <View key={index} style={styles.calculatorButtonSkeleton} />
          ))}
        </View>
        <View style={styles.calculatorRowSkeleton}>
          <View style={styles.calculatorButtonSkeleton} />
          <View style={styles.calculatorButtonSkeleton} />
          <View style={styles.calculatorButtonSkeleton} />
        </View>
      </View>

      {/* Action Buttons Skeleton */}
      <View style={styles.actionButtonsSkeleton}>
        <View style={styles.submitButtonSkeleton} />
      </View>
    </View>
  );
}

TransactionSkeleton.displayName = 'TransactionSkeleton';

export function CustomerEditSkeleton() {
  return (
    <View style={styles.customerEditContainer}>
      {/* Header Skeleton */}
      <View style={styles.customerEditHeader}>
        <View style={styles.backButtonSkeleton} />
        <View style={styles.headerContentSkeleton}>
          <View style={styles.headerTitleSkeleton} />
        </View>
        <View style={styles.headerSpacer} />
      </View>

      {/* Current Status Section */}
      <View style={styles.sectionSkeleton}>
        <View style={styles.sectionTitleSkeleton} />
        <View style={styles.statusCardSkeleton}>
          <View style={styles.statusHeaderSkeleton}>
            <View style={styles.statusAvatarSkeleton} />
            <View style={styles.statusInfoSkeleton}>
              <View style={styles.statusNameSkeleton} />
              <View style={styles.statusPhoneSkeleton} />
            </View>
          </View>
          <View style={styles.balanceContainerSkeleton}>
            <View style={styles.balanceValueSkeleton} />
            <View style={styles.balanceLabelSkeleton} />
          </View>
        </View>
      </View>

      {/* Type Selector Section */}
      <View style={styles.sectionSkeleton}>
        <View style={styles.sectionTitleSkeleton} />
        <View style={styles.typeButtonsContainerSkeleton}>
          <View style={styles.typeButtonSkeleton} />
          <View style={styles.typeButtonSkeleton} />
        </View>
      </View>

      {/* Photo Section */}
      <View style={styles.sectionSkeleton}>
        <View style={styles.sectionTitleSkeleton} />
        <View style={styles.photoContainerSkeleton}>
          <View style={styles.photoPlaceholderSkeleton} />
          <View style={styles.photoButtonSkeleton} />
        </View>
      </View>

      {/* Form Section */}
      <View style={styles.sectionSkeleton}>
        <View style={styles.sectionTitleSkeleton} />
        <View style={styles.formContainerSkeleton}>
          <View style={styles.inputContainerSkeleton}>
            <View style={styles.inputLabelSkeleton} />
            <View style={styles.textInputSkeleton} />
          </View>
          <View style={styles.inputContainerSkeleton}>
            <View style={styles.inputLabelSkeleton} />
            <View style={styles.textInputSkeleton} />
          </View>
          <View style={styles.inputContainerSkeleton}>
            <View style={styles.inputLabelSkeleton} />
            <View style={styles.typeButtonsSkeleton}>
              <View style={styles.typeButtonSkeleton} />
              <View style={styles.typeButtonSkeleton} />
            </View>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsSkeleton}>
        <View style={styles.saveButtonSkeleton} />
        <View style={styles.cancelButtonSkeleton} />
      </View>
    </View>
  );
}

CustomerEditSkeleton.displayName = 'CustomerEditSkeleton';

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: '#f0f0f0',
    overflow: 'hidden',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    width: 50,
  },
  customerCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 10,
    padding: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  customerCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  customerInfo: {
    flex: 1,
    marginLeft: 16,
  },
  customerBalance: {
    alignItems: 'flex-end',
  },
  transactionCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 12,
    padding: 15,
    elevation: 1,
  },
  transactionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  profileHeader: {
    backgroundColor: '#fe4c24',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  statItem: {
    alignItems: 'center',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dashboardCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  // ProfileEdit Skeleton Styles
  profileEditContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  profileEditHeader: {
    paddingTop: 10,
    paddingBottom: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fe4c24',
  },
  backButtonSkeleton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f0f0f0',
    marginRight: 16,
  },
  headerContentSkeleton: {
    flex: 1,
  },
  headerTitleSkeleton: {
    height: 20,
    width: '60%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginBottom: 4,
  },
  headerSubtitleSkeleton: {
    height: 14,
    width: '40%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  sectionSkeleton: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitleSkeleton: {
    height: 18,
    width: '30%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginBottom: 16,
  },
  profileCardSkeleton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  profileHeaderSkeleton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileAvatarSkeleton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f0f0',
    marginRight: 16,
  },
  profileDetailsSkeleton: {
    flex: 1,
  },
  profileNameSkeleton: {
    height: 18,
    width: '70%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginBottom: 8,
  },
  profileBusinessSkeleton: {
    height: 14,
    width: '50%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  statsContainerSkeleton: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  statItemSkeleton: {
    alignItems: 'center',
  },
  statValueSkeleton: {
    height: 20,
    width: 40,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginBottom: 4,
  },
  statLabelSkeleton: {
    height: 12,
    width: 50,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  inputContainerSkeleton: {
    marginBottom: 20,
  },
  inputLabelSkeleton: {
    height: 16,
    width: '25%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginBottom: 8,
  },
  textInputSkeleton: {
    height: 56,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  textAreaSkeleton: {
    height: 80,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  settingItemSkeleton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
  },
  settingInfoSkeleton: {
    flex: 1,
    marginRight: 16,
  },
  settingLabelSkeleton: {
    height: 16,
    width: '60%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginBottom: 4,
  },
  settingDescriptionSkeleton: {
    height: 14,
    width: '80%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  switchSkeleton: {
    width: 50,
    height: 30,
    backgroundColor: '#f0f0f0',
    borderRadius: 15,
  },
  actionsSkeleton: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  saveButtonSkeleton: {
    flex: 1,
    height: 50,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  cancelButtonSkeleton: {
    flex: 1,
    height: 50,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  // Transaction Skeleton Styles
  transactionContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  transactionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fe4c24',
  },
  avatarContainerSkeleton: {
    marginHorizontal: 12,
  },
  userAvatarSkeleton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  userInfoContainerSkeleton: {
    flex: 1,
  },
  userNameSkeleton: {
    height: 18,
    width: '60%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginBottom: 4,
  },
  userMobileSkeleton: {
    height: 14,
    width: '40%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  dropdownButtonSkeleton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  formContainerSkeleton: {
    margin: 16,
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 2,
  },
  inputRowSkeleton: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  inputColumnSkeleton: {
    flex: 1,
  },
  inputFieldSkeleton: {
    height: 48,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  noteContainerSkeleton: {
    marginBottom: 16,
  },
  noteFieldSkeleton: {
    height: 80,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  calculatorSkeleton: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  calculatorRowSkeleton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  calculatorButtonSkeleton: {
    width: 60,
    height: 60,
    backgroundColor: '#f0f0f0',
    borderRadius: 30,
  },
  actionButtonsSkeleton: {
    padding: 16,
    paddingBottom: 100, // Space for calculator
  },
  submitButtonSkeleton: {
    height: 50,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  // CustomerEdit Skeleton Styles
  customerEditContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  customerEditHeader: {
    paddingTop: 10,
    paddingBottom: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fe4c24',
  },
  headerSpacer: {
    width: 48,
  },
  statusCardSkeleton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statusHeaderSkeleton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusAvatarSkeleton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    marginRight: 16,
  },
  statusInfoSkeleton: {
    flex: 1,
  },
  statusNameSkeleton: {
    height: 18,
    width: '70%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginBottom: 8,
  },
  statusPhoneSkeleton: {
    height: 14,
    width: '50%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  balanceContainerSkeleton: {
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  balanceValueSkeleton: {
    height: 24,
    width: 80,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginBottom: 4,
  },
  balanceLabelSkeleton: {
    height: 12,
    width: 60,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  typeButtonsContainerSkeleton: {
    flexDirection: 'row',
    gap: 12,
  },
  typeButtonsSkeleton: {
    flexDirection: 'row',
    gap: 12,
  },
  photoContainerSkeleton: {
    alignItems: 'center',
    marginBottom: 16,
  },
  photoPlaceholderSkeleton: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f0f0f0',
    marginBottom: 16,
  },
  photoButtonSkeleton: {
    height: 40,
    width: 120,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
  },
  // Missing styles for skeleton components
  customerCardSkeleton: {
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 10,
    padding: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  customerAvatarSkeleton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    marginRight: 16,
  },
  customerInfoSkeleton: {
    flex: 1,
    marginRight: 16,
  },
  customerNameSkeleton: {
    height: 18,
    width: '70%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginBottom: 8,
  },
  customerPhoneSkeleton: {
    height: 14,
    width: '50%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  customerBalanceSkeleton: {
    alignItems: 'flex-end',
  },
  typeButtonSkeleton: {
    flex: 1,
    height: 48,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
});
