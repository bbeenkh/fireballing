import React from 'react';
import { View, ScrollView } from 'react-native';
import { Typography, Button } from '@somefit/core-ui';
import { StepProgress } from '@/shared/ui/StepProgress';
import { GuideBubble } from '@/shared/ui/GuideBubble';

/**
 * FormScaffold Props
 */
interface IFormScaffoldProps {
  /** 현재 단계 (1부터 시작) */
  currentStep: number;
  /** 말풍선 안내 문구 */
  guideMessage: string;
  /** 하단 고정 버튼 라벨 */
  ctaLabel: string;
  /** 하단 고정 버튼 콜백 */
  onSubmit: () => void;
  /** 입력 섹션들 */
  children: React.ReactNode;
}

/**
 * # FormScaffold
 * ---
 * - 간단설명: 진행 표시 + 마스코트 안내 + 입력 영역 + 하단 고정 CTA로 이루어진 입력 화면 골격
 * - 제약사항 및 특이사항:
 *   - 전체 단계 수는 스토리보드 기준 2단계로 고정이다
 * ---
 * @param currentStep 현재 단계
 * @param guideMessage 말풍선 안내 문구
 * @param ctaLabel 하단 버튼 라벨
 * @param onSubmit 하단 버튼 콜백
 * @param children 입력 섹션들
 */
export function FormScaffold({
  currentStep,
  guideMessage,
  ctaLabel,
  onSubmit,
  children,
}: IFormScaffoldProps) {
  return (
    <View className="flex-1 bg-surface">
      <ScrollView contentContainerClassName="gap-md px-gutter pb-lg pt-lg">
        <StepProgress currentStep={currentStep} totalSteps={2} />
        <GuideBubble message={guideMessage} />
        {children}
      </ScrollView>

      <View className="w-full bg-surface px-gutter pb-lg pt-3">
        <Button
          variant="primary"
          size="lg"
          className="w-full items-center justify-center"
          onPress={onSubmit}
        >
          <Typography variant="body" className="text-on-primary">
            {ctaLabel}
          </Typography>
        </Button>
      </View>
    </View>
  );
}
