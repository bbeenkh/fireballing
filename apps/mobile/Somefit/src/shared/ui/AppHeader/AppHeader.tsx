import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Typography,
  IconChevronLeft,
  IconMore,
  colorTokens,
} from '@somefit/core-ui';

/**
 * AppHeader Props
 */
interface IAppHeaderProps {
  /** 제목. 없으면 somefit 워드마크를 표시한다 */
  title?: string;
  /** 제목 아래 보조 설명 (대화 상대 컨텍스트 등) */
  subtitle?: string;
  /** 뒤로가기 콜백. 주지 않으면 버튼을 렌더하지 않는다 */
  onBack?: () => void;
  /** 더보기 콜백. 주지 않으면 버튼을 렌더하지 않는다 */
  onMore?: () => void;
  /** 상단바 변형. 'conversation'은 대화 화면용 64px 높이 + 하단 보더 (기본값: 'plain') */
  variant?: 'plain' | 'conversation';
}

/**
 * # AppHeader
 * ---
 * - 간단설명: 모든 화면 상단에 쓰이는 56px 상단바 (워드마크 또는 제목 + 선택적 뒤로가기/더보기)
 * - 제약사항 및 특이사항:
 *   - 네비게이션 헤더(`headerShown`)를 끄고 이 컴포넌트를 쓴다
 *   - 상태바 영역(`insets.top`)을 자체적으로 패딩 처리하므로 화면에서 따로 넣지 말 것
 *   - 워드마크는 피그마상 텍스트 노드라 이미지가 아닌 텍스트로 구현했다 (전용 폰트 미번들)
 * ---
 * @param title 제목. 없으면 워드마크
 * @param subtitle 제목 아래 보조 설명
 * @param onBack 뒤로가기 콜백
 * @param onMore 더보기 콜백
 * @param variant 상단바 변형 ('plain' | 'conversation')
 * ---
 * @example
 * <AppHeader onMore={openMenu} />
 * <AppHeader title="서연" subtitle="썸 2주차 · 카페" onBack={goBack} />
 */
export function AppHeader({
  title,
  subtitle,
  onBack,
  onMore,
  variant = 'plain',
}: IAppHeaderProps) {
  const insets = useSafeAreaInsets();
  const barHeight = variant === 'conversation' ? 64 : 56;

  return (
    <View
      className={`w-full flex-row items-center justify-between bg-surface px-gutter ${
        variant === 'conversation' ? 'border-b border-outline' : ''
      }`}
      style={{ paddingTop: insets.top, height: barHeight + insets.top }}
    >
      <View className={onBack ? 'w-10 items-start' : 'w-0'}>
        {onBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="뒤로가기"
            onPress={onBack}
            hitSlop={8}
          >
            <IconChevronLeft size={24} color={colorTokens.textPrimary} />
          </Pressable>
        ) : null}
      </View>

      <View
        className={title ? 'flex-1 items-center' : 'flex-1 items-start'}
      >
        {title ? (
          <>
            <Typography variant="detail" className="text-text-primary">
              {title}
            </Typography>
            {subtitle ? (
              <Typography variant="caption" className="text-text-sub">
                {subtitle}
              </Typography>
            ) : null}
          </>
        ) : (
          <Text style={styles.wordmark}>somefit</Text>
        )}
      </View>

      <View className="w-10 items-end">
        {onMore ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="더보기"
            onPress={onMore}
            hitSlop={8}
          >
            <IconMore size={24} color={colorTokens.textPrimary} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  /** 워드마크 — 피그마 `somefit · 워드마크` 텍스트 노드 스펙 (26px / ExtraBold / -0.59 자간) */
  wordmark: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.59,
    lineHeight: 29,
    color: colorTokens.textPrimary,
  },
});
