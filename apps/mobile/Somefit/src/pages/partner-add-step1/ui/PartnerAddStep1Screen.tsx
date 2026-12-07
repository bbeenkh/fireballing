import React from 'react';
import { View } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import { withLayout } from '@/shared/ui/ScreenLayout';
import { AppHeader } from '@/shared/ui/AppHeader';
import { ProfileBasicStep } from '@/widgets/profile-form';
import type { PartnerStackParamList } from '@/shared/types';

/**
 * # PartnerAddStep1Screen
 * ---
 * - 간단설명: 상대방 정보 추가 1단계 — 성별과 MBTI를 고른다
 * - 제약사항 및 특이사항:
 *   - 폼 본문은 `widgets/profile-form`을 그대로 쓰고 문구와 이동만 주입한다
 *   - 퍼블리싱 단계라 입력값 저장은 하지 않고 다음 단계로 이동한다
 */
function PartnerAddStep1ScreenBase() {
  const navigation = useNavigation<NavigationProp<PartnerStackParamList>>();

  return (
    <View className="flex-1 bg-surface">
      <AppHeader onBack={() => navigation.goBack()} />
      <ProfileBasicStep
        guideMessage="상대방을 알려주세요"
        ctaLabel="다음"
        // TODO: 저장소 연동 시 입력값 저장 후 이동하도록 변경
        onSubmit={() => navigation.navigate('PartnerAddStep2')}
      />
    </View>
  );
}

export const PartnerAddStep1Screen = withLayout(PartnerAddStep1ScreenBase);
