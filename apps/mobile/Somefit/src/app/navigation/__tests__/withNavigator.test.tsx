/**
 * # withNavigator 탭 네비게이터 테스트
 * ---
 * - 간단설명: 하단 탭 4개(홈·내정보·상대방 정보·설정)가 순서대로 등록되는지 검증
 * - 제약사항 및 특이사항:
 *   - 이 버전의 `@testing-library/react-native`는 `render`가 Promise를 반환하므로 await 해야 한다
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { View } from 'react-native';
import { withNavigator } from '../withNavigator';

describe('withNavigator 하단 탭', () => {
  it('탭 4개를 홈·내정보·상대방 정보·설정 순서로 등록한다', async () => {
    const AppTabs = withNavigator(View);
    const { getByTestId } = await render(<AppTabs />);

    const labels = ['HomeTab', 'MyInfoTab', 'PartnerTab', 'SettingsTab'].map(
      name => getByTestId(`tab-${name}`).props.children,
    );

    expect(labels).toEqual(['홈', '내정보', '상대방 정보', '설정']);
  });
});
