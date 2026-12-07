import React, { useState } from 'react';
import { View } from 'react-native';
import { Typography } from '@somefit/core-ui';
import { GENDER_OPTIONS, MBTI_TYPES } from '../lib/constants';
import { ChoiceGrid } from '@/shared/ui/ChoiceGrid';
import { FormScaffold } from './FormScaffold';

/**
 * ProfileBasicStep Props
 */
interface IProfileBasicStepProps {
  /** 말풍선 안내 문구 (내 정보 / 상대방 정보에 따라 달라진다) */
  guideMessage: string;
  /** 하단 버튼 라벨 */
  ctaLabel: string;
  /** 하단 버튼 콜백 */
  onSubmit: () => void;
}

/**
 * # ProfileBasicStep
 * ---
 * - 간단설명: 프로필 입력 1단계 — 성별과 MBTI 16유형을 고른다
 * - 제약사항 및 특이사항:
 *   - 내 정보 / 상대방 정보 두 플로우가 같은 폼을 쓰므로 문구만 주입받는다
 *   - 퍼블리싱 단계라 선택값은 화면 로컬 상태로만 유지한다
 *   - '모름 · 2문항으로 찾기'의 간이 진단은 별도 티켓
 * ---
 * @param guideMessage 말풍선 안내 문구
 * @param ctaLabel 하단 버튼 라벨
 * @param onSubmit 하단 버튼 콜백
 * ---
 * @example
 * <ProfileBasicStep guideMessage="상대방을 알려주세요" ctaLabel="다음" onSubmit={goNext} />
 */
export function ProfileBasicStep({
  guideMessage,
  ctaLabel,
  onSubmit,
}: IProfileBasicStepProps) {
  const [gender, setGender] = useState<string>();
  const [mbti, setMbti] = useState<string>();

  return (
    <FormScaffold
      currentStep={1}
      guideMessage={guideMessage}
      ctaLabel={ctaLabel}
      onSubmit={onSubmit}
    >
      <ChoiceGrid
        label="성별"
        options={GENDER_OPTIONS}
        value={gender}
        onChange={setGender}
        columns={2}
      />

      <View className="w-full gap-sm">
        <ChoiceGrid
          label="MBTI"
          hint="선택"
          options={MBTI_TYPES}
          value={mbti}
          onChange={setMbti}
        />
        <Typography
          variant="caption"
          className="w-full text-center text-text-secondary"
        >
          모름 · 2문항으로 찾기
        </Typography>
      </View>
    </FormScaffold>
  );
}
