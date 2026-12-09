import React from 'react';
import { View, type ViewProps } from 'react-native';
import { twMerge } from '../../utils/twMerge';

interface IProgressIndicatorProps extends ViewProps {
  /** 진행률 (0~100) */
  progress: number;
  className?: string;
}

/**
 * # ProgressIndicator
 * ---
 * - 간단설명: 가입 등 단계별 진행률 바 컴포넌트
 * - 제약사항 및 특이사항:
 *   - progress 값은 0~100 사이
 *   - 피그마 `join_indicator_001`(81:585) 기준: 높이 4px, 각진 모서리
 *   - 트랙 `text-disabled`(#f5d8e1) + 진행 `primary`(#8b5fa0)
 * ---
 * @param progress 진행률 (0~100)
 * ---
 * @example
 * <ProgressIndicator progress={40} />
 */
export function ProgressIndicator({
  progress,
  className,
  ...props
}: IProgressIndicatorProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <View
      className={twMerge(
        'h-[4px] w-full bg-text-disabled',
        className,
      )}
      {...props}
    >
      <View
        className="h-full bg-primary"
        style={{ width: `${clampedProgress}%` }}
      />
    </View>
  );
}

export default ProgressIndicator;
