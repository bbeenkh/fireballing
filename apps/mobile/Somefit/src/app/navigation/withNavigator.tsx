import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { AppTabParamList } from '@/shared/types';
import { HomeStack } from './stacks/HomeStack';
import { PortfolioStack } from './stacks/PortfolioStack';
import { SimulatorStack } from './stacks/SimulatorStack';
import { MyPageStack } from './stacks/MyPageStack';
import { colorTokens } from '@somefit/core-ui';

const Tab = createBottomTabNavigator<AppTabParamList>();

/**
 * # withNavigator
 * ---
 * - 간단설명: 하단 4탭 네비게이터를 감싸는 HOC
 * - 제약사항 및 특이사항:
 *   - 각 탭은 내부 Stack Navigator를 포함
 *   - 아이콘은 별도 티켓에서 추가 예정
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
            borderTopColor: colorTokens.outline,
          },
          tabBarActiveTintColor: colorTokens.primary,
          tabBarInactiveTintColor: colorTokens.textTertiary,
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStack}
          options={{ tabBarLabel: '홈' }}
        />
        <Tab.Screen
          name="PortfolioTab"
          component={PortfolioStack}
          options={{ tabBarLabel: '포트폴리오' }}
        />
        <Tab.Screen
          name="SimulatorTab"
          component={SimulatorStack}
          options={{ tabBarLabel: '시뮬레이터' }}
        />
        <Tab.Screen
          name="MyPageTab"
          component={MyPageStack}
          options={{ tabBarLabel: '마이페이지' }}
        />
      </Tab.Navigator>
    );
  }

  WithNavigator.displayName = `withNavigator(${Component.displayName || Component.name || 'Component'})`;
  return WithNavigator;
}
