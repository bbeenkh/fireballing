import type { NavigatorScreenParams } from '@react-navigation/native';

/**
 * 홈 탭 스택 파라미터
 * - Home = 홈 (내 정보 요약 · 최근 결과)
 * - ChatContext = 대화 상황 설정
 * - ChatRoom = 대화 화면
 * - ChatResult = 대화 결과 리포트
 */
export type HomeStackParamList = {
  Home: undefined;
  ChatContext: undefined;
  ChatRoom: undefined;
  ChatResult: undefined;
};

/**
 * 내 정보 탭 스택 파라미터
 * - MyInfoStep1 = 1단계 (성별 · MBTI)
 * - MyInfoStep2 = 2단계 (이름 · 생년월일 · 연애 스타일 · 직업)
 */
export type MyInfoStackParamList = {
  MyInfoStep1: undefined;
  MyInfoStep2: undefined;
};

/**
 * 상대방 정보 탭 스택 파라미터
 * - PartnerList = 상대방 목록
 * - PartnerAddStep1 = 추가 1단계 (성별 · MBTI)
 * - PartnerAddStep2 = 추가 2단계 (이름 · 생년월일 · 연애 스타일 · 직업)
 */
export type PartnerStackParamList = {
  PartnerList: undefined;
  PartnerAddStep1: undefined;
  PartnerAddStep2: undefined;
};

/**
 * 설정 탭 스택 파라미터
 * - Settings = 설정 (테마 · 데이터 초기화 · 앱 정보)
 */
export type SettingsStackParamList = {
  Settings: undefined;
};

/**
 * 앱 하단 탭 네비게이터 파라미터
 */
export type AppTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  MyInfoTab: NavigatorScreenParams<MyInfoStackParamList>;
  PartnerTab: NavigatorScreenParams<PartnerStackParamList>;
  SettingsTab: NavigatorScreenParams<SettingsStackParamList>;
};
