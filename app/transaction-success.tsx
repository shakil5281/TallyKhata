import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconButton } from 'react-native-paper';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '~/context/ThemeContext';

export default function TransactionSuccessScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { colors } = theme.custom;

  const params = useLocalSearchParams();

  const customerName = (params.name as string) || 'গ্রাহক';
  const customerPhone = (params.phone as string) || '';
  const previousBalance = Number(params.previousBalance || 0);
  const creditAdded = Number(params.creditAdded || 0);
  const debitAdded = Number(params.debitAdded || 0);
  const newBalance = Number(params.newBalance || 0);

  const goHome = () => {
    router.replace('/');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>      
      <View style={[styles.card, { backgroundColor: colors.surface }]}>        
        <View style={styles.header}>          
          <View style={[styles.badgeWrap, { backgroundColor: colors.success }]}>            
            <IconButton icon="check" size={24} iconColor={colors.textInverse} />
          </View>
          <TouchableOpacity style={styles.close} onPress={goHome} activeOpacity={0.7}>
            <IconButton icon="close" size={20} iconColor={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <Text style={[styles.title, { color: colors.text }]}>লেনদেনটি রেকর্ড করা হয়েছে।</Text>

        <View style={[styles.detailCard, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border }]}>          
          <View style={[styles.customerRow, { borderBottomColor: colors.border }]}>            
            <View style={[styles.avatar, { backgroundColor: colors.secondary }]}>              
              <Text style={[styles.avatarText, { color: colors.textInverse }]}>
                {customerName?.charAt(0)?.toUpperCase() || 'U'}
              </Text>
            </View>
            <View style={styles.customerInfo}>
              <Text style={[styles.customerName, { color: colors.text }]}>{customerName}</Text>
              <Text style={[styles.customerPhone, { color: colors.textSecondary }]}>{customerPhone}</Text>
            </View>
          </View>

          <View style={styles.rows}>            
            <View style={styles.row}>              
              <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>পূর্বের বাকি</Text>
              <Text style={[styles.rowValue, { color: previousBalance >= 0 ? colors.success : colors.error }]}>৳{previousBalance.toFixed(2)}</Text>
            </View>
            <View style={styles.row}>              
              <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>দিলাম</Text>
              <Text style={[styles.rowValue, { color: colors.success }]}>৳{creditAdded.toFixed(2)}</Text>
            </View>
            <View style={styles.row}>              
              <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>পেলাম</Text>
              <Text style={[styles.rowValue, { color: colors.error }]}>৳{debitAdded.toFixed(2)}</Text>
            </View>
            <View style={[styles.row, { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 }]}>              
              <Text style={[styles.rowLabel, { color: colors.text }]}>বর্তমান বাকি</Text>
              <Text style={[styles.rowValue, { color: newBalance >= 0 ? colors.success : colors.error }]}>৳{newBalance.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        <View style={[styles.infoBox, { borderColor: colors.error + '66' }]}>          
          <IconButton icon="information" size={18} iconColor={colors.error} />
          <Text style={[styles.infoText, { color: colors.textSecondary }]}> {customerName}-কে লেনদেন রেকর্ড টালি-খাতায় সংরক্ষণ করা হয়েছে।</Text>
        </View>

        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: colors.primary }]}
          onPress={goHome}
          activeOpacity={0.85}
        >
          <Text style={[styles.primaryButtonText, { color: colors.textInverse }]}>হোম পেজে যান</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    borderRadius: 16,
    padding: 16,
    elevation: 0,
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  close: {
    position: 'absolute',
    right: -8,
    top: -8,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 12,
  },
  detailCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    marginBottom: 12,
  },
  customerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 10,
    marginBottom: 8,
    borderBottomWidth: 1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
  },
  customerInfo: {
    marginLeft: 12,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
  },
  customerPhone: {
    fontSize: 12,
  },
  rows: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowLabel: {
    fontSize: 14,
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 8,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
  },
  primaryButton: {
    marginTop: 6,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
});


