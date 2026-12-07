import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  colorTokens,
  IconHome,
  IconUser,
  IconUsers,
  IconSettings,
} from '@somefit/core-ui';
import type { AppTabParamList } from '@/shared/types';
import { HomeStack } from './stacks/HomeStack';
import { MyInfoStack } from './stacks/MyInfoStack';
import { PartnerStack } from './stacks/PartnerStack';
import { SettingsStack } from './stacks/SettingsStack';

const Tab = createBottomTabNavigator<AppTabParamList>();

/** 탭 아이콘에 전달되는 색상 인자 */
interface ITabIconProps {
  color: string;
}

/**
 * 탭별 아이콘 렌더러
 * - 렌더 중 컴포넌트를 새로 만들지 않도록 모듈 스코프에 고정한다
 */
const TAB_ICONS = {
  home: ({ color }: ITabIconProps) => <IconHome size={20} color={color} />,
  myInfo: ({ color }: ITabIconProps) => <IconUser size={20} color={color} />,
  partner: ({ color }: ITabIconProps) => <IconUsers size={20} color={color} />,
  settings: ({ color }: ITabIconProps) => (
    <IconSettings size={20} color={color} />
  ),
} as const;

/**
 * # withNavigator
 * ---
 * - 간단설명: 하단 4탭(홈·내정보·상대방 정보·설정) 네비게이터를 감싸는 HOC
 * - 제약사항 및 특이사항:
 *   - 각 탭은 내부 Stack Navigator를 포함하며 스택 헤더는 전부 숨긴 상태다
 *   - 탭 아이콘 크기 20px은 스토리보드(BottomNavigation) 스펙을 따른다
 * ---
 * @param Component 래핑할 컴포넌트 (탭 네비게이터 내부에서 사용)
 * ---
 * @example
 * const AppWithNav = withNavigator(AppContent);
 */
export function withNavigator<P extends Record<string, unknown>>(
  Component: React.ComponentType<P>,
) {
  function WithNavigator(_props: P) {
    return (
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: colorTokens.surface,
            borderTopColor: colorTokens.outlineSoft,
            height: 64,
          },
          tabBarLabelStyle: { fontSize: 10, letterSpacing: -0.1 },
          tabBarActiveTintColor: colorTokens.textPrimary,
          tabBarInactiveTintColor: colorTokens.textSub,
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStack}
          options={{
            tabBarLabel: '홈',
            tabBarIcon: TAB_ICONS.home,
          }}
        />
        <Tab.Screen
          name="MyInfoTab"
          component={MyInfoStack}
          options={{
            tabBarLabel: '내정보',
            tabBarIcon: TAB_ICONS.myInfo,
          }}
        />
        <Tab.Screen
          name="PartnerTab"
          component={PartnerStack}
          options={{
            tabBarLabel: '상대방 정보',
            tabBarIcon: TAB_ICONS.partner,
          }}
        />
        <Tab.Screen
          name="SettingsTab"
          component={SettingsStack}
          options={{
            tabBarLabel: '설정',
            tabBarIcon: TAB_ICONS.settings,
          }}
        />
      </Tab.Navigator>
    );
  }

  WithNavigator.displayName = `withNavigator(${Component.displayName || Component.name || 'Component'})`;
  return WithNavigator;
}
