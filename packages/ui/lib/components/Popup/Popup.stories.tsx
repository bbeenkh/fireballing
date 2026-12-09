import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Popup from './index';
import { colorTokens } from '../../tokens';

/**
 * # Popup.stories
 * ---
 * - 간단설명: 모달 팝업(제목 + 하단 버튼) 비주얼 데모
 * - 제약사항 및 특이사항:
 *   - 피그마 `popup_example`(81:1176) 기준이며, 가운데 콘텐츠(QR 등)는 제외한 프레임만 확인한다
 *   - 웹 스토리북에서는 react-native Modal이 shim으로 대체되어 구조만 확인된다
 */
const meta: Meta<typeof Popup> = {
  title: 'Components/Popup',
  component: Popup,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof Popup>;

/** 제목 + 단일 버튼 (가운데 내용물 없음) */
export const Default: Story = {
  render: function Render() {
    const [visible, setVisible] = useState(true);
    return (
      <div
        style={{
          height: '100vh',
          backgroundColor: colorTokens.background,
          position: 'relative',
        }}
      >
        <Popup
          visible={visible}
          title="내 프로필 카드 공유하기"
          confirmLabel="닫기"
          onClose={() => setVisible(false)}
          onConfirm={() => setVisible(false)}
        />
      </div>
    );
  },
};

/** 취소/확인 듀얼 버튼 */
export const DualButton: Story = {
  render: function Render() {
    const [visible, setVisible] = useState(true);
    return (
      <div
        style={{
          height: '100vh',
          backgroundColor: colorTokens.background,
          position: 'relative',
        }}
      >
        <Popup
          visible={visible}
          title="데이터를 초기화할까요?"
          align="left"
          tone="danger"
          cancelLabel="취소"
          confirmLabel="확인"
          onClose={() => setVisible(false)}
          onCancel={() => setVisible(false)}
          onConfirm={() => setVisible(false)}
        />
      </div>
    );
  },
};
