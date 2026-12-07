import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import { Typography, Button } from '@somefit/core-ui';
import { withLayout } from '@/shared/ui/ScreenLayout';
import { AppHeader } from '@/shared/ui/AppHeader';
import { StepProgress } from '@/shared/ui/StepProgress';
import { GuideBubble } from '@/shared/ui/GuideBubble';
import { ChoiceGrid } from '@/shared/ui/ChoiceGrid';
import type { HomeStackParamList } from '@/shared/types';

/** 관계 단계 선택지 */
const RELATIONSHIP_OPTIONS = [
  '첫 소개팅',
  '썸 2주차',
  '연애 3개월',
  '권태기',
] as const;

/** 대화 장소 선택지 */
const PLACE_OPTIONS = ['카페', '식당', '메신저', '없음'] as const;

/**
 * # ChatContextScreen
 * ---
 * - 간단설명: 대화를 시작하기 전 관계 단계와 장소를 고르는 화면
 * - 제약사항 및 특이사항:
 *   - 진행 표시는 전체 3단계 중 마지막(3/3)으로 고정이다
 *   - 퍼블리싱 단계라 선택값은 화면 로컬 상태로만 유지하고 대화 생성에 넘기지 않는다
 */
function ChatContextScreenBase() {
  const navigation = useNavigation<NavigationProp<HomeStackParamList>>();
  const [relationship, setRelationship] = useState<string>();
  const [place, setPlace] = useState<string>();

  return (
    <View className="flex-1 bg-surface">
      <AppHeader title="대화 설정" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerClassName="gap-lg px-gutter pb-lg pt-gutter">
        <StepProgress currentStep={3} totalSteps={3} />
        <GuideBubble
          message="어떤 상황에서 대화할까요?"
          description="관계와 장소를 고르면 지금에 맞는 대화가 시작돼요."
        />
        <ChoiceGrid
          label="관계 단계"
          options={RELATIONSHIP_OPTIONS}
          value={relationship}
          onChange={setRelationship}
          size="md"
        />
        <ChoiceGrid
          label="장소"
          options={PLACE_OPTIONS}
          value={place}
          onChange={setPlace}
          size="md"
        />
      </ScrollView>

      <View className="w-full bg-surface px-gutter pb-lg pt-3">
        <Button
          variant="primary"
          size="lg"
          className="w-full items-center justify-center"
          // TODO: 선택한 상황을 대화 생성 요청에 전달
          onPress={() => navigation.navigate('ChatRoom')}
        >
          <Typography variant="body" className="text-on-primary">
            대화 시작하기
          </Typography>
        </Button>
      </View>
    </View>
  );
}

export const ChatContextScreen = withLayout(ChatContextScreenBase);
