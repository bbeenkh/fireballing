import React from 'react';
import { View, ScrollView } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import { Typography, Button, CardUI } from '@somefit/core-ui';
import { withLayout } from '@/shared/ui/ScreenLayout';
import { AppHeader } from '@/shared/ui/AppHeader';
import type { PartnerStackParamList } from '@/shared/types';
import type { IPartnerSummary } from '../types/partner.types';

/**
 * PartnerListScreen Props
 */
interface IPartnerListScreenProps {
  /** 표시할 상대방 목록. 저장소 연동 전까지 주입 가능하도록 열어둔다 */
  partners?: IPartnerSummary[];
}

/**
 * # PartnerListScreen
 * ---
 * - 간단설명: 등록된 상대방 목록 화면. 비어 있으면 등록 안내 카드를 보여준다
 * - 제약사항 및 특이사항:
 *   - 퍼블리싱 단계라 목록 데이터는 props로 주입하며 기본값은 빈 배열이다
 *   - 목록 항목 상세/수정/삭제는 별도 티켓
 * ---
 * @param partners 표시할 상대방 목록
 * ---
 * @example
 * <PartnerListScreen partners={[{ id: '1', name: '서연', mbti: 'ENFP' }]} />
 */
function PartnerListScreenBase({ partners = [] }: IPartnerListScreenProps) {
  const navigation = useNavigation<NavigationProp<PartnerStackParamList>>();
  const isEmpty = partners.length === 0;

  return (
    <View className="flex-1 bg-surface">
      <AppHeader onMore={() => undefined} />

      <ScrollView contentContainerClassName="gap-gutter px-gutter py-lg">
        <View className="w-full gap-sm">
          <Typography variant="h3" className="w-full">
            상대방 정보
          </Typography>
          <Typography variant="caption" className="w-full text-text-secondary">
            {`등록된 상대방 ${partners.length}명`}
          </Typography>
        </View>

        {isEmpty ? (
          <View className="w-full gap-gutter rounded-xl border border-primary bg-surface-dim p-gutter">
            <Typography variant="caption" className="text-text-secondary">
              상대방 정보
            </Typography>
            <View className="w-full gap-sm">
              <Typography variant="caption" className="w-full">
                아직 등록된 정보가 없어요
              </Typography>
              <Typography
                variant="caption"
                className="w-full text-text-secondary"
              >
                기본 정보를 1개 이상 등록해야 채팅이 가능해요.
              </Typography>
            </View>
            <Button
              variant="primary"
              size="lg"
              className="w-full items-center justify-center"
              onPress={() => navigation.navigate('PartnerAddStep1')}
            >
              <Typography variant="body" className="text-on-primary">
                상대방 정보 등록하기
              </Typography>
            </Button>
          </View>
        ) : (
          <>
            <View className="w-full gap-3">
              {partners.map(partner => (
                <CardUI key={partner.id} className="w-full gap-3 p-gutter">
                  <Typography variant="h3" className="w-full text-[18px]">
                    {partner.name}
                  </Typography>
                  <Typography variant="detail" className="w-full">
                    {partner.mbti}
                  </Typography>
                </CardUI>
              ))}
            </View>
            <Button
              variant="primary"
              size="lg"
              className="w-full items-center justify-center"
              onPress={() => navigation.navigate('PartnerAddStep1')}
            >
              <Typography variant="body" className="text-on-primary">
                상대방 정보 추가
              </Typography>
            </Button>
          </>
        )}
      </ScrollView>
    </View>
  );
}

export const PartnerListScreen = withLayout(PartnerListScreenBase);
