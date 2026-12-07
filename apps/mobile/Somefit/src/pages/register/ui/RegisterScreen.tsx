import React from 'react';
import { Text } from 'react-native';
import { withLayout } from '@/shared/ui/ScreenLayout';
import { colorTokens } from '@somefit/core-ui';

/**
 * # RegisterScreen
 * ---
 * - 간단설명: 회원가입 화면 (플레이스홀더)
 */
function RegisterScreenBase() {
  return (
    <Text style={{ fontSize: 20, padding: 16, color: colorTokens.textPrimary }}>
      회원가입
    </Text>
  );
}

export const RegisterScreen = withLayout(RegisterScreenBase);
