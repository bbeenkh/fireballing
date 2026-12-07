import React, { useState } from 'react';
import { View, ScrollView, TextInput, Pressable } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import { Typography, Button, colorTokens } from '@somefit/core-ui';
import { withLayout } from '@/shared/ui/ScreenLayout';
import { AppHeader } from '@/shared/ui/AppHeader';
import { ChatBubble, type IChatMessageItem } from '@/widgets/chat';
import type { HomeStackParamList } from '@/shared/types';

/** 퍼블리싱용 예시 대화 (스토리보드 05-chat-dm 기준) */
const SAMPLE_MESSAGES: IChatMessageItem[] = [
  {
    id: '1',
    text: '오늘 카페 분위기 진짜 좋다 ☺️',
    time: '오후 3:18',
    mine: false,
  },
  {
    id: '2',
    text: '그러게. 서연이 좋아할 것 같아서 골랐어.',
    time: '오후 3:19',
    mine: true,
  },
  { id: '3', text: '내 취향 기억하고 있었어?', time: '오후 3:20', mine: false },
  {
    id: '4',
    text: '응, 조용한 곳 좋아한다고 했잖아.',
    time: '오후 3:21',
    mine: true,
  },
  {
    id: '5',
    text: '괜히 좀 설레네. 다음에도 같이 오자.',
    time: '오후 3:22',
    mine: false,
  },
];

/** 대화 진행 중 상태 안내 문구 */
const IN_PROGRESS_STATUS = '서로의 취향을 알아가는 중';

/** 대화 종료 상태 안내 문구 */
const COMPLETED_STATUS = '대화가 완료되었어요';

/**
 * ChatRoomScreen Props
 */
interface IChatRoomScreenProps {
  /** 대화 상대 이름 */
  partnerName?: string;
  /** 대화 맥락 (관계 단계 · 장소) */
  context?: string;
  /** 대화 상태 안내 문구. 주지 않으면 진행/종료 여부에 따라 기본 문구를 쓴다 */
  status?: string;
  /** 표시할 메시지 목록 */
  messages?: IChatMessageItem[];
  /** 대화 종료 여부. true면 입력창 대신 결과 확인 버튼을 보여준다 */
  completed?: boolean;
}

/**
 * # ChatRoomScreen
 * ---
 * - 간단설명: AI 캐릭터와 주고받는 대화 화면. 종료되면 하단이 결과 확인 버튼으로 바뀐다
 * - 제약사항 및 특이사항:
 *   - 퍼블리싱 단계라 메시지는 예시 데이터이며 전송은 실제로 동작하지 않는다
 *   - 실제 연동 시 `features/chat`의 useChatMutation을 붙인다
 * ---
 * @param partnerName 대화 상대 이름
 * @param context 대화 맥락
 * @param status 대화 상태 안내 문구 (미지정 시 completed 여부로 결정)
 * @param messages 표시할 메시지 목록
 * @param completed 대화 종료 여부
 * ---
 * @example
 * <ChatRoomScreen completed />
 */
function ChatRoomScreenBase({
  partnerName = '서연',
  context = '썸 2주차 · 카페',
  status,
  messages = SAMPLE_MESSAGES,
  completed = false,
}: IChatRoomScreenProps) {
  const statusLabel =
    status ?? (completed ? COMPLETED_STATUS : IN_PROGRESS_STATUS);
  const navigation = useNavigation<NavigationProp<HomeStackParamList>>();
  const [draft, setDraft] = useState('');

  return (
    <View className="flex-1 bg-surface">
      <AppHeader
        variant="conversation"
        title={partnerName}
        subtitle={context}
        onBack={() => navigation.goBack()}
        onMore={() => undefined}
      />

      <ScrollView contentContainerClassName="gap-3.5 px-gutter pb-lg pt-gutter">
        <View className="self-start rounded-lg bg-surface-dim px-3 py-1.5">
          <Typography variant="caption" className="font-normal">
            {statusLabel}
          </Typography>
        </View>

        {messages.map(message => (
          <ChatBubble key={message.id} message={message} />
        ))}
      </ScrollView>

      {completed ? (
        <View className="w-full bg-surface px-gutter pb-lg pt-3">
          <Button
            variant="primary"
            size="lg"
            className="w-full items-center justify-center"
            onPress={() => navigation.navigate('ChatResult')}
          >
            <Typography variant="body" className="text-on-primary">
              결과 확인하기
            </Typography>
          </Button>
        </View>
      ) : (
        <View className="w-full flex-row items-center gap-sm bg-surface px-gutter py-2.5">
          {/* TODO: 전송 동작은 채팅 API 연동 시 연결 */}
          <TextInput
            className="h-12 flex-1 rounded-md bg-background px-md text-caption text-text-primary"
            placeholder="메시지를 입력하세요"
            placeholderTextColor={colorTokens.textPlaceholder}
            value={draft}
            onChangeText={setDraft}
          />
          <Pressable className="h-12 w-14 items-center justify-center rounded-md bg-primary active:opacity-80">
            <Typography variant="caption" className="text-on-primary">
              전송
            </Typography>
          </Pressable>
        </View>
      )}
    </View>
  );
}

export const ChatRoomScreen = withLayout(ChatRoomScreenBase);
