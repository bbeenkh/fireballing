import React from 'react';
import { View, Pressable, ScrollView } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import {
  Typography,
  Button,
  Chip,
  Checkbox,
  IconChevronDown,
  colorTokens,
} from '@somefit/core-ui';
import { withLayout } from '@/shared/ui/ScreenLayout';
import { AppHeader } from '@/shared/ui/AppHeader';
import type { AppTabParamList, HomeStackParamList } from '@/shared/types';
import type {
  IMyProfileSummary,
  IRecentResultSummary,
} from '../types/home.types';

/**
 * HomeScreen Props
 */
interface IHomeScreenProps {
  /** 등록된 내 정보. 없으면 등록 안내 카드를 보여준다 */
  profile?: IMyProfileSummary;
  /** 최근 대화 결과. 없으면 결과 카드를 숨긴다 */
  recentResult?: IRecentResultSummary;
}

/**
 * # HomeScreen
 * ---
 * - 간단설명: 내 정보 요약과 최근 대화 결과를 보여주는 홈 화면
 * - 제약사항 및 특이사항:
 *   - 퍼블리싱 단계라 표시 데이터는 props로 주입하며 기본값은 미등록 상태다
 *   - 스토리보드의 CardHeader Tag는 내용이 비어 있는 인스턴스라 구현에서 제외했다
 *   - '연애 스타일 정보 등록하기', '프로필 전체보기'는 2차 기능이라 동선만 두고 비워 뒀다
 * ---
 * @param profile 등록된 내 정보
 * @param recentResult 최근 대화 결과
 * ---
 * @example
 * <HomeScreen profile={{ mbti: 'INFJ', gender: '여성', age: '25세', matchedTypes: ['ENFP'] }} />
 */
function HomeScreenBase({ profile, recentResult }: IHomeScreenProps) {
  const tabNavigation = useNavigation<NavigationProp<AppTabParamList>>();
  const stackNavigation = useNavigation<NavigationProp<HomeStackParamList>>();

  const goToMyInfo = () =>
    tabNavigation.navigate({
      name: 'MyInfoTab',
      params: { screen: 'MyInfoStep1' },
    });

  return (
    <View className="flex-1 bg-surface">
      <AppHeader onMore={() => undefined} />

      <ScrollView contentContainerClassName="gap-md p-gutter">
        {profile ? (
          <View className="w-full gap-md rounded-xl border border-outline bg-surface p-gutter">
            <View className="w-full flex-row items-center justify-between">
              <Typography variant="caption" className="text-text-secondary">
                내 정보
              </Typography>
              <Pressable onPress={goToMyInfo} hitSlop={8}>
                <Typography variant="detail" className="text-text-secondary">
                  수정
                </Typography>
              </Pressable>
            </View>

            <View className="w-full flex-row items-center gap-sm pt-3">
              {[profile.mbti, profile.gender, profile.age].map(item => (
                <Chip
                  key={item}
                  variant="subtle"
                  className="rounded-full bg-background px-3 py-1.5"
                >
                  {item}
                </Chip>
              ))}
            </View>

            <View className="w-full py-md">
              <View className="h-px w-full bg-outline" />
            </View>

            <View className="w-full gap-sm">
              <Typography
                variant="caption"
                className="w-full text-text-secondary"
              >
                {`${profile.mbti}와 잘 맞는 유형`}
              </Typography>
              <View className="w-full flex-row items-center gap-sm">
                {profile.matchedTypes.map(type => (
                  <Chip
                    key={type}
                    variant="compliance"
                    className="border-primary bg-surface"
                  >
                    {`${type} ›`}
                  </Chip>
                ))}
              </View>
            </View>
          </View>
        ) : (
          <View className="w-full gap-gutter rounded-xl border border-primary bg-surface-dim p-gutter">
            <Typography variant="caption" className="text-text-secondary">
              내 정보
            </Typography>
            <View className="w-full gap-sm">
              <Typography variant="caption" className="w-full">
                아직 등록된 정보가 없어요
              </Typography>
              <Typography
                variant="caption"
                className="w-full text-text-secondary"
              >
                기본 정보를 등록해야 채팅이 가능해요.
              </Typography>
            </View>
            <Button
              variant="primary"
              size="lg"
              className="w-full items-center justify-center"
              onPress={goToMyInfo}
            >
              <Typography variant="body" className="text-on-primary">
                내 정보 등록하기
              </Typography>
            </Button>
          </View>
        )}

        {recentResult ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => stackNavigation.navigate('ChatResult')}
            className="w-full flex-row items-center justify-between rounded-xl border border-outline bg-surface p-gutter active:opacity-80"
          >
            <View className="flex-1">
              <Typography variant="caption" className="text-text-secondary">
                최근 결과
              </Typography>
              <Typography variant="detail" className="mt-1.5">
                {`${recentResult.partnerMbti} · ${recentResult.partnerName}`}
              </Typography>
              <Typography
                variant="caption"
                className="mt-1 text-text-secondary"
              >
                {recentResult.context}
              </Typography>
            </View>
            <View className="flex-row items-center gap-xs">
              <Typography variant="h2" className="text-text-secondary">
                {`${recentResult.score}%`}
              </Typography>
              <Typography variant="body" className="text-text-secondary">
                ›
              </Typography>
            </View>
          </Pressable>
        ) : null}

        {profile ? (
          <>
            {/* TODO: 연애 스타일(2차 기능) 등록 화면 연결 */}
            <View className="h-12 w-full flex-row items-center gap-3">
              <Checkbox id="dating-style" />
              <Typography variant="body" className="flex-1">
                연애 스타일 정보 등록하기
              </Typography>
              <Typography
                variant="caption"
                className="text-text-secondary underline"
              >
                보기
              </Typography>
            </View>

            {/* TODO: 프로필 전체보기 펼침 동작 연결 */}
            <View className="w-full flex-row items-center justify-center gap-xs">
              <Typography variant="detail">프로필 전체보기</Typography>
              <IconChevronDown size={20} color={colorTokens.textPrimary} />
            </View>
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

export const HomeScreen = withLayout(HomeScreenBase);
