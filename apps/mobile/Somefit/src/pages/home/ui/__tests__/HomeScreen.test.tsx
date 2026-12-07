/**
 * # HomeScreen 테스트
 * ---
 * - 간단설명: 내 정보 미등록/등록 두 상태와 각 진입 동선 검증
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { HomeScreen } from '../HomeScreen';

const PROFILE = {
  mbti: 'INFJ',
  gender: '여성',
  age: '25세',
  matchedTypes: ['ENFP', 'ENTP'],
};

const RECENT_RESULT = {
  partnerName: '서연',
  partnerMbti: 'ENFP',
  context: '썸 2주차 · 카페',
  score: 54,
};

describe('HomeScreen', () => {
  it('내 정보가 없으면 등록 안내 카드를 보여준다', async () => {
    const { getByText } = await render(<HomeScreen />);

    expect(getByText('아직 등록된 정보가 없어요')).toBeTruthy();
    expect(getByText('기본 정보를 등록해야 채팅이 가능해요.')).toBeTruthy();
    expect(getByText('내 정보 등록하기')).toBeTruthy();
  });

  it('등록 버튼을 누르면 내 정보 입력 1단계로 이동한다', async () => {
    const { getByText } = await render(<HomeScreen />);

    await fireEvent.press(getByText('내 정보 등록하기'));

    expect(global.mockNavigation.navigate).toHaveBeenCalledWith({
      name: 'MyInfoTab',
      params: { screen: 'MyInfoStep1' },
    });
  });

  it('내 정보가 있으면 요약 칩과 잘 맞는 유형을 보여준다', async () => {
    const { getByText, queryByText } = await render(
      <HomeScreen profile={PROFILE} />,
    );

    expect(getByText('INFJ')).toBeTruthy();
    expect(getByText('여성')).toBeTruthy();
    expect(getByText('25세')).toBeTruthy();
    expect(getByText('INFJ와 잘 맞는 유형')).toBeTruthy();
    expect(getByText('ENFP ›')).toBeTruthy();
    expect(getByText('ENTP ›')).toBeTruthy();
    expect(queryByText('아직 등록된 정보가 없어요')).toBeNull();
  });

  it('최근 결과가 있으면 상대와 점수를 보여준다', async () => {
    const { getByText } = await render(
      <HomeScreen profile={PROFILE} recentResult={RECENT_RESULT} />,
    );

    expect(getByText('최근 결과')).toBeTruthy();
    expect(getByText('ENFP · 서연')).toBeTruthy();
    expect(getByText('썸 2주차 · 카페')).toBeTruthy();
    expect(getByText('54%')).toBeTruthy();
  });

  it('최근 결과를 누르면 결과 화면으로 이동한다', async () => {
    const { getByText } = await render(
      <HomeScreen profile={PROFILE} recentResult={RECENT_RESULT} />,
    );

    await fireEvent.press(getByText('ENFP · 서연'));

    expect(global.mockNavigation.navigate).toHaveBeenCalledWith('ChatResult');
  });
});
