/**
 * # AppHeader 테스트
 * ---
 * - 간단설명: 워드마크 모드와 제목 모드, 뒤로가기·더보기 콜백 동작 검증
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { AppHeader } from '../AppHeader';

describe('AppHeader', () => {
  it('제목이 없으면 somefit 워드마크를 보여준다', async () => {
    const { getByText } = await render(<AppHeader />);

    expect(getByText('somefit')).toBeTruthy();
  });

  it('제목과 부제목을 받으면 워드마크 대신 그것을 보여준다', async () => {
    const { getByText, queryByText } = await render(
      <AppHeader title="서연" subtitle="썸 2주차 · 카페" />,
    );

    expect(getByText('서연')).toBeTruthy();
    expect(getByText('썸 2주차 · 카페')).toBeTruthy();
    expect(queryByText('somefit')).toBeNull();
  });

  it('뒤로가기와 더보기를 누르면 각 콜백을 호출한다', async () => {
    const onBack = jest.fn();
    const onMore = jest.fn();
    const { getByLabelText } = await render(
      <AppHeader title="서연" onBack={onBack} onMore={onMore} />,
    );

    await fireEvent.press(getByLabelText('뒤로가기'));
    await fireEvent.press(getByLabelText('더보기'));

    expect(onBack).toHaveBeenCalledTimes(1);
    expect(onMore).toHaveBeenCalledTimes(1);
  });

  it('콜백을 주지 않으면 해당 버튼을 렌더하지 않는다', async () => {
    const { queryByLabelText } = await render(<AppHeader />);

    expect(queryByLabelText('뒤로가기')).toBeNull();
    expect(queryByLabelText('더보기')).toBeNull();
  });
});
