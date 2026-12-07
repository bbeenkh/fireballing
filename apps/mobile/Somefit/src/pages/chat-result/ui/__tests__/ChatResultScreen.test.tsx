/**
 * # ChatResultScreen 테스트
 * ---
 * - 간단설명: AI 생성 결과 리포트의 섹션 구성 검증
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { ChatResultScreen } from '../ChatResultScreen';

describe('ChatResultScreen', () => {
  it('상단에 결과 제목과 대화 맥락을 보여준다', async () => {
    const { getByText } = await render(<ChatResultScreen />);

    expect(getByText('채팅 결과')).toBeTruthy();
    expect(getByText('서연 · 썸 2주차 · 카페')).toBeTruthy();
  });

  it('AI 생성 결과임을 표시하고 제목을 보여준다', async () => {
    const { getByText } = await render(<ChatResultScreen />);

    expect(getByText('AI 생성 결과 · 예시')).toBeTruthy();
    expect(getByText('서연과의 대화를 돌아봤어요')).toBeTruthy();
  });

  it('리포트 4개 섹션을 모두 보여준다', async () => {
    const { getByText } = await render(<ChatResultScreen />);

    ['대화 요약', '잘한 점', '다음 대화 제안', '한 줄 피드백'].forEach(
      section => {
        expect(getByText(section)).toBeTruthy();
      },
    );
  });
});
