import React from 'react';
import { View } from 'react-native';
import { Typography } from '@somefit/core-ui';

/**
 * 대화 메시지 한 건
 */
export interface IChatMessageItem {
  /** 식별자 */
  id: string;
  /** 메시지 본문 */
  text: string;
  /** 표시용 시각 (예: '오후 3:18') */
  time: string;
  /** 내가 보낸 메시지인지 여부 */
  mine: boolean;
}

/**
 * # ChatBubble
 * ---
 * - 간단설명: 대화 메시지 한 줄 (말풍선 + 시각)
 * - 제약사항 및 특이사항:
 *   - 내 메시지는 우측 정렬 + 연보라 배경, 상대 메시지는 좌측 정렬 + 연분홍 배경이다
 *   - 말풍선 최대 너비는 디자인 스펙대로 266px로 묶는다
 * ---
 * @param message 표시할 메시지
 * ---
 * @example
 * <ChatBubble message={{ id: '1', text: '안녕', time: '오후 3:18', mine: false }} />
 */
export function ChatBubble({ message }: { message: IChatMessageItem }) {
  const timeLabel = (
    <Typography variant="caption" className="font-normal">
      {message.time}
    </Typography>
  );

  return (
    <View
      className={`w-full flex-row items-start ${
        message.mine ? 'justify-end' : 'justify-start'
      }`}
    >
      <View className="flex-row items-end gap-1.5">
        {message.mine ? timeLabel : null}
        <View
          className={`max-w-[266px] rounded-lg px-3.5 py-[10px] ${
            message.mine ? 'bg-surface-dim' : 'bg-background'
          }`}
        >
          <Typography variant="caption" className="font-normal">
            {message.text}
          </Typography>
        </View>
        {message.mine ? null : timeLabel}
      </View>
    </View>
  );
}
