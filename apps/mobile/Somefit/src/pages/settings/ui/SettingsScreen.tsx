import React, { useState } from 'react';
import { View, Pressable, ScrollView } from 'react-native';
import {
  Typography,
  Popup,
  IconChevronRight,
  colorTokens,
} from '@somefit/core-ui';
import { withLayout } from '@/shared/ui/ScreenLayout';
import { AppHeader } from '@/shared/ui/AppHeader';

/**
 * 테마 설정 값
 * - WHITE = 밝은 화면으로 사용
 * - DARK = 어두운 화면으로 사용
 * - SYSTEM = 기기 설정에 따라 적용
 */
export enum THEME_MODE {
  /** 밝은 화면으로 사용 */
  WHITE = 'white',
  /** 어두운 화면으로 사용 */
  DARK = 'dark',
  /** 기기 설정에 따라 적용 */
  SYSTEM = 'system',
}

/** 테마 선택 목록에 표시할 항목 */
const THEME_OPTIONS: ReadonlyArray<{
  value: THEME_MODE;
  label: string;
  description: string;
}> = [
  {
    value: THEME_MODE.WHITE,
    label: '화이트',
    description: '밝은 화면으로 사용',
  },
  {
    value: THEME_MODE.DARK,
    label: '다크',
    description: '어두운 화면으로 사용',
  },
  {
    value: THEME_MODE.SYSTEM,
    label: '시스템',
    description: '기기 설정에 따라 적용',
  },
];

/**
 * # SectionLabel
 * ---
 * - 간단설명: 설정 화면의 섹션 제목 (테마 설정 / 데이터 / 앱 정보)
 * ---
 * @param children 섹션 제목 문구
 */
function SectionLabel({ children }: { children: string }) {
  return (
    <Typography variant="caption" className="w-full text-text-sub">
      {children}
    </Typography>
  );
}

/**
 * # FootNote
 * ---
 * - 간단설명: 섹션 하단의 보조 설명 문구
 * ---
 * @param children 설명 문구
 */
function FootNote({ children }: { children: string }) {
  return (
    <Typography variant="caption" className="w-full text-text-sub">
      {children}
    </Typography>
  );
}

/**
 * # SettingsScreen
 * ---
 * - 간단설명: 테마 선택, 데이터 초기화, 앱 정보를 다루는 설정 화면
 * - 제약사항 및 특이사항:
 *   - 퍼블리싱 단계라 테마 선택은 화면 로컬 상태로만 유지되며 실제 테마 전환은 적용하지 않는다
 *   - 데이터 초기화도 경고 노출까지만 하고 실제 삭제는 저장소 연동 시 붙인다
 */
function SettingsScreenBase() {
  const [theme, setTheme] = useState<THEME_MODE>(THEME_MODE.WHITE);
  const [resetWarningVisible, setResetWarningVisible] = useState(false);

  return (
    <View className="flex-1 bg-surface">
      <AppHeader />

      <ScrollView contentContainerClassName="gap-gutter p-gutter">
        <Typography variant="h3" className="w-full">
          설정
        </Typography>

        {/* 테마 설정 */}
        <View className="w-full gap-sm">
          <SectionLabel>테마 설정</SectionLabel>
          <View className="w-full overflow-hidden rounded-lg border border-outline-soft bg-surface">
            {THEME_OPTIONS.map(option => {
              const selected = theme === option.value;

              return (
                <Pressable
                  key={option.value}
                  accessibilityRole="radio"
                  accessibilityLabel={`${option.label} 테마`}
                  accessibilityState={{ selected }}
                  onPress={() => setTheme(option.value)}
                  className={`h-[60px] w-full flex-row items-center gap-3 px-md py-[10px] ${
                    selected ? 'bg-surface-dim' : 'bg-surface'
                  }`}
                >
                  <View className="flex-1">
                    <Typography variant="detail" className="w-full">
                      {option.label}
                    </Typography>
                    <Typography
                      variant="caption"
                      className="w-full text-text-sub"
                    >
                      {option.description}
                    </Typography>
                  </View>
                  <View
                    className={`size-5 items-center justify-center rounded-pill border-[1.5px] ${
                      selected ? 'border-primary' : 'border-text-sub'
                    }`}
                  >
                    {selected ? (
                      <View className="size-2.5 rounded-pill bg-primary" />
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
          <FootNote>선택한 테마가 설정 화면에 적용돼요.</FootNote>
        </View>

        {/* 데이터 */}
        <View className="w-full gap-sm">
          <SectionLabel>데이터</SectionLabel>
          <Pressable
            accessibilityRole="button"
            onPress={() => setResetWarningVisible(true)}
            className="w-full flex-row items-center gap-3 rounded-lg border border-outline-soft bg-surface px-md py-3 active:opacity-80"
          >
            <View className="flex-1">
              <Typography variant="detail" className="w-full text-danger">
                데이터 초기화
              </Typography>
              <Typography variant="caption" className="w-full text-text-sub">
                내 정보·상대방 정보·채팅 기록 삭제
              </Typography>
            </View>
            <IconChevronRight size={20} color={colorTokens.textSub} />
          </Pressable>
          <FootNote>저장된 샘플 데이터가 있어요.</FootNote>
        </View>

        {/* 앱 정보 */}
        <View className="w-full gap-sm">
          <SectionLabel>앱 정보</SectionLabel>
          <View className="h-[52px] w-full flex-row items-center gap-3 rounded-lg border border-outline-soft bg-surface px-md">
            <Typography variant="detail" className="flex-1">
              버전 정보
            </Typography>
            <Typography variant="caption" className="text-text-sub">
              연동 예정
            </Typography>
          </View>
          <FootNote>실제 앱 버전은 앱 연동 시 표시됩니다.</FootNote>
        </View>
      </ScrollView>

      <Popup
        visible={resetWarningVisible}
        align="left"
        tone="danger"
        className="w-[342px]"
        title="데이터를 초기화할까요?"
        message="내 정보, 상대방 정보, 채팅 기록과 결과가 모두 삭제됩니다."
        cancelLabel="취소"
        confirmLabel="확인"
        onClose={() => setResetWarningVisible(false)}
        onCancel={() => setResetWarningVisible(false)}
        // TODO: 저장소 연동 시 실제 초기화 처리 연결
        onConfirm={() => setResetWarningVisible(false)}
      >
        <Typography variant="caption" className="w-full text-danger">
          삭제한 데이터는 복구할 수 없어요.
        </Typography>
      </Popup>
    </View>
  );
}

export const SettingsScreen = withLayout(SettingsScreenBase);
