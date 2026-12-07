import React from 'react';
import { Text } from 'react-native';
import { withLayout } from '@/shared/ui/ScreenLayout';
import { colorTokens } from '@somefit/core-ui';

/**
 * # TermsScreen
 * ---
 * - 간단설명: 이용약관 화면 (플레이스홀더)
 */
function TermsScreenBase() {
  return (
    <Text style={{ fontSize: 20, padding: 16, color: colorTokens.textPrimary }}>
      이용약관
    </Text>
  );
}

export const TermsScreen = withLayout(TermsScreenBase);
