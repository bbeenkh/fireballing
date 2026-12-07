import React from 'react';
import { View } from 'react-native';
import { Typography } from '@somefit/core-ui';
import { MascotBot } from '@/shared/ui/MascotBot';

/**
 * # GuideBubble
 * ---
 * - 간단설명: 마스코트 캐릭터와 안내 말풍선을 가로로 배치한 안내 블록
 * - 제약사항 및 특이사항:
 *   - 말풍선 꼬리는 좌측 중앙에 작은 사각형을 회전시켜 표현한다
 * ---
 * @param message 말풍선에 표시할 안내 문구
 * @param description 안내 문구 아래 보조 설명 (선택)
 * ---
 * @example
 * <GuideBubble message="상대방을 알려주세요" />
 */
export function GuideBubble({
  message,
  description,
}: {
  message: string;
  description?: string;
}) {
  return (
    <View className="w-full flex-row items-center gap-[14px]">
      <MascotBot size={56} />
      <View className="flex-1 justify-center rounded-lg bg-[#f5eaf9] px-3 py-[10px]">
        <View className="absolute left-[-4px] top-[14.5px] size-2 rotate-45 bg-[#f5eaf9]" />
        <Typography variant="detail" className="w-full font-normal">
          {message}
        </Typography>
        {description ? (
          <Typography variant="caption" className="w-full font-normal">
            {description}
          </Typography>
        ) : null}
      </View>
    </View>
  );
}
