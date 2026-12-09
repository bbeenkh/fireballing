/**
 * packages/ui 자체 Tailwind 설정
 * ---
 * - 주의: 이 워크스페이스가 해석하는 nativewind는 tailwindcss 4.x를 끌어와 preset 로딩이 깨진다.
 *   웹 빌드는 `lib/theme.css`(@theme)를 쓰므로 이 파일은 현재 아무 곳에서도 로드되지 않는다.
 * - 토큰을 쓰려는 소비자는 이 파일이 아니라 `tailwind.theme.cjs`를 require 하고
 *   `nativewind/preset`은 자기 위치 기준으로 require 할 것 (apps/mobile/Somefit 참고)
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./lib/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  ...require('./tailwind.theme.cjs'),
  plugins: [],
};
