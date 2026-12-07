import React from 'react';
import { View, ScrollView } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import { Typography } from '@somefit/core-ui';
import { withLayout } from '@/shared/ui/ScreenLayout';
import { AppHeader } from '@/shared/ui/AppHeader';
import type { HomeStackParamList } from '@/shared/types';

/** 리포트 한 섹션 */
interface IResultSection {
  /** 섹션 제목 */
  title: string;
  /** 섹션 본문 문단들 */
  paragraphs: string[];
}

/** 퍼블리싱용 예시 리포트 (스토리보드 05-chat-result-text 기준) */
const SAMPLE_SECTIONS: IResultSection[] = [
  {
    title: '대화 요약',
    paragraphs: [
      '서연이 좋아하는 조용한 카페를 기억하고 장소를 고른 점이 긍정적인 반응으로 이어졌어요. “다음에도 같이 오자”는 말로 다음 만남에 대한 기대도 표현했어요.',
    ],
  },
  {
    title: '잘한 점',
    paragraphs: [
      '• 상대의 취향을 기억해 관심을 구체적으로 전했어요.',
      '• 짧고 편안한 답변으로 대화의 흐름을 이어갔어요.',
    ],
  },
  {
    title: '다음 대화 제안',
    paragraphs: [
      '“나도 좋아. 다음에는 네가 가보고 싶었던 곳으로 가볼까?”처럼 상대의 의견을 묻는 질문을 더해보세요.',
    ],
  },
  {
    title: '한 줄 피드백',
    paragraphs: [
      '기억해 준 취향에 다음 만남을 묻는 질문을 더하면, 서로를 알아가는 대화를 이어갈 수 있어요.',
    ],
  },
];

/**
 * ChatResultScreen Props
 */
interface IChatResultScreenProps {
  /** 대화 상대 이름 */
  partnerName?: string;
  /** 대화 맥락 (관계 단계 · 장소) */
  context?: string;
  /** 리포트 섹션 목록 */
  sections?: IResultSection[];
}

/**
 * # ChatResultScreen
 * ---
 * - 간단설명: 대화가 끝난 뒤 AI가 생성한 궁합 리포트를 보여주는 화면
 * - 제약사항 및 특이사항:
 *   - 퍼블리싱 단계라 리포트는 예시 텍스트이며 실제 생성 결과는 연동 시 주입한다
 *   - 결과 이미지 저장·공유 기능은 별도 티켓
 * ---
 * @param partnerName 대화 상대 이름
 * @param context 대화 맥락
 * @param sections 리포트 섹션 목록
 * ---
 * @example
 * <ChatResultScreen partnerName="서연" context="썸 2주차 · 카페" />
 */
function ChatResultScreenBase({
  partnerName = '서연',
  context = '썸 2주차 · 카페',
  sections = SAMPLE_SECTIONS,
}: IChatResultScreenProps) {
  const navigation = useNavigation<NavigationProp<HomeStackParamList>>();

  return (
    <View className="flex-1 bg-surface">
      <AppHeader
        variant="conversation"
        title="채팅 결과"
        subtitle={`${partnerName} · ${context}`}
        onBack={() => navigation.goBack()}
        onMore={() => undefined}
      />

      <ScrollView contentContainerClassName="gap-md px-gutter pb-lg pt-lg">
        <Typography variant="caption" className="w-full font-normal">
          AI 생성 결과 · 예시
        </Typography>
        <Typography variant="h3" className="w-full text-[18px]">
          {`${partnerName}과의 대화를 돌아봤어요`}
        </Typography>

        {sections.map(section => (
          <View key={section.title} className="w-full gap-sm">
            <Typography variant="detail" className="w-full">
              {section.title}
            </Typography>
            {section.paragraphs.map(paragraph => (
              <Typography
                key={paragraph}
                variant="body-sm"
                className="w-full font-normal"
              >
                {paragraph}
              </Typography>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

export const ChatResultScreen = withLayout(ChatResultScreenBase);
