import React from 'react';
import {
  Pressable,
  View,
  Text,
  type PressableProps,
  type ViewProps,
} from 'react-native';
import { twMerge } from '../../utils/twMerge';

/**
 * SelectButton 변형
 * - default = 세로 목록형 (h52, 좌측 정렬)
 * - choice = 스토리보드의 `ChooseBtn` (h42, 중앙 정렬, 그리드/가로 배치용)
 */
type SelectButtonVariant = 'default' | 'choice';

interface ISelectButtonProps extends PressableProps {
  /** 버튼 변형 (기본값: 'default') */
  variant?: SelectButtonVariant;
  /** choice 변형의 크기. sm = h42/caption, md = h52/body-sm (기본값: 'sm') */
  size?: 'sm' | 'md';
  /** 선택 상태 */
  selected?: boolean;
  className?: string;
  children: React.ReactNode;
}

interface ISelectButtonGroupProps extends ViewProps {
  /** 그룹 라벨 */
  label?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * # SelectButton
 * ---
 * - 간단설명: 선택 옵션 버튼 컴포넌트
 * - 제약사항 및 특이사항:
 *   - 선택 시 퍼플 배경 + 체크 아이콘, 미선택 시 회색 배경
 *   - 선택 상태 관리는 부모에서 처리
 *   - SelectButton.Group으로 그룹핑하여 라벨과 수직 레이아웃 제공
 *   - variant='choice'는 스토리보드의 `ChooseBtn` 스펙(h42·중앙 정렬)으로,
 *     성별·MBTI·직업처럼 가로/그리드로 늘어놓는 선택지에 쓴다
 * ---
 * @param variant 버튼 변형 ('default' | 'choice')
 * @param size choice 변형 크기 ('sm' | 'md')
 * @param selected 선택 상태
 * @param children 버튼 라벨 텍스트
 * ---
 * @example
 * <SelectButton.Group label="질문">
 *   <SelectButton selected onPress={() => setType('에겐')}>에겐</SelectButton>
 *   <SelectButton onPress={() => setType('테토')}>테토</SelectButton>
 * </SelectButton.Group>
 */
function SelectButton({
  variant = 'default',
  size = 'sm',
  selected,
  className,
  children,
  ...props
}: ISelectButtonProps) {
  const isChoice = variant === 'choice';

  return (
    <Pressable
      className={twMerge(
        'rounded-md flex-row items-center',
        isChoice
          ? `${size === 'md' ? 'h-[52px]' : 'h-[42px]'} px-xs py-[10px] justify-center`
          : 'h-[52px] px-md py-md justify-between',
        selected
          ? 'bg-primary-light border border-primary'
          : isChoice
            ? 'bg-background'
            : 'bg-surface-dim',
        className,
      )}
      {...props}
    >
      <Text
        className={twMerge(
          'flex-1',
          isChoice
            ? `text-center ${size === 'md' ? 'text-body-sm' : 'text-caption'}`
            : 'text-body-sm',
          selected
            ? 'text-primary font-semibold'
            : 'text-text-primary font-medium',
        )}
      >
        {children}
      </Text>
    </Pressable>
  );
}

/**
 * # SelectButton.Group
 * ---
 * - 간단설명: SelectButton을 수직 배치하고 라벨을 표시하는 컨테이너
 * ---
 * @param label 그룹 상단에 표시할 라벨
 * @param children SelectButton 컴포넌트들
 */
function SelectButtonGroup({
  label,
  className,
  children,
  ...props
}: ISelectButtonGroupProps) {
  return (
    <View className={twMerge('gap-sm', className)} {...props}>
      {label && (
        <Text className="text-detail font-semibold text-text-primary">
          {label}
        </Text>
      )}
      <View className="gap-sm">{children}</View>
    </View>
  );
}

SelectButton.Group = SelectButtonGroup;

export type {
  ISelectButtonProps,
  ISelectButtonGroupProps,
  SelectButtonVariant,
};
export default SelectButton;
