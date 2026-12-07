/**
 * # PartnerListScreen 테스트
 * ---
 * - 간단설명: 상대방 목록의 빈 상태/목록 상태와 추가 화면 이동 검증
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { PartnerListScreen } from '../PartnerListScreen';

describe('PartnerListScreen', () => {
  it('등록된 상대방이 없으면 안내 카드와 등록 버튼을 보여준다', async () => {
    const { getByText } = await render(<PartnerListScreen partners={[]} />);

    expect(getByText('등록된 상대방 0명')).toBeTruthy();
    expect(getByText('아직 등록된 정보가 없어요')).toBeTruthy();
    expect(
      getByText('기본 정보를 1개 이상 등록해야 채팅이 가능해요.'),
    ).toBeTruthy();
    expect(getByText('상대방 정보 등록하기')).toBeTruthy();
  });

  it('등록된 상대방이 있으면 이름과 MBTI를 카드로 보여준다', async () => {
    const { getByText, queryByText } = await render(
      <PartnerListScreen
        partners={[{ id: '1', name: '서연', mbti: 'ENFP' }]}
      />,
    );

    expect(getByText('등록된 상대방 1명')).toBeTruthy();
    expect(getByText('서연')).toBeTruthy();
    expect(getByText('ENFP')).toBeTruthy();
    expect(getByText('상대방 정보 추가')).toBeTruthy();
    expect(queryByText('아직 등록된 정보가 없어요')).toBeNull();
  });

  it('등록 버튼을 누르면 추가 1단계로 이동한다', async () => {
    const { getByText } = await render(<PartnerListScreen partners={[]} />);

    await fireEvent.press(getByText('상대방 정보 등록하기'));

    expect(global.mockNavigation.navigate).toHaveBeenCalledWith(
      'PartnerAddStep1',
    );
  });
});
