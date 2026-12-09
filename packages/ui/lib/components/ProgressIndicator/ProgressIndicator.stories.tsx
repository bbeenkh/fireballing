import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View, Text } from 'react-native';
import ProgressIndicator from './index';

/**
 * # ProgressIndicator.stories
 * ---
 * - 간단설명: 가입 진행률 바 비주얼 데모
 * - 제약사항 및 특이사항:
 *   - 피그마 `join_indicator_001`(81:585)의 20/40/60/80/100% 베리언트 기준
 */
const meta: Meta<typeof ProgressIndicator> = {
  title: 'Components/ProgressIndicator',
  component: ProgressIndicator,
  parameters: { layout: 'centered' },
  argTypes: {
    progress: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
};

export default meta;
type Story = StoryObj<typeof ProgressIndicator>;

/** 기본 (진행률 조절 가능) */
export const Default: Story = {
  args: { progress: 40 },
  render: args => (
    <View style={{ width: 350 }} className="p-gutter">
      <ProgressIndicator {...args} />
    </View>
  ),
};

/** 단계별 베리언트 */
export const Steps: Story = {
  render: () => (
    <View style={{ width: 350 }} className="gap-md p-gutter">
      {[20, 40, 60, 80, 100].map(progress => (
        <View key={progress} className="gap-xs">
          <Text className="text-caption text-text-secondary">{`${progress}%`}</Text>
          <ProgressIndicator progress={progress} />
        </View>
      ))}
    </View>
  ),
};
