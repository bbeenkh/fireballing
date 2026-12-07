/**
 * # 프로필 입력 폼 위젯 테스트
 * ---
 * - 간단설명: 1단계(성별·MBTI), 2단계(이름·생년월일·연애 스타일·직업) 위젯 동작 검증
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ProfileBasicStep } from '../ProfileBasicStep';
import { ProfileDetailStep } from '../ProfileDetailStep';

describe('ProfileBasicStep', () => {
  it('안내 문구와 진행 단계를 보여준다', async () => {
    const { getByText } = await render(
      <ProfileBasicStep
        guideMessage="상대방을 알려주세요"
        ctaLabel="다음"
        onSubmit={jest.fn()}
      />,
    );

    expect(getByText('상대방을 알려주세요')).toBeTruthy();
    expect(getByText('1 / 2')).toBeTruthy();
  });

  it('성별 2종과 MBTI 16유형을 모두 보여준다', async () => {
    const { getByText } = await render(
      <ProfileBasicStep
        guideMessage="나를 알려주세요"
        ctaLabel="다음"
        onSubmit={jest.fn()}
      />,
    );

    expect(getByText('여성')).toBeTruthy();
    expect(getByText('남성')).toBeTruthy();
    expect(getByText('ISTJ')).toBeTruthy();
    expect(getByText('ENTJ')).toBeTruthy();
    expect(getByText('모름 · 2문항으로 찾기')).toBeTruthy();
  });

  it('선택지를 누르면 선택 상태가 바뀐다', async () => {
    const { getByLabelText } = await render(
      <ProfileBasicStep
        guideMessage="상대방을 알려주세요"
        ctaLabel="다음"
        onSubmit={jest.fn()}
      />,
    );

    await fireEvent.press(getByLabelText('ENFP 선택'));

    expect(getByLabelText('ENFP 선택').props.accessibilityState).toEqual({
      selected: true,
    });
  });

  it('CTA를 누르면 onSubmit을 호출한다', async () => {
    const onSubmit = jest.fn();
    const { getByText } = await render(
      <ProfileBasicStep
        guideMessage="상대방을 알려주세요"
        ctaLabel="다음"
        onSubmit={onSubmit}
      />,
    );

    await fireEvent.press(getByText('다음'));

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});

describe('ProfileDetailStep', () => {
  it('2단계 진행 표시와 안내 문구를 보여준다', async () => {
    const { getByText } = await render(
      <ProfileDetailStep
        guideMessage="상대방 정보를 더 알려주세요"
        ctaLabel="상대방 정보 저장"
        onSubmit={jest.fn()}
      />,
    );

    expect(getByText('2 / 2')).toBeTruthy();
    expect(getByText('상대방 정보를 더 알려주세요')).toBeTruthy();
  });

  it('이름·생년월일·연애 스타일·직업 입력 항목을 보여준다', async () => {
    const { getByText, getByPlaceholderText } = await render(
      <ProfileDetailStep
        guideMessage="상대방 정보를 더 알려주세요"
        ctaLabel="상대방 정보 저장"
        onSubmit={jest.fn()}
      />,
    );

    expect(getByPlaceholderText('이름을 입력해 주세요')).toBeTruthy();
    expect(getByText('년도 선택')).toBeTruthy();
    expect(getByText('날짜 선택')).toBeTruthy();
    expect(getByText('리드형')).toBeTruthy();
    expect(getByText('반반')).toBeTruthy();
    expect(getByText('프리랜서')).toBeTruthy();
  });

  it('CTA를 누르면 onSubmit을 호출한다', async () => {
    const onSubmit = jest.fn();
    const { getByText } = await render(
      <ProfileDetailStep
        guideMessage="상대방 정보를 더 알려주세요"
        ctaLabel="상대방 정보 저장"
        onSubmit={onSubmit}
      />,
    );

    await fireEvent.press(getByText('상대방 정보 저장'));

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
