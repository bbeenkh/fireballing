import React from 'react';
import { View } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import { withLayout } from '@/shared/ui/ScreenLayout';
import { AppHeader } from '@/shared/ui/AppHeader';
import { ProfileDetailStep } from '@/widgets/profile-form';
import type { PartnerStackParamList } from '@/shared/types';

/**
 * # PartnerAddStep2Screen
 * ---
 * - 간단설명: 상대방 정보 추가 2단계 — 이름·생년월일·연애 스타일·직업을 입력한다
 * - 제약사항 및 특이사항:
 *   - 폼 본문은 `widgets/profile-form`을 그대로 쓰고 문구와 이동만 주입한다
 *   - 퍼블리싱 단계라 입력값 저장은 하지 않고 저장 후 목록으로 돌아간다
 */
function PartnerAddStep2ScreenBase() {
  const navigation = useNavigation<NavigationProp<PartnerStackParamList>>();

  return (
    <View className="flex-1 bg-surface">
      <AppHeader onBack={() => navigation.goBack()} />
      <ProfileDetailStep
        guideMessage="상대방 정보를 더 알려주세요"
        ctaLabel="상대방 정보 저장"
        // TODO: 저장소 연동 시 입력값 저장 후 이동하도록 변경
        onSubmit={() => navigation.navigate('PartnerList')}
      />
    </View>
  );
}

export const PartnerAddStep2Screen = withLayout(PartnerAddStep2ScreenBase);
