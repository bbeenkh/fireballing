import React from 'react';
import { Pressable, Text, type PressableProps } from 'react-native';
import { Svg, Rect, Path } from 'react-native-svg';
import { twMerge } from '../../utils/twMerge';
import { colorTokens } from '../../tokens';

interface ICheckboxProps extends PressableProps {
  /** 체크 상태 */
  checked?: boolean;
  /** 체크박스 오른쪽 라벨 (생략 시 박스만 렌더) */
  label?: string;
  className?: string;
}

/**
 * # Checkbox
 * ---
 * - 간단설명: 체크박스 on/off 토글 컴포넌트 (약관 동의 등에 사용)
 * - 제약사항 및 특이사항:
 *   - 체크 상태 관리는 부모에서 처리한다
 *   - 피그마 `chk box` 기준: 24x24 터치 영역 안에 16x16 박스(radius 3, stroke 2)
 *   - checked=false: 흰 배경 + outline-variant 보더 / checked=true: primary 채움 + 흰 체크
 *   - 행 배경·`보기` 링크 등 주변 레이아웃은 사용하는 화면에서 조합한다
 * ---
 * @param checked 체크 상태
 * @param label 체크박스 오른쪽 라벨
 * ---
 * @example
 * <Checkbox
 *   checked={agreed}
 *   label="[필수] 서비스 이용약관 동의"
 *   onPress={() => setAgreed(!agreed)}
 * />
 */
export function Checkbox({
  checked = false,
  label,
  className,
  ...props
}: ICheckboxProps) {
  return (
    <Pressable
      className={twMerge('flex-row items-center gap-xs', className)}
      hitSlop={8}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      {...props}
    >
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Rect
          x={4}
          y={4}
          width={16}
          height={16}
          rx={3}
          fill={checked ? colorTokens.primary : colorTokens.surface}
          stroke={checked ? colorTokens.primary : colorTokens.outlineVariant}
          strokeWidth={2}
        />
        {checked && (
          <Path
            d="M9.00387 12.4961L10.4976 13.9898L14.9971 9.99707"
            stroke={colorTokens.surface}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </Svg>
      {label ? (
        <Text className="text-body-sm text-text-secondary">{label}</Text>
      ) : null}
    </Pressable>
  );
}

export default Checkbox;
