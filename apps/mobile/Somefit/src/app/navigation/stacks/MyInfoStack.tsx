import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { MyInfoStackParamList } from '@/shared/types';
import { MyInfoStep1Screen } from '@/pages/my-info-step1';
import { MyInfoStep2Screen } from '@/pages/my-info-step2';

const Stack = createNativeStackNavigator<MyInfoStackParamList>();

/**
 * # MyInfoStack
 * ---
 * - 간단설명: 내 정보 탭 내부 스택 — 2단계 입력 플로우
 * - 제약사항 및 특이사항:
 *   - 각 화면이 상단바를 직접 그리므로 네비게이션 헤더는 숨긴다
 */
export function MyInfoStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MyInfoStep1" component={MyInfoStep1Screen} />
      <Stack.Screen name="MyInfoStep2" component={MyInfoStep2Screen} />
    </Stack.Navigator>
  );
}
