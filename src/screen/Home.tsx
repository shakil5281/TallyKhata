import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Surface, IconButton, Avatar, Chip, FAB, Card, TextInput } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '~/context/ThemeContext';
import { getCustomers, getUserProfile, getDashboardStats, getTotalsSummary } from '~/lib/db';
import PageTransition from '../../components/PageTransition';

interface Customer {
  id: number;
  name: string;
  phone: string;
  type: string;
  photo?: string;
  total_balance: number;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Add prop type for setTabIndex
interface HomeScreenProps {
  setTabIndex?: (index: number) => void;
}

function HomeScreen({ setTabIndex }: HomeScreenProps) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'receivable' | 'payable'>('all');
  const router = useRouter();
  const { theme } = useTheme();
  const { colors } = theme.custom;

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      // Load all data in parallel
      const [customersResult, profileResult, statsResult, totalsResult] = await Promise.all([
        getCustomers(),
        getUserProfile(),
        getDashboardStats(),
        getTotalsSummary(),
      ]);

      setCustomers(customersResult as Customer[]);
      setProfile(profileResult);
      setStats(statsResult);

      // Merge totals with stats
      setStats({
        ...statsResult,
        ...totalsResult,
      });
    } catch (error) {
      console.error('Error loading data:', error);
      // Set fallback values to prevent crashes
      setCustomers([]);
      setProfile(null);
      setStats(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  }, [loadData]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAddCustomer = () => router.push('/add-customer');
  const handleAddTransaction = () => router.push('/add-transaction');
  const handleViewCustomers = () => router.push('/customers-list');
  const handleViewReports = () => router.push('/cashbox');
  const handleProfilePress = () => router.push('/profile-edit');
  const handleUserTransactions = () => router.push('/cashbox');
  const handleSettingsPress = () => {
    if (setTabIndex) {
      setTabIndex(3); // settings tab index
    } else {
      router.push('/settings');
    }
  };

  const formatAmount = (amount: number) => {
    try {
      if (isNaN(amount) || !isFinite(amount)) {
        return '0';
      }
      return new Intl.NumberFormat('bn-BD').format(amount);
    } catch (error) {
      return '0';
    }
  };

  const renderHeader = () => (
    <View style={[styles.modernHeader, { backgroundColor: colors.background }]}> 
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}> 
          <TouchableOpacity onPress={handleProfilePress} activeOpacity={0.8}>
            <Avatar.Text
              size={44}
              label={profile?.name ? profile.name.charAt(0).toUpperCase() : 'U'}
              style={[styles.headerAvatar, { backgroundColor: colors.secondary + '33' }]}
              labelStyle={[styles.headerAvatarText, { color: colors.text }]}
            />
          </TouchableOpacity>
          <View>
            <Text style={[styles.headerGreeting, { color: colors.textSecondary }]}> 
              {new Date().getHours() < 12
                ? 'সুপ্রভাত'
                : new Date().getHours() < 18
                  ? 'সুন্দর বিকাল'
                  : 'শুভ সন্ধ্যা'}
            </Text>
            <Text style={[styles.headerName, { color: colors.text }]} numberOfLines={1}> 
              {profile?.name || 'স্বাগতম'}
            </Text>
          </View>
        </View>
        {/* <View style={styles.headerActions}>
          <TouchableOpacity onPress={handleSettingsPress} activeOpacity={0.8}>
            <IconButton icon="cog" size={22} iconColor={colors.text} />
          </TouchableOpacity>
        </View> */}
      </View>
    </View>
  );

  // Removed quick stats; replacing with a clean section header
  const renderSectionHeader = () => (
    <View style={styles.sectionBar}> 
      {/* <Text style={[styles.sectionBarTitle, { color: colors.text }]}>হিসাবের সারাংশ</Text>
      <Text style={[styles.sectionBarSubtitle, { color: colors.textSecondary }]}>
        আজ: {new Date().toLocaleDateString('bn-BD')}
      </Text> */}
    </View>
  );

  const renderTotalsSection = () => {
    const displayReceivable = Number(stats?.total_receivable || 0);
    const displayPayable = Number(stats?.total_payable || 0);

    return (
      <View style={[styles.topTotalsRow, { backgroundColor: colors.surface }]}>
        <View style={styles.totalItem}> 
          <Text style={[styles.totalAmountCompact, { color: colors.error }]}>৳{formatAmount(displayReceivable)}</Text>
          <Text style={[styles.totalLabelCompact, { color: colors.textSecondary }]}>মোট পাবো</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={styles.totalItem}> 
          <Text style={[styles.totalAmountCompact, { color: colors.success }]}>৳{formatAmount(displayPayable)}</Text>
          <Text style={[styles.totalLabelCompact, { color: colors.textSecondary }]}>মোট দেবো</Text>
        </View>
      </View>
    );
  };

  const renderSearchRow = () => (
    <>
      <View style={styles.searchRow}>
        <View style={styles.searchInputWrap}>
          <TextInput
            mode="outlined"
            placeholder="খোঁজ"
            value={searchQuery}
            onChangeText={setSearchQuery}
            left={<TextInput.Icon icon="magnify" />}
            dense
            outlineStyle={{ borderRadius: 24, borderColor: colors.border }}
            style={styles.searchInput}
          />
        </View>
        <TouchableOpacity
          style={[styles.roundButton, { backgroundColor: colors.surface }]}
          onPress={() => setSelectedFilter(selectedFilter === 'receivable' ? 'payable' : 'receivable')}
          activeOpacity={0.8}>
          <IconButton icon="tune" size={20} iconColor={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.roundButton, { backgroundColor: colors.surface }]}
          onPress={handleViewReports}
          activeOpacity={0.8}>
          <IconButton icon="download" size={20} iconColor={colors.text} />
        </TouchableOpacity>
      </View>
      <View style={styles.subFilterRow}>
        <Text style={[styles.subtleText, { color: colors.textSecondary }]}>কাস্টমার / সরবরাহকারী ০</Text>
        <View style={styles.filterToggleWrap}>
          <TouchableOpacity onPress={() => setSelectedFilter('receivable')} activeOpacity={0.8}>
            <Text style={[styles.toggleText, { color: colors.error, opacity: selectedFilter === 'receivable' ? 1 : 0.6 }]}>পাওনা</Text>
          </TouchableOpacity>
          <Text style={[styles.toggleDivider, { color: colors.textSecondary }]}> / </Text>
          <TouchableOpacity onPress={() => setSelectedFilter('payable')} activeOpacity={0.8}>
            <Text style={[styles.toggleText, { color: colors.success, opacity: selectedFilter === 'payable' ? 1 : 0.6 }]}>দেনা</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );

  const filteredCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let result = customers;
    if (q) {
      result = result.filter((c) =>
        c.name.toLowerCase().includes(q) || (c.phone || '').toLowerCase().includes(q)
      );
    }
    if (selectedFilter === 'receivable') {
      result = result.filter((c) => c.total_balance > 0);
    } else if (selectedFilter === 'payable') {
      result = result.filter((c) => c.total_balance < 0);
    }
    return result;
  }, [customers, searchQuery, selectedFilter]);

  const renderQuickActions = () => {
    const actions = [
      { key: 'addCustomer', label: 'নতুন গ্রাহক', icon: 'account-plus', color: colors.secondary, onPress: handleAddCustomer },
      { key: 'customers', label: 'সব গ্রাহক', icon: 'account-group', color: colors.warning, onPress: handleViewCustomers },
      { key: 'reports', label: 'রিপোর্ট', icon: 'chart-line', color: colors.info, onPress: handleViewReports },
      { key: 'totals', label: 'মোট হিসাব', icon: 'calculator', color: colors.primary, onPress: () => router.push('/totals-details') },
    ];

    return (
      <View style={styles.actionsContainer}>
        {/* <Text style={[styles.sectionTitle, { color: colors.text }]}>দ্রুত কাজ</Text> */}
        <View style={styles.actionsGrid}>
          {actions.map((a) => (
            <TouchableOpacity
              key={a.key}
              style={[styles.actionCard, { backgroundColor: colors.background, borderColor: 'transparent' }]}
              onPress={a.onPress}
              activeOpacity={0.9}>
              <View style={[styles.actionIconWrap, { backgroundColor: a.color + '22' }]}> 
                <IconButton icon={a.icon as any} size={22} iconColor={a.color} />
              </View>
              <Text style={[styles.actionText, { color: colors.text }]}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };

  const renderRecentCustomers = () => (
    <View style={styles.customersContainer}>
      {filteredCustomers.length > 0 ? (
        <View style={styles.customersList}>
          {filteredCustomers.map((customer) => (
            <TouchableOpacity
              key={customer.id}
              style={[styles.customerCard, { backgroundColor: colors.background }]}
              onPress={() => router.push(`/transaction/${customer.id}`)}
              activeOpacity={0.8}
              >
              <View style={styles.customerCardContent}>
                <Avatar.Text
                  size={40}
                  label={customer.name.charAt(0).toUpperCase()}
                  style={[styles.customerAvatar, { backgroundColor: colors.secondary + '66' }]}
                  labelStyle={styles.customerAvatarText}
                />
                <View style={styles.customerInfo}>
                  <Text style={[styles.customerName, { color: colors.text }]} numberOfLines={1}>
                    {customer.name}
                  </Text>
                  <Text style={[styles.customerPhone, { color: colors.textSecondary }]}>
                    {customer.phone || 'ফোন নম্বর নেই'}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.balanceChip,
                    {
                      color: customer.total_balance > 0 ? colors.success : customer.total_balance < 0 ? colors.error : colors.textSecondary,
                    },
                  ]}>
                  {customer.total_balance > 0 ? '+' : ''}
                  {customer.total_balance}৳
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={[styles.emptyState, { backgroundColor: colors.surface }]}>
          <Text style={[styles.emptyStateText, { color: colors.textSecondary }]}>
            এখনও কোন গ্রাহক নেই
          </Text>
          <Text style={[styles.emptyStateSubtext, { color: colors.textSecondary }]}>
            প্রথম গ্রাহক যোগ করুন
          </Text>
        </View>
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <Text style={[styles.loadingText, { color: colors.text }]}>লোড হচ্ছে...</Text>
      </View>
    );
  }

  return (
    <PageTransition>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
          {renderHeader()}
          {renderSectionHeader()}
          {renderQuickActions()}
          {renderTotalsSection()}
          {renderSearchRow()}
          {renderRecentCustomers()}
          <View style={styles.bottomSpacing} />
        </ScrollView>

        <FAB
          icon="plus"
          style={[styles.fab, { backgroundColor: colors.primary }]}
          onPress={handleAddCustomer}
          color={colors.textInverse}
        />
      </View>
    </PageTransition>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  modernHeader: {
    paddingHorizontal: 30,
    paddingTop: 20,
    paddingBottom: 15,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  headerAvatar: {
    marginRight: 8,
  },
  headerAvatarText: {
    fontSize: 18,
    fontWeight: '700',
  },
  headerGreeting: {
    fontSize: 12,
  },
  headerName: {
    fontSize: 18,
    fontWeight: '800',
    maxWidth: screenWidth * 0.6,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerGradient: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileAvatar: {
    marginRight: 16,
  },
  profileAvatarText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  profileInfo: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
    opacity: 0.9,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  businessName: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  settingsButton: {
    margin: 0,
  },
  statsContainer: {
    paddingHorizontal: 20,
    marginTop: -20,
    marginBottom: 24,
  },
  sectionBar: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  sectionBarTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  sectionBarSubtitle: {
    fontSize: 12,
    fontWeight: '600',
  },
  topTotalsRow: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalItem: {
    flex: 1,
    alignItems: 'center',
  },
  totalAmountCompact: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 2,
  },
  totalLabelCompact: {
    fontSize: 12,
    fontWeight: '600',
  },
  divider: {
    width: 1,
    height: 24,
    opacity: 0.6,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIconText: {
    fontSize: 24,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  actionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  actionCard: {
    width: (screenWidth - 40) / 4,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 88,
    borderWidth: 1,
  },
  actionIconWrap: {
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  customersContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    marginBottom: 6,
  },
  searchInputWrap: {
    flex: 1,
  },
  searchInput: {
    backgroundColor: 'white',
  },
  roundButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subFilterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  subtleText: {
    fontSize: 12,
  },
  filterToggleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '700',
  },
  toggleDivider: {
    fontSize: 12,
    marginHorizontal: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
  },
  customersList: {
    gap: 12,
  },
  customerCard: {
    borderRadius: 16,
    elevation: 0,
    overflow: 'hidden',
  },
  customerCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  customerAvatar: {
    marginRight: 16,
  },
  customerAvatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  customerInfo: {
    flex: 1,
    marginRight: 16,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  customerPhone: {
    fontSize: 14,
    color: 'rgba(0, 0, 0, 0.6)',
  },
  balanceChip: {
    fontSize: 16,
    fontWeight: '600',
    alignSelf: 'flex-end',
  },
  emptyState: {
    padding: 40,
    borderRadius: 16,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  emptyStateSubtext: {
    fontSize: 14,
    opacity: 0.7,
  },
  bottomSpacing: {
    height: 100,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '600',
  },
  totalsContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  totalsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  totalCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
  },
  totalContent: {
    alignItems: 'center',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  totalSubLabel: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  totalsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  balanceCard: {
    padding: 16,
    borderRadius: 16,
    marginTop: 16,
  },
  balanceContent: {
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  balanceValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  balanceSubLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  dashboardSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  customersSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
});

HomeScreen.displayName = 'HomeScreen';

export default HomeScreen;
