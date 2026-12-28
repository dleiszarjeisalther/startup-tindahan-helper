// src/presentation/components/TrialBanner.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLicensing } from '../hooks/useLicensing';

interface TrialBannerProps {
  onPressUpgrade?: () => void;
}

export function TrialBanner({ onPressUpgrade }: TrialBannerProps) {
  const {
    isLicensed,
    isRegistered,
    isTrialExpired,
    isQuotaExceeded,
    timeRemainingLabel,
    pendingLifetimeAccessExpiresAtMs,
    hasTemporaryPaymentAccess,
  } = useLicensing();

  // If user is already Pro licensed, keep header completely clean
  if (isLicensed || !isRegistered) {
    return null;
  }

  if (pendingLifetimeAccessExpiresAtMs !== null) {
    const isPendingAccessExpired = !hasTemporaryPaymentAccess;
    const expiresLabel = new Date(pendingLifetimeAccessExpiresAtMs).toLocaleDateString('fil-PH', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    const statusMessage = isPendingAccessExpired
      ? 'Natapos ang 7-araw na pansamantalang access. Naghihintay pa rin ng sagot ng admin.'
      : `Sinusuri ng admin ang bayad. Magagamit mo ang app hanggang ${expiresLabel}.`;

    return (
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={`${statusMessage} Buksan ang detalye ng bayad.`}
        style={[
          styles.bannerContainer,
          isPendingAccessExpired ? styles.bannerExpired : styles.bannerActive,
        ]}
        onPress={onPressUpgrade}
        activeOpacity={0.85}
      >
        <View style={styles.leftContent}>
          <Ionicons
            name={isPendingAccessExpired ? 'alert-circle-outline' : 'time-outline'}
            size={18}
            color={isPendingAccessExpired ? '#DC2626' : '#D97706'}
          />
          <Text
            numberOfLines={2}
            style={[
              styles.bannerText,
              isPendingAccessExpired ? styles.textExpired : styles.textActive,
            ]}
          >
            {statusMessage}
          </Text>
        </View>
        <View
          style={[
            styles.badge,
            isPendingAccessExpired ? styles.badgeExpired : styles.badgeActive,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              isPendingAccessExpired ? styles.badgeTextExpired : styles.badgeTextActive,
            ]}
          >
            Bayad
          </Text>
          <Ionicons
            name="chevron-forward"
            size={12}
            color={isPendingAccessExpired ? '#DC2626' : '#B45309'}
          />
        </View>
      </TouchableOpacity>
    );
  }

  const isExpired = isTrialExpired;

  return (
    <TouchableOpacity
      style={[styles.bannerContainer, isExpired ? styles.bannerExpired : styles.bannerActive]}
      onPress={onPressUpgrade}
      activeOpacity={0.85}
    >
      <View style={styles.leftContent}>
        <Ionicons
          name={isExpired ? 'lock-closed' : 'time-outline'}
          size={16}
          color={isExpired ? '#DC2626' : '#D97706'}
        />
        <Text style={[styles.bannerText, isExpired ? styles.textExpired : styles.textActive]}>
          {isQuotaExceeded
            ? 'Naabot ang 200 Benta (Trial Limit)'
            : isExpired
            ? 'Tapos na ang Libreng Trial'
            : `Libreng Trial: ${timeRemainingLabel} natitira`}
        </Text>
      </View>
      <View style={[styles.badge, isExpired ? styles.badgeExpired : styles.badgeActive]}>
        <Text style={[styles.badgeText, isExpired ? styles.badgeTextExpired : styles.badgeTextActive]}>
          {isExpired ? 'I-unlock' : 'Mag-upgrade'}
        </Text>
        <Ionicons
          name="chevron-forward"
          size={12}
          color={isExpired ? '#DC2626' : '#B45309'}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  bannerActive: {
    backgroundColor: '#FEF3C7',
    borderBottomColor: '#FDE68A',
  },
  bannerExpired: {
    backgroundColor: '#FEE2E2',
    borderBottomColor: '#FECACA',
  },
  leftContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingRight: 8,
  },
  bannerText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  textActive: {
    color: '#92400E',
  },
  textExpired: {
    color: '#B91C1C',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    gap: 2,
  },
  badgeActive: {
    backgroundColor: '#FDE68A',
  },
  badgeExpired: {
    backgroundColor: '#FECACA',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  badgeTextActive: {
    color: '#B45309',
  },
  badgeTextExpired: {
    color: '#DC2626',
  },
});
