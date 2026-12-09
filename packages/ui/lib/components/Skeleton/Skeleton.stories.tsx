import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View, Text } from 'react-native';
import Skeleton from './index';

/**
 * # Skeleton.stories
 * ---
 * - 간단설명: 정적 스켈레톤 블록과 실제 적용 패턴 데모
 * - 제약사항 및 특이사항:
 *   - 피그마 `Skeleton UI · 정적 로딩 샘플`(228:553) 기준
 */
const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

/** 카드 한 칸 (라벨 + 내용) */
function SampleCard({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <View className="min-h-[128px] flex-1 gap-md rounded-lg border border-outline-soft bg-surface p-md">
      <Text className="text-caption text-text-sub">{label}</Text>
      {children}
    </View>
  );
}

/** 01 기본 요소 — 텍스트 / 아바타 / 태그 / 버튼 */
export const Elements: Story = {
  render: () => (
    <View className="flex-row gap-md bg-background p-xl">
      <SampleCard label="텍스트">
        <View className="gap-2.5">
          <Skeleton width={132} height={14} />
          <Skeleton width={96} height={10} radius={5} tone="soft" />
        </View>
      </SampleCard>
      <SampleCard label="아바타">
        <Skeleton shape="circle" width={48} />
      </SampleCard>
      <SampleCard label="태그">
        <Skeleton shape="pill" width={72} height={28} />
      </SampleCard>
      <SampleCard label="버튼">
        <Skeleton width={144} height={48} radius={8} />
      </SampleCard>
    </View>
  ),
};

/** 02 적용 샘플 — 프로필 카드 로딩 */
export const ProfileCard: Story = {
  render: () => (
    <View className="bg-background p-xl">
      <View
        style={{ width: 390 }}
        className="gap-gutter rounded-lg border border-outline-soft bg-surface p-gutter"
      >
        <Text className="text-subtitle text-text-primary">
          프로필 카드 로딩
        </Text>
        <View className="flex-row items-center gap-3.5">
          <Skeleton shape="circle" width={48} />
          <View className="flex-1 gap-2.5">
            <Skeleton width={124} height={16} />
            <Skeleton width={172} height={10} radius={5} tone="soft" />
          </View>
        </View>
        <View className="flex-row gap-sm">
          <Skeleton shape="pill" width={64} height={28} tone="soft" />
          <Skeleton shape="pill" width={56} height={28} tone="soft" />
          <Skeleton shape="pill" width={56} height={28} tone="soft" />
        </View>
        <View className="gap-3">
          <Skeleton width={136} height={12} />
          <Skeleton width={252} height={12} tone="soft" />
          <Skeleton width={192} height={12} tone="soft" />
        </View>
        <Skeleton height={48} radius={8} />
      </View>
    </View>
  ),
};

/** 02 적용 샘플 — 상대방 목록 로딩 */
export const List: Story = {
  render: () => (
    <View className="bg-background p-xl">
      <View
        style={{ width: 390 }}
        className="gap-gutter rounded-lg border border-outline-soft bg-surface p-gutter"
      >
        <Text className="text-subtitle text-text-primary">
          상대방 목록 로딩
        </Text>
        {[132, 112, 144].map(nameWidth => (
          <View key={nameWidth} className="flex-row items-center gap-3 py-sm">
            <Skeleton shape="circle" width={40} />
            <View className="flex-1 gap-2.5">
              <Skeleton width={nameWidth} height={14} />
              <Skeleton width={80} height={10} radius={5} tone="soft" />
            </View>
            <Skeleton shape="pill" width={40} height={24} tone="soft" />
          </View>
        ))}
      </View>
    </View>
  ),
};
