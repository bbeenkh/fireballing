import React from 'react';
import { View } from 'react-native';
import { Typography, StepIndicator } from '@somefit/core-ui';

/**
 * # StepProgress
 * ---
 * - 간단설명: 입력 플로우 상단의 진행 표시 (도트 + `n / total`)
 * ---
 * @param currentStep 현재 단계 (1부터 시작)
 * @param totalSteps 전체 단계 수
 * ---
 * @example
 * <StepProgress currentStep={1} totalSteps={2} />
 */
export function StepProgress({
  currentStep,
  totalSteps,
}: {
  currentStep: number;
  totalSteps: number;
}) {
  return (
    <View className="w-full flex-row items-center gap-sm">
      <StepIndicator currentStep={currentStep} totalSteps={totalSteps} />
      <Typography variant="caption" className="text-text-secondary">
        {`${currentStep} / ${totalSteps}`}
      </Typography>
    </View>
  );
}
