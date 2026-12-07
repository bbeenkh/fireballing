import React from 'react';
import { Text } from 'react-native';
import { withLayout } from '@/shared/ui/ScreenLayout';
import { colorTokens } from '@somefit/core-ui';

/**
 * # LoginScreen
 * ---
 * - 간단설명: 로그인 화면 (플레이스홀더)
 */
function LoginScreenBase() {
  return (
    <Text style={{ fontSize: 20, padding: 16, color: colorTokens.textPrimary }}>
      로그인
    </Text>
  );
}

export const LoginScreen = withLayout(LoginScreenBase);
