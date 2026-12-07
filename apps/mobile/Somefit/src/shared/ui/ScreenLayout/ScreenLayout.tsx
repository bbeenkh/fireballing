import React from 'react';
import { View, type ViewStyle } from 'react-native';
import { colorTokens } from '@somefit/core-ui';

/**
 * # withLayout
 * ---
 * - 간단설명: 화면 공통 레이아웃 HOC (flex-1 + 기본 배경색)
 * - 제약사항 및 특이사항:
 *   - SafeAreaView 대신 useSafeAreaInsets 훅 사용 (Android 이슈 회피)
 *   - 기본 배경색: colorTokens.surface
 *   - 하단 inset은 넣지 않는다. 모든 화면이 하단 탭 네비게이터 안에 있고
 *     탭 바가 이미 하단 세이프에어리어를 포함하므로 여기서 더하면 이중 패딩이 된다
 *   - 상단 inset은 상단바를 그리는 `AppHeader`가 직접 처리한다
 * ---
 * @param Component 래핑할 화면 컴포넌트
 * ---
 * @example
 * const MyScreenWithLayout = withLayout(MyScreen);
 */
export function withLayout<P extends Record<string, unknown>>(
  Component: React.ComponentType<P>,
  style?: ViewStyle,
) {
  function WithLayout(props: P) {
    return (
      <View
        style={[
          {
            flex: 1,
            backgroundColor: colorTokens.surface,
          },
          style,
        ]}
      >
        <Component {...props} />
      </View>
    );
  }

  WithLayout.displayName = `withLayout(${Component.displayName || Component.name || 'Component'})`;
  return WithLayout;
}
