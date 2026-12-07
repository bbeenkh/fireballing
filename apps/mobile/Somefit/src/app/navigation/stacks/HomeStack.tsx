import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '@/shared/types';
import { HomeScreen } from '@/pages/home';
import { ChatContextScreen } from '@/pages/chat-context';
import { ChatRoomScreen } from '@/pages/chat-room';
import { ChatResultScreen } from '@/pages/chat-result';

const Stack = createNativeStackNavigator<HomeStackParamList>();

/**
 * # HomeStack
 * ---
 * - 간단설명: 홈 탭 내부 스택 — 홈에서 대화 상황 설정 → 대화 → 결과로 이어진다
 * - 제약사항 및 특이사항:
 *   - 각 화면이 상단바를 직접 그리므로 네비게이션 헤더는 숨긴다
 */
export function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="ChatContext" component={ChatContextScreen} />
      <Stack.Screen name="ChatRoom" component={ChatRoomScreen} />
      <Stack.Screen name="ChatResult" component={ChatResultScreen} />
    </Stack.Navigator>
  );
}
