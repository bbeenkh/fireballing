/**
 * # ChatContextScreen 테스트
 * ---
 * - 간단설명: 관계 단계·장소 선택과 대화 시작 이동 검증
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ChatContextScreen } from '../ChatContextScreen';

describe('ChatContextScreen', () => {
  it('안내 문구와 진행 표시를 보여준다', async () => {
    const { getByText } = await render(<ChatContextScreen />);

    expect(getByText('대화 설정')).toBeTruthy();
    expect(getByText('3 / 3')).toBeTruthy();
    expect(getByText('어떤 상황에서 대화할까요?')).toBeTruthy();
    expect(
      getByText('관계와 장소를 고르면 지금에 맞는 대화가 시작돼요.'),
    ).toBeTruthy();
  });

  it('관계 단계와 장소 선택지를 보여준다', async () => {
    const { getByText } = await render(<ChatContextScreen />);

    ['첫 소개팅', '썸 2주차', '연애 3개월', '권태기'].forEach(label => {
      expect(getByText(label)).toBeTruthy();
    });
    ['카페', '식당', '메신저', '없음'].forEach(label => {
      expect(getByText(label)).toBeTruthy();
    });
  });

  it('대화 시작하기를 누르면 대화 화면으로 이동한다', async () => {
    const { getByText } = await render(<ChatContextScreen />);

    await fireEvent.press(getByText('대화 시작하기'));

    expect(global.mockNavigation.navigate).toHaveBeenCalledWith('ChatRoom');
  });
});
