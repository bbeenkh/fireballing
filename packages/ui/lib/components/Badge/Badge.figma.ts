// url=https://www.figma.com/design/u9n1PGpLBXIyt9KZfOfzVB/%ED%8C%8C%EC%9D%B4%EC%96%B4%EB%B3%BC%EB%A7%81?node-id=81-681
// source=lib/components/Badge/index.tsx
// component=Badge
import figma from 'figma';

/**
 * # Badge Code Connect 템플릿
 * ---
 * - 간단설명: Figma `badge` 컴포넌트셋(81:681)을 코드 `Badge` 스니펫으로 변환한다
 * - 제약사항 및 특이사항:
 *   - Figma 변형값 `sloar` 는 디자인 파일의 오타이며, 코드 기준 `solar` 로 매핑한다
 *   - 뱃지 라벨 텍스트는 코드에서 variant로부터 파생되므로 Figma 텍스트 레이어를 읽지 않는다
 * ---
 * @example
 * <Badge variant="galaxy" />
 */
const instance = figma.selectedInstance;

/** Figma VARIANT `Property 1` → 코드 `variant` prop */
const variant = instance.getEnum('Property 1', {
  star: 'star',
  galaxy: 'galaxy',
  sloar: 'solar',
  luna: 'luna',
});

export default {
  example: figma.code`<Badge variant="${variant}" />`,
  imports: ["import { Badge } from '@somefit/core-ui';"],
  id: 'badge',
  metadata: { nestable: true },
};
