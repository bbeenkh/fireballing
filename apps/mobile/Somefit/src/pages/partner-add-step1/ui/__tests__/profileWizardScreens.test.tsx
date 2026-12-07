/**
 * # 프로필 입력 플로우 화면 테스트
 * ---
 * - 간단설명: 내 정보/상대방 정보 2단계 화면이 각자의 문구와 다음 이동을 올바르게 연결하는지 검증
 * - 제약사항 및 특이사항:
 *   - 폼 본문 동작은 widgets/profile-form 테스트가 담당하고, 여기서는 배선만 본다
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { PartnerAddStep1Screen } from '@/pages/partner-add-step1';
import { PartnerAddStep2Screen } from '@/pages/partner-add-step2';
import { MyInfoStep1Screen } from '@/pages/my-info-step1';
import { MyInfoStep2Screen } from '@/pages/my-info-step2';

describe('프로필 입력 플로우 화면', () => {
  it.each([
    [
      '상대방 1단계',
      PartnerAddStep1Screen,
      '상대방을 알려주세요',
      '다음',
      'PartnerAddStep2',
    ],
    [
      '상대방 2단계',
      PartnerAddStep2Screen,
      '상대방 정보를 더 알려주세요',
      '상대방 정보 저장',
      'PartnerList',
    ],
    [
      '내 정보 1단계',
      MyInfoStep1Screen,
      '나를 알려주세요',
      '다음',
      'MyInfoStep2',
    ],
    [
      '내 정보 2단계',
      MyInfoStep2Screen,
      '내 정보를 더 알려주세요',
      '내 정보 저장',
      'MyInfoStep1',
    ],
  ])(
    '%s는 안내 문구와 CTA를 보여주고 눌리면 다음 화면으로 이동한다',
    async (_label, Screen, guide, cta, nextRoute) => {
      const { getByText } = await render(<Screen />);

      expect(getByText(guide)).toBeTruthy();

      await fireEvent.press(getByText(cta));

      expect(global.mockNavigation.navigate).toHaveBeenCalledWith(nextRoute);
    },
  );
});
