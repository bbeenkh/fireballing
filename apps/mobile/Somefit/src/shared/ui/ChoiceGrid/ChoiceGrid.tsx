import React from 'react';
import { View } from 'react-native';
import { Typography, SelectButton } from '@somefit/core-ui';

/**
 * ChoiceGrid Props
 */
interface IChoiceGridProps {
  /** 섹션 제목 */
  label: string;
  /** 제목 우측에 표시할 보조 문구 */
  hint?: string;
  /** 선택지 목록 */
  options: readonly string[];
  /** 현재 선택된 값 */
  value?: string;
  /** 선택 변경 콜백 */
  onChange: (value: string) => void;
  /** 한 줄에 배치할 개수 (기본 4) */
  columns?: number;
  /** 선택지 크기. sm = h42/caption, md = h52/body-sm (기본값: 'sm') */
  size?: 'sm' | 'md';
}

/**
 * # ChoiceGrid
 * ---
 * - 간단설명: 라벨 + 선택 버튼 그리드 (성별·MBTI·연애 스타일·직업에 공통으로 쓰인다)
 * - 제약사항 및 특이사항:
 *   - 줄 단위로 끊어 flex-1로 균등 분할한다. 마지막 줄이 비면 빈 칸을 채워
 *     선택지 폭이 늘어나지 않게 한다 (스토리보드의 직업 5개 배치)
 * ---
 * @param label 섹션 제목
 * @param hint 제목 우측 보조 문구
 * @param options 선택지 목록
 * @param value 현재 선택된 값
 * @param onChange 선택 변경 콜백
 * @param columns 한 줄에 배치할 개수
 * @param size 선택지 크기 ('sm' | 'md')
 * ---
 * @example
 * <ChoiceGrid label="성별" options={['여성', '남성']} value={gender} onChange={setGender} columns={2} />
 */
export function ChoiceGrid({
  label,
  hint,
  options,
  value,
  onChange,
  columns = 4,
  size = 'sm',
}: IChoiceGridProps) {
  const rows: (string | null)[][] = [];
  for (let i = 0; i < options.length; i += columns) {
    const row: (string | null)[] = [...options.slice(i, i + columns)];
    while (row.length < columns) {
      row.push(null);
    }
    rows.push(row);
  }

  return (
    <View className="w-full gap-sm">
      <View className="w-full flex-row items-center justify-between">
        <Typography variant="caption">{label}</Typography>
        {hint ? (
          <Typography variant="caption" className="text-text-secondary">
            {hint}
          </Typography>
        ) : null}
      </View>
      <View className="w-full gap-sm">
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} className="w-full flex-row gap-sm">
            {row.map((option, columnIndex) =>
              option === null ? (
                // 마지막 줄이 비는 경우 남은 칸을 차지해 선택지 폭을 고정한다
                <View key={`spacer-${columnIndex}`} className="flex-1" />
              ) : (
                <SelectButton
                  key={option}
                  variant="choice"
                  size={size}
                  selected={value === option}
                  accessibilityRole="button"
                  accessibilityLabel={`${option} 선택`}
                  accessibilityState={{ selected: value === option }}
                  onPress={() => onChange(option)}
                  className="flex-1"
                >
                  {option}
                </SelectButton>
              ),
            )}
          </View>
        ))}
      </View>
    </View>
  );
}
