import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View, Text } from 'react-native';
import Checkbox from './index';
import { colorTokens } from '../../tokens';

/**
 * # Checkbox.stories
 * ---
 * - 간단설명: 체크박스 상태별 비주얼 데모
 * - 제약사항 및 특이사항:
 *   - 피그마 `chk box`(81:804 off / 81:943 on)와 약관 동의 행(81:801) 기준
 */
const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

/** 박스만 (off / on) */
export const States: Story = {
  render: () => (
    <View className="flex-row gap-md p-gutter">
      <Checkbox checked={false} />
      <Checkbox checked />
    </View>
  ),
};

/** 라벨 포함 — 탭하면 토글 */
export const WithLabel: Story = {
  render: function Render() {
    const [checked, setChecked] = useState(false);
    return (
      <View className="p-gutter">
        <Checkbox
          checked={checked}
          label="[필수] 서비스 이용약관 동의"
          onPress={() => setChecked(!checked)}
        />
      </View>
    );
  },
};

/** 약관 동의 목록 (피그마 sheet_off / sheet_on) */
export const TermsList: Story = {
  parameters: { layout: 'fullscreen' },
  render: function Render() {
    const terms = [
      '[필수] 서비스 이용약관 동의',
      '[필수] 개인정보 처리방침 동의',
      '[필수] 만 14세 이상입니다',
    ];
    const [checked, setChecked] = useState<boolean[]>([false, false, false]);
    const allChecked = checked.every(Boolean);

    return (
      <View
        className="gap-sm p-gutter"
        style={{ backgroundColor: colorTokens.surface, width: 390 }}
      >
        {terms.map((label, i) => (
          <View
            key={label}
            className="h-[52px] flex-row items-center justify-between rounded-md bg-background px-md"
          >
            <Checkbox
              checked={checked[i]}
              label={label}
              onPress={() =>
                setChecked(prev => prev.map((v, j) => (j === i ? !v : v)))
              }
            />
            <Text className="text-body-sm text-text-secondary">보기</Text>
          </View>
        ))}
        <View className="h-[52px] flex-row items-center rounded-md bg-background px-md">
          <Checkbox
            checked={allChecked}
            label="이용약관에 모두 동의"
            onPress={() => setChecked(terms.map(() => !allChecked))}
          />
        </View>
      </View>
    );
  },
};
