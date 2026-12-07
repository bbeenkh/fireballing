import { extendTailwindMerge } from 'tailwind-merge';

/** tailwind.config.cjs 의 fontSize 키 */
const FONT_SIZES = [
  'h1',
  'h2',
  'h3',
  'subtitle',
  'body',
  'body-sm',
  'detail',
  'caption',
  'label-md',
  'label-sm',
] as const;

/** tailwind.config.cjs 의 colors 키 */
const COLORS = [
  'primary',
  'primary-light',
  'on-primary',
  'background',
  'surface',
  'surface-dim',
  'on-surface',
  'on-surface-variant',
  'outline',
  'outline-variant',
  'text-primary',
  'text-secondary',
  'text-tertiary',
  'text-muted',
  'text-placeholder',
  'text-disabled',
  'text-sub',
  'outline-soft',
  'danger',
  'danger-strong',
  'error',
  'on-error',
  'info',
  'kakao',
  'apple',
  'badge-galaxy',
  'badge-solar',
  'badge-luna',
] as const;

/**
 * # twMerge
 * ---
 * - 간단설명: 썸핏 디자인 토큰을 인식하도록 확장한 tailwind-merge
 * - 제약사항 및 특이사항:
 *   - 기본 tailwind-merge는 `text-label-sm`(폰트 크기)과 `text-text-tertiary`(색상)를
 *     같은 그룹으로 오판해 둘 중 하나를 버린다. 커스텀 토큰을 그룹에 등록해 이를 막는다
 *   - 토큰 추가/변경 시 `tailwind.config.cjs` 와 함께 이 파일의 목록도 갱신할 것
 *   - 컴포넌트는 `tailwind-merge`를 직접 import 하지 말고 이 모듈을 사용할 것
 * ---
 * @example
 * className={twMerge('text-label-sm text-text-tertiary', className)}
 */
export const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: [...FONT_SIZES] }],
      'text-color': [{ text: [...COLORS] }],
    },
  },
});

export default twMerge;
