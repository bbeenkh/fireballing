/**
 * # colorTokens
 * ---
 * - 간단설명: className을 쓸 수 없는 RN 네이티브 prop 전용 컬러 토큰 값
 * - 제약사항 및 특이사항:
 *   - 색상의 정의 원본은 `tailwind.config.js` / `lib/theme.css` 이며, 이 파일은 그 값을 그대로 미러링한다
 *   - 값 변경 시 세 곳을 함께 수정할 것
 *   - className으로 표현 가능한 자리에는 절대 사용하지 말고 토큰 클래스(`bg-primary` 등)를 쓸 것
 * ---
 * @example
 * <TextInput placeholderTextColor={colorTokens.textPlaceholder} />
 */
export const colorTokens = {
  /** #8b5fa0 · Color/Secondary/Plum */
  primary: '#8b5fa0',
  /** #f6ebfa · Color/Secondary/Soft */
  primaryLight: '#f6ebfa',
  /** #fff8fc · Color/Background */
  background: '#fff8fc',
  /** #ffffff · Color/Surface */
  surface: '#ffffff',
  /** #f6ebfa · Color/Secondary/Soft */
  surfaceDim: '#f6ebfa',
  /** #f5d8e1 · Color/Border */
  outline: '#f5d8e1',
  /** #5b2e8a · Color/Text/Main */
  textPrimary: '#5b2e8a',
  /** #c97a9e · Color/Text/Sub */
  textTertiary: '#c97a9e',
  /** #c97a9e · Color/Text/Sub */
  textPlaceholder: '#c97a9e',
  /** #f5d8e1 · Color/Border */
  textDisabled: '#f5d8e1',
} as const;

export default colorTokens;
