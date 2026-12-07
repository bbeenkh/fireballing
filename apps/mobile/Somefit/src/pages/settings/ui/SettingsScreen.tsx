import React from 'react';
import { Text } from 'react-native';
import { withLayout } from '@/shared/ui/ScreenLayout';
import { colorTokens } from '@somefit/core-ui';

/**
 * # SettingsScreen
 * ---
 * - 간단설명: 설정 화면 (플레이스홀더)
 */
function SettingsScreenBase() {
  return (
    <Text style={{ fontSize: 20, padding: 16, color: colorTokens.textPrimary }}>
      설정
    </Text>
  );
}

export const SettingsScreen = withLayout(SettingsScreenBase);
