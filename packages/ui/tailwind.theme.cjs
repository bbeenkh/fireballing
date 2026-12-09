/**
 * 썸핏 디자인 토큰 (Tailwind theme)
 * ---
 * - 간단설명: 색상·타이포·라운딩·스페이싱 토큰의 단일 정의 지점
 * - 제약사항 및 특이사항:
 *   - 이 파일은 `nativewind/preset`을 require 하지 않는다. preset은 소비하는 쪽에서
 *     자기 위치 기준으로 require 해야 한다 (워크스페이스마다 해석되는 nativewind가 다르다)
 *   - `lib/theme.css`, `lib/tokens.ts`, `lib/utils/twMerge.ts`와 값을 맞출 것
 */
/** @type {Pick<import('tailwindcss').Config, 'theme'>} */
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#8b5fa0',
        'primary-light': '#f6ebfa',
        'on-primary': '#ffffff',
        background: '#fff8fc',
        surface: '#ffffff',
        'surface-dim': '#f6ebfa',
        'on-surface': '#5b2e8a',
        'on-surface-variant': '#c97a9e',
        outline: '#f5d8e1',
        'outline-variant': '#c97a9e',
        /* 스토리보드 기준 카드 보더 */
        'outline-soft': '#e8ddf0',
        'text-primary': '#5b2e8a',
        'text-secondary': '#8b5fa0',
        'text-tertiary': '#c97a9e',
        'text-muted': '#c97a9e',
        'text-placeholder': '#c97a9e',
        /* 스토리보드(썸봇 AI연애시뮬레이션) 기준 보조 텍스트 */
        'text-sub': '#765a8c',
        'text-disabled': '#f5d8e1',
        error: '#ff1744',
        /* 파괴적 동작 텍스트 (데이터 초기화 등) */
        danger: '#ac2e4b',
        /* 파괴적 동작 버튼 배경 */
        'danger-strong': '#b52e48',
        'on-error': '#ffffff',
        info: '#2979ff',

        /* Brand (외부 서비스 고정색) */
        kakao: '#fee500',
        apple: '#1b1b1b',

        /* 스켈레톤 로딩 블록 */
        skeleton: '#e5daef',
        'skeleton-soft': '#eee7f4',

        /* 유형 뱃지 */
        'badge-galaxy': '#517be1',
        'badge-solar': '#ff7d37',
        'badge-luna': '#f3ca65',
      },
      fontFamily: {
        heading: ['Pretendard', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Pretendard', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        h1: ['48px', { lineHeight: '110%', fontWeight: '700' }],
        h2: ['32px', { lineHeight: '120%', fontWeight: '700' }],
        h3: ['20px', { lineHeight: '130%', fontWeight: '600' }],
        subtitle: ['16px', { lineHeight: '140%', fontWeight: '700', letterSpacing: '-0.01em' }],
        body: ['16px', { lineHeight: '140%', fontWeight: '500', letterSpacing: '-0.01em' }],
        'body-sm': ['14px', { lineHeight: '140%', fontWeight: '500', letterSpacing: '-0.01em' }],
        detail: ['14px', { lineHeight: '140%', fontWeight: '600', letterSpacing: '-0.01em' }],
        caption: ['12px', { lineHeight: '100%', fontWeight: '400', letterSpacing: '-0.01em' }],
        'label-md': ['14px', { lineHeight: '140%', fontWeight: '600', letterSpacing: '-0.01em' }],
        'label-sm': ['12px', { lineHeight: '120%', fontWeight: '500', letterSpacing: '-0.01em' }],
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '8px',
        /** `rounded-default` 용 — DEFAULT 키는 `rounded`로만 나오므로 별칭이 필요하다 */
        default: '8px',
        pill: '10px',
        md: '12px',
        lg: '16px',
        xl: '20px',
      },
      spacing: {
        xs: '4px',
        '1.5': '6px',
        sm: '8px',
        '2.5': '10px',
        '3': '12px',
        '3.5': '14px',
        md: '16px',
        gutter: '20px',
        lg: '24px',
        '7': '28px',
        xl: '32px',
        '2xl': '48px',
      },
    },
  },
};
