import React from 'react';
import { View, type ViewProps } from 'react-native';
import { twMerge } from '../../utils/twMerge';

/** 스켈레톤 블록 모양 */
type SkeletonShape = 'block' | 'pill' | 'circle';

interface ISkeletonProps extends ViewProps {
  /** 가로 크기(px). 생략 시 부모 폭을 채움 */
  width?: number;
  /** 세로 크기(px). shape='circle'이면 width와 동일하게 적용 */
  height?: number;
  /** 모양 (기본 'block') */
  shape?: SkeletonShape;
  /** 모서리 반경(px). shape='block'에서만 사용 (기본 6) */
  radius?: number;
  /** 톤. 'strong'=제목·버튼 등 주요 블록, 'soft'=보조 정보 (기본 'strong') */
  tone?: 'strong' | 'soft';
  className?: string;
}

/**
 * # Skeleton
 * ---
 * - 간단설명: 콘텐츠 로딩 중 자리를 대신 차지하는 정적 스켈레톤 블록
 * - 제약사항 및 특이사항:
 *   - 피그마 `Skeleton UI · 정적 로딩 샘플`(228:553) 기준이며 애니메이션 없는 정적 블록이다
 *   - 실제 콘텐츠의 배치·간격을 그대로 유지한 채 정보 영역만 이 블록으로 대체한다
 *   - shape='circle'은 width를 지름으로 사용하고, 'pill'은 height의 절반을 반경으로 쓴다
 * ---
 * @param width 가로 크기(px), 생략 시 100%
 * @param height 세로 크기(px)
 * @param shape 모양 ('block' | 'pill' | 'circle')
 * @param radius 모서리 반경(px), shape='block' 전용
 * @param tone 톤 ('strong' | 'soft')
 * ---
 * @example
 * <Skeleton width={132} height={14} />
 * <Skeleton shape="circle" width={48} />
 * <Skeleton shape="pill" width={72} height={28} tone="soft" />
 */
export function Skeleton({
  width,
  height,
  shape = 'block',
  radius = 6,
  tone = 'strong',
  className,
  style,
  ...props
}: ISkeletonProps) {
  const isCircle = shape === 'circle';
  const boxWidth = width ?? '100%';
  const boxHeight = isCircle ? (width ?? 0) : (height ?? 0);
  const borderRadius =
    shape === 'block' ? radius : (isCircle ? (width ?? 0) : boxHeight) / 2;

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      className={twMerge(
        tone === 'soft' ? 'bg-skeleton-soft' : 'bg-skeleton',
        className,
      )}
      style={[{ width: boxWidth, height: boxHeight, borderRadius }, style]}
      {...props}
    />
  );
}

export default Skeleton;
