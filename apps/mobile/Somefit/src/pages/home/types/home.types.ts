/**
 * 홈에 요약 표시할 내 정보
 */
export interface IMyProfileSummary {
  /** MBTI 16유형 */
  mbti: string;
  /** 성별 */
  gender: string;
  /** 나이 표기 (예: '25세') */
  age: string;
  /** 내 MBTI와 잘 맞는 유형 목록 */
  matchedTypes: string[];
}

/**
 * 홈에 요약 표시할 최근 대화 결과
 */
export interface IRecentResultSummary {
  /** 상대방 이름 */
  partnerName: string;
  /** 상대방 MBTI */
  partnerMbti: string;
  /** 대화 상황 (예: '썸 2주차 · 카페') */
  context: string;
  /** 궁합 점수 (0~100) */
  score: number;
}
