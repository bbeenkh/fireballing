/**
 * 성별 선택지
 */
export const GENDER_OPTIONS = ['여성', '남성'] as const;

/**
 * MBTI 16유형 — 스토리보드 그리드 순서(4열 × 4행)를 그대로 따른다
 */
export const MBTI_TYPES = [
  'ISTJ',
  'ISFJ',
  'INFJ',
  'INTJ',
  'ISTP',
  'ISFP',
  'INFP',
  'INTP',
  'ESTP',
  'ESFP',
  'ENFP',
  'ENTP',
  'ESTJ',
  'ESFJ',
  'ENFJ',
  'ENTJ',
] as const;

/**
 * 연애 스타일 선택지 (자가진단)
 */
export const DATING_STYLE_OPTIONS = ['리드형', '맞춤형', '반반'] as const;

/**
 * 직업군 선택지
 */
export const JOB_OPTIONS = [
  '학생',
  '직장인',
  '무직',
  '전문직',
  '프리랜서',
] as const;
