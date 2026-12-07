/**
 * # ChatRoomScreen 테스트
 * ---
 * - 간단설명: 대화 진행 중 상태와 종료 상태의 하단 영역 전환 검증
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ChatRoomScreen } from '../ChatRoomScreen';

describe('ChatRoomScreen', () => {
  it('상대 정보와 대화 상태를 상단에 보여준다', async () => {
    const { getByText } = await render(<ChatRoomScreen />);

    expect(getByText('서연')).toBeTruthy();
    expect(getByText('썸 2주차 · 카페')).toBeTruthy();
    expect(getByText('서로의 취향을 알아가는 중')).toBeTruthy();
  });

  it('주고받은 메시지를 시각과 함께 보여준다', async () => {
    const { getByText } = await render(<ChatRoomScreen />);

    expect(getByText('오늘 카페 분위기 진짜 좋다 ☺️')).toBeTruthy();
    expect(getByText('그러게. 서연이 좋아할 것 같아서 골랐어.')).toBeTruthy();
    expect(getByText('오후 3:18')).toBeTruthy();
  });

  it('진행 중에는 입력창과 전송 버튼을 보여준다', async () => {
    const { getByPlaceholderText, getByText, queryByText } = await render(
      <ChatRoomScreen />,
    );

    expect(getByPlaceholderText('메시지를 입력하세요')).toBeTruthy();
    expect(getByText('전송')).toBeTruthy();
    expect(queryByText('결과 확인하기')).toBeNull();
  });

  it('대화가 끝나면 입력창 대신 결과 확인 버튼을 보여준다', async () => {
    const { getByText, queryByPlaceholderText } = await render(
      <ChatRoomScreen completed />,
    );

    expect(getByText('결과 확인하기')).toBeTruthy();
    expect(queryByPlaceholderText('메시지를 입력하세요')).toBeNull();
  });

  it('대화가 끝나면 상태 문구도 완료 문구로 바뀐다', async () => {
    const { getByText, queryByText } = await render(
      <ChatRoomScreen completed />,
    );

    expect(getByText('대화가 완료되었어요')).toBeTruthy();
    expect(queryByText('서로의 취향을 알아가는 중')).toBeNull();
  });

  it('결과 확인하기를 누르면 결과 화면으로 이동한다', async () => {
    const { getByText } = await render(<ChatRoomScreen completed />);

    await fireEvent.press(getByText('결과 확인하기'));

    expect(global.mockNavigation.navigate).toHaveBeenCalledWith('ChatResult');
  });
});
