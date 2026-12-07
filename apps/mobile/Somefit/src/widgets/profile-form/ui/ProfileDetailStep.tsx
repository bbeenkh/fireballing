import React, { useState } from 'react';
import { View, Pressable } from 'react-native';
import { Typography, Input } from '@somefit/core-ui';
import { DATING_STYLE_OPTIONS, JOB_OPTIONS } from '../lib/constants';
import { ChoiceGrid } from '@/shared/ui/ChoiceGrid';
import { FormScaffold } from './FormScaffold';

/** 이름 입력 최대 길이 */
const NAME_MAX_LENGTH = 10;

/**
 * ProfileDetailStep Props
 */
interface IProfileDetailStepProps {
  /** 말풍선 안내 문구 */
  guideMessage: string;
  /** 하단 버튼 라벨 */
  ctaLabel: string;
  /** 하단 버튼 콜백 */
  onSubmit: () => void;
}

/**
 * # PickerField
 * ---
 * - 간단설명: 라벨 + 탭하면 선택기가 열리는 입력 필드 (생년월일 년도/날짜)
 * - 제약사항 및 특이사항:
 *   - 퍼블리싱 단계라 실제 선택기(휠/달력) 연결은 하지 않는다
 * ---
 * @param label 필드 라벨
 * @param placeholder 선택 전 안내 문구
 */
function PickerField({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  return (
    <View className="flex-1 gap-sm">
      <Typography variant="h3" className="w-full text-[18px]">
        {label}
      </Typography>
      {/* TODO: 선택기(년도 휠 / 달력) 연결 */}
      <Pressable className="h-[42px] justify-center rounded-md bg-background px-md active:opacity-80">
        <Typography variant="caption" className="text-text-placeholder">
          {placeholder}
        </Typography>
      </Pressable>
    </View>
  );
}

/**
 * # ProfileDetailStep
 * ---
 * - 간단설명: 프로필 입력 2단계 — 이름·생년월일·연애 스타일·직업을 입력한다
 * - 제약사항 및 특이사항:
 *   - 내 정보 / 상대방 정보 두 플로우가 같은 폼을 쓰므로 문구만 주입받는다
 *   - 퍼블리싱 단계라 입력값은 화면 로컬 상태로만 유지한다
 * ---
 * @param guideMessage 말풍선 안내 문구
 * @param ctaLabel 하단 버튼 라벨
 * @param onSubmit 하단 버튼 콜백
 * ---
 * @example
 * <ProfileDetailStep guideMessage="상대방 정보를 더 알려주세요" ctaLabel="상대방 정보 저장" onSubmit={save} />
 */
export function ProfileDetailStep({
  guideMessage,
  ctaLabel,
  onSubmit,
}: IProfileDetailStepProps) {
  const [name, setName] = useState('');
  const [datingStyle, setDatingStyle] = useState<string>();
  const [job, setJob] = useState<string>();

  return (
    <FormScaffold
      currentStep={2}
      guideMessage={guideMessage}
      ctaLabel={ctaLabel}
      onSubmit={onSubmit}
    >
      <View className="w-full gap-sm">
        <Typography variant="caption">이름</Typography>
        <Input
          label="이름"
          placeholder="이름을 입력해 주세요"
          value={name}
          onChangeText={setName}
          currentLength={name.length}
          maxCharLength={NAME_MAX_LENGTH}
        />
      </View>

      <View className="w-full gap-sm">
        <Typography variant="caption">생년월일</Typography>
        <View className="w-full flex-row gap-sm">
          <PickerField label="년도" placeholder="년도 선택" />
          <PickerField label="날짜" placeholder="날짜 선택" />
        </View>
      </View>

      <ChoiceGrid
        label="연애 스타일"
        options={DATING_STYLE_OPTIONS}
        value={datingStyle}
        onChange={setDatingStyle}
        columns={3}
      />

      <ChoiceGrid
        label="직업"
        options={JOB_OPTIONS}
        value={job}
        onChange={setJob}
      />
    </FormScaffold>
  );
}
