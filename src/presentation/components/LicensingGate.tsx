// src/presentation/components/LicensingGate.tsx
import React, { useEffect, useState, createContext, useContext } from 'react';
import { AppState, AppStateStatus, StyleSheet, View } from 'react-native';
import { useLicensing } from '../hooks/useLicensing';
import { OnboardingModal } from './OnboardingModal';
import { TrialExpiredModal } from './TrialExpiredModal';

interface LicensingGateContextType {
  openUpgradeModal: () => void;
}

const LicensingGateContext = createContext<LicensingGateContextType>({
  openUpgradeModal: () => {},
});

export const useLicensingGate = () => useContext(LicensingGateContext);

interface LicensingGateProps {
  children: React.ReactNode;
}

export function LicensingGate({ children }: LicensingGateProps) {
  const {
    isRegistered,
    isTrialExpired,
    isLicensed,
    hasTemporaryPaymentAccess,
    updateClockCheck,
    syncTrialStatusWithServer,
  } = useLicensing();
  const [manualUpgradeVisible, setManualUpgradeVisible] = useState(false);

  useEffect(() => {
    // Initial sync with server on app load
    syncTrialStatusWithServer();

    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (nextAppState === 'active') {
        updateClockCheck();
        syncTrialStatusWithServer();
      }
    });

    // Real-time ticking interval for live second/minute countdown and instant expiry lock
    const interval = setInterval(() => {
      if (isRegistered && !isLicensed && (!isTrialExpired || hasTemporaryPaymentAccess)) {
        updateClockCheck();
      }
    }, 1000);

    // Fast 4-second server polling so changes in gg.php (Approve, Disable, Extensions) apply live!
    const syncInterval = setInterval(() => {
      if (isRegistered) {
        syncTrialStatusWithServer();
      }
    }, 4000);

    return () => {
      subscription.remove();
      clearInterval(interval);
      clearInterval(syncInterval);
    };
  }, [
    updateClockCheck,
    syncTrialStatusWithServer,
    isRegistered,
    isLicensed,
    isTrialExpired,
    hasTemporaryPaymentAccess,
  ]);

  const openUpgradeModal = () => {
    setManualUpgradeVisible(true);
  };

  const showLockModal = !isLicensed && isTrialExpired && !hasTemporaryPaymentAccess;
  const showManualModal = manualUpgradeVisible;

  return (
    <LicensingGateContext.Provider value={{ openUpgradeModal }}>
      <View style={styles.container}>
        {children}

        {/* First-launch Onboarding Registration */}
        <OnboardingModal visible={!isRegistered} />

        {/* Lock Screen or Manual Upgrade Modal */}
        <TrialExpiredModal
          visible={showLockModal || showManualModal}
          canDismiss={!showLockModal && showManualModal}
          onClose={() => setManualUpgradeVisible(false)}
        />
      </View>
    </LicensingGateContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
