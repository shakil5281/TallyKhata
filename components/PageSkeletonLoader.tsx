import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

interface PageSkeletonLoaderProps {
  type?: 'home' | 'customers' | 'transactions' | 'profile' | 'reports' | 'cashbox';
  showHeader?: boolean;
  showCards?: boolean;
  showList?: boolean;
}

export default function PageSkeletonLoader({
  type = 'home',
  showHeader = true,
  showCards = true,
  showList = true,
}: PageSkeletonLoaderProps) {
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

    return () => shimmerAnimation.stop();
  }, [shimmerAnim]);

  const translateX = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-screenWidth, screenWidth],
  });

  const SkeletonItem = ({ height = 20, width = '100%', borderRadius = 4, style = {} }) => (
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

  const renderHeader = () => {
    if (!showHeader) return null;
    
    return (
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <SkeletonItem height={24} width="40%" />
          <SkeletonItem height={16} width="60%" style={{ marginTop: 8 }} />
        </View>
        <SkeletonItem height={40} width={40} borderRadius={20} />
      </View>
    );
  };

  const renderCards = () => {
    if (!showCards) return null;

    return (
      <View style={styles.cardsContainer}>
        {[1, 2, 3].map((_, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.cardHeader}>
              <SkeletonItem height={20} width={20} borderRadius={10} />
              <SkeletonItem height={16} width="50%" style={{ marginLeft: 12 }} />
            </View>
            <SkeletonItem height={28} width="40%" style={{ marginTop: 16 }} />
            <SkeletonItem height={14} width="30%" style={{ marginTop: 8 }} />
          </View>
        ))}
      </View>
    );
  };

  const renderList = () => {
    if (!showList) return null;

    return (
      <View style={styles.listContainer}>
        {[1, 2, 3, 4, 5].map((_, index) => (
          <View key={index} style={styles.listItem}>
            <View style={styles.listItemContent}>
              <SkeletonItem height={50} width={50} borderRadius={25} />
              <View style={styles.listItemInfo}>
                <SkeletonItem height={18} width="60%" />
                <SkeletonItem height={14} width="40%" style={{ marginTop: 8 }} />
              </View>
              <View style={styles.listItemAction}>
                <SkeletonItem height={16} width={60} />
                <SkeletonItem height={20} width={20} borderRadius={10} style={{ marginTop: 4 }} />
              </View>
            </View>
          </View>
        ))}
      </View>
    );
  };

  const renderSpecificLayout = () => {
    switch (type) {
      case 'home':
        return (
          <>
            {renderHeader()}
            {renderCards()}
            <View style={styles.section}>
              <SkeletonItem height={24} width="30%" style={{ marginBottom: 16 }} />
              {renderList()}
            </View>
          </>
        );
      
      case 'customers':
        return (
          <>
            {renderHeader()}
            <View style={styles.searchBar}>
              <SkeletonItem height={48} width="100%" borderRadius={24} />
            </View>
            {renderList()}
          </>
        );
      
      case 'transactions':
        return (
          <>
            {renderHeader()}
            <View style={styles.filters}>
              <SkeletonItem height={40} width="30%" borderRadius={20} />
              <SkeletonItem height={40} width="30%" borderRadius={20} />
              <SkeletonItem height={40} width="30%" borderRadius={20} />
            </View>
            {renderList()}
          </>
        );
      
      case 'profile':
        return (
          <>
            <View style={styles.profileHeader}>
              <SkeletonItem height={80} width={80} borderRadius={40} />
              <SkeletonItem height={24} width="50%" style={{ marginTop: 16 }} />
              <SkeletonItem height={16} width="30%" style={{ marginTop: 8 }} />
            </View>
            <View style={styles.profileForm}>
              {[1, 2, 3, 4].map((_, index) => (
                <View key={index} style={styles.formField}>
                  <SkeletonItem height={16} width="25%" style={{ marginBottom: 8 }} />
                  <SkeletonItem height={48} width="100%" borderRadius={8} />
                </View>
              ))}
            </View>
          </>
        );
      
      case 'reports':
        return (
          <>
            {renderHeader()}
            <View style={styles.reportFilters}>
              <SkeletonItem height={40} width="45%" borderRadius={20} />
              <SkeletonItem height={40} width="45%" borderRadius={20} />
            </View>
            <View style={styles.reportSummary}>
              {[1, 2, 3].map((_, index) => (
                <View key={index} style={styles.summaryCard}>
                  <SkeletonItem height={20} width="40%" />
                  <SkeletonItem height={28} width="60%" style={{ marginTop: 8 }} />
                </View>
              ))}
            </View>
            {renderList()}
          </>
        );
      
      case 'cashbox':
        return (
          <>
            {renderHeader()}
            <View style={styles.cashboxSummary}>
              <View style={styles.summaryRow}>
                <SkeletonItem height={20} width="30%" />
                <SkeletonItem height={20} width="30%" />
              </View>
              <View style={styles.summaryRow}>
                <SkeletonItem height={32} width="40%" />
                <SkeletonItem height={32} width="40%" />
              </View>
            </View>
            {renderList()}
          </>
        );
      
      default:
        return (
          <>
            {renderHeader()}
            {renderCards()}
            {renderList()}
          </>
        );
    }
  };

  return (
    <View style={styles.container}>
      {renderSpecificLayout()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 16,
  },
  skeleton: {
    backgroundColor: '#e9ecef',
    overflow: 'hidden',
    position: 'relative',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    width: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    paddingVertical: 16,
  },
  headerContent: {
    flex: 1,
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    flex: 1,
    marginHorizontal: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  section: {
    marginBottom: 24,
  },
  searchBar: {
    marginBottom: 16,
  },
  filters: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  listContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  listItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f4',
  },
  listItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listItemInfo: {
    flex: 1,
    marginLeft: 16,
  },
  listItemAction: {
    alignItems: 'flex-end',
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
    paddingVertical: 24,
  },
  profileForm: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
  },
  formField: {
    marginBottom: 20,
  },
  reportFilters: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  reportSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  summaryCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  cashboxSummary: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
});
