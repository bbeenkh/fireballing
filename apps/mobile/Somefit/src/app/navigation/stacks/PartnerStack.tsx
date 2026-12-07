import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { PartnerStackParamList } from '@/shared/types';
import { PartnerListScreen } from '@/pages/partner-list';
import { PartnerAddStep1Screen } from '@/pages/partner-add-step1';
import { PartnerAddStep2Screen } from '@/pages/partner-add-step2';

const Stack = createNativeStackNavigator<PartnerStackParamList>();

/**
 * # PartnerStack
 * ---
 * - 간단설명: 상대방 정보 탭 내부 스택 — 목록에서 2단계 추가 플로우로 진입
 * - 제약사항 및 특이사항:
 *   - 각 화면이 상단바를 직접 그리므로 네비게이션 헤더는 숨긴다
 */
export function PartnerStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PartnerList" component={PartnerListScreen} />
      <Stack.Screen name="PartnerAddStep1" component={PartnerAddStep1Screen} />
      <Stack.Screen name="PartnerAddStep2" component={PartnerAddStep2Screen} />
    </Stack.Navigator>
  );
}
