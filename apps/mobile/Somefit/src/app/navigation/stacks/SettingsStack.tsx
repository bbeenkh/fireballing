import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { SettingsStackParamList } from '@/shared/types';
import { SettingsScreen } from '@/pages/settings';

const Stack = createNativeStackNavigator<SettingsStackParamList>();

/**
 * # SettingsStack
 * ---
 * - 간단설명: 설정 탭 내부 스택
 * - 제약사항 및 특이사항:
 *   - 화면이 상단바를 직접 그리므로 네비게이션 헤더는 숨긴다
 */
export function SettingsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}
